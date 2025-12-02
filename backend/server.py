from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import jwt
import bcrypt
from cryptography.fernet import Fernet

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security
SECRET_KEY = os.environ.get('SECRET_KEY', 'your-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_HOURS = 24
security = HTTPBearer()

# Encryption for API keys
ENCRYPTION_KEY = os.environ.get('ENCRYPTION_KEY', Fernet.generate_key().decode())
cipher = Fernet(ENCRYPTION_KEY.encode())

# Create the main app
app = FastAPI(title="MindworksAI API")
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Models
class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: Optional[EmailStr] = None
    name: Optional[str] = None
    password_hash: Optional[str] = None
    providers: dict = Field(default_factory=dict)  # {google_id, twitter_id, wallet_address}
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    last_login: Optional[datetime] = None

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict

class ExchangeCredential(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    exchange_name: str
    encrypted_api_key: str
    encrypted_secret: str
    encrypted_passphrase: Optional[str] = None
    sandbox_mode: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    is_active: bool = True

class Trade(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    exchange_name: str
    order_id: str
    symbol: str
    side: str  # buy or sell
    order_type: str  # market, limit, stop
    amount: float
    price: float
    cost: float
    fee: float = 0.0
    status: str  # open, closed, canceled
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Helper functions
def hash_password(password: str) -> str:
    """Hash password using bcrypt"""
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

def verify_password(password: str, password_hash: str) -> bool:
    """Verify password against hash"""
    return bcrypt.checkpw(password.encode(), password_hash.encode())

def create_access_token(user_id: str, email: str) -> str:
    """Create JWT access token"""
    expire = datetime.now(timezone.utc) + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    payload = {
        "sub": user_id,
        "email": email,
        "exp": expire,
        "iat": datetime.now(timezone.utc)
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    """Verify JWT token and return payload"""
    token = credentials.credentials
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired"
        )
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )

def encrypt_credentials(api_key: str, secret: str, passphrase: Optional[str] = None) -> dict:
    """Encrypt exchange API credentials"""
    encrypted_key = cipher.encrypt(api_key.encode()).decode()
    encrypted_secret = cipher.encrypt(secret.encode()).decode()
    encrypted_passphrase = None
    if passphrase:
        encrypted_passphrase = cipher.encrypt(passphrase.encode()).decode()
    
    return {
        'encrypted_api_key': encrypted_key,
        'encrypted_secret': encrypted_secret,
        'encrypted_passphrase': encrypted_passphrase
    }

def decrypt_credentials(encrypted_data: dict) -> dict:
    """Decrypt exchange API credentials"""
    decrypted_key = cipher.decrypt(encrypted_data['encrypted_api_key'].encode()).decode()
    decrypted_secret = cipher.decrypt(encrypted_data['encrypted_secret'].encode()).decode()
    decrypted_passphrase = None
    if encrypted_data.get('encrypted_passphrase'):
        decrypted_passphrase = cipher.decrypt(encrypted_data['encrypted_passphrase'].encode()).decode()
    
    return {
        'apiKey': decrypted_key,
        'secret': decrypted_secret,
        'password': decrypted_passphrase
    }

# Routes
@api_router.get("/")
async def root():
    return {"message": "MindworksAI API v1.0"}

@api_router.post("/auth/register", response_model=Token)
async def register(user_data: UserCreate):
    """Register a new user with email and password"""
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email}, {"_id": 0})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Create user
    user = User(
        email=user_data.email,
        name=user_data.name,
        password_hash=hash_password(user_data.password)
    )
    
    user_dict = user.model_dump()
    user_dict['created_at'] = user_dict['created_at'].isoformat()
    if user_dict.get('last_login'):
        user_dict['last_login'] = user_dict['last_login'].isoformat()
    
    await db.users.insert_one(user_dict)
    
    # Generate token
    token = create_access_token(user.id, user.email)
    
    return Token(
        access_token=token,
        user={
            "id": user.id,
            "email": user.email,
            "name": user.name
        }
    )

@api_router.post("/auth/login", response_model=Token)
async def login(login_data: UserLogin):
    """Login with email and password"""
    # Find user
    user = await db.users.find_one({"email": login_data.email}, {"_id": 0})
    if not user or not verify_password(login_data.password, user['password_hash']):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Update last login
    await db.users.update_one(
        {"id": user['id']},
        {"$set": {"last_login": datetime.now(timezone.utc).isoformat()}}
    )
    
    # Generate token
    token = create_access_token(user['id'], user['email'])
    
    return Token(
        access_token=token,
        user={
            "id": user['id'],
            "email": user['email'],
            "name": user.get('name')
        }
    )

@api_router.get("/auth/me")
async def get_current_user(payload: dict = Depends(verify_token)):
    """Get current user information"""
    user = await db.users.find_one({"id": payload['sub']}, {"_id": 0, "password_hash": 0})
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user

@api_router.get("/trades")
async def get_trades(payload: dict = Depends(verify_token)):
    """Get user's trades"""
    trades = await db.trades.find({"user_id": payload['sub']}, {"_id": 0}).to_list(100)
    return {"trades": trades, "count": len(trades)}

@api_router.get("/dashboard/stats")
async def get_dashboard_stats(payload: dict = Depends(verify_token)):
    """Get dashboard statistics"""
    # TODO: Calculate real stats from trades
    return {
        "total_pl": 12456.78,
        "win_rate": 67.8,
        "total_trades": 1234,
        "portfolio_value": 52890.00,
        "change_pl": 23.0,
        "change_win_rate": 5.2,
        "change_trades": 89,
        "change_portfolio": 12.0
    }

@api_router.get("/exchanges")
async def get_exchanges():
    """Get list of supported exchanges"""
    return {
        "exchanges": [
            {"id": "kucoin", "name": "KuCoin", "supports_futures": True, "supports_margin": True},
            {"id": "phemex", "name": "Phemex", "supports_futures": True, "supports_margin": False},
            {"id": "binance", "name": "Binance", "supports_futures": True, "supports_margin": True},
            {"id": "okx", "name": "OKX", "supports_futures": True, "supports_margin": True},
        ]
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()