import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Chrome, Twitter, Wallet, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    // TODO: Implement email login
    console.log('Email login:', { email, password });
    navigate('/dashboard');
  };

  const handleOAuthLogin = (provider) => {
    // TODO: Implement OAuth login
    console.log('OAuth login:', provider);
    navigate('/dashboard');
  };

  const handleWalletConnect = () => {
    // TODO: Implement wallet connection
    console.log('Wallet connect');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center p-4">
      <div className="hero-gradient hero-gradient-cyan" />
      <div className="hero-gradient hero-gradient-violet" />

      <div className="relative z-10 w-full max-w-md">
        {/* Back button */}
        <Button
          data-testid="back-btn"
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6 text-gray-400 hover:text-white"
        >
          <ArrowLeft className="mr-2 w-4 h-4" /> Back to Home
        </Button>

        <div className="glass-card rounded-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="font-display text-3xl font-bold mb-2">Welcome Back</h2>
            <p className="text-gray-400">Sign in to access your trading dashboard</p>
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleEmailLogin} className="space-y-4 mb-6">
            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <Input
                  id="email"
                  data-testid="email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="pl-10 bg-[#0B0F19] border-white/10 focus:border-[#00F0FF]"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <Input
                  id="password"
                  data-testid="password-input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-10 bg-[#0B0F19] border-white/10 focus:border-[#00F0FF]"
                  required
                />
              </div>
            </div>

            <Button
              data-testid="email-login-btn"
              type="submit"
              className="w-full bg-[#00F0FF] text-black font-bold hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all uppercase tracking-wider"
            >
              Sign In
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#0B0F19] text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-3">
            <Button
              data-testid="google-login-btn"
              onClick={() => handleOAuthLogin('google')}
              variant="outline"
              className="w-full border-white/20 hover:border-white/40 hover:bg-white/5"
            >
              <Chrome className="mr-2 w-5 h-5" />
              Continue with Google
            </Button>

            <Button
              data-testid="twitter-login-btn"
              onClick={() => handleOAuthLogin('twitter')}
              variant="outline"
              className="w-full border-white/20 hover:border-white/40 hover:bg-white/5"
            >
              <Twitter className="mr-2 w-5 h-5" />
              Continue with Twitter
            </Button>

            <Button
              data-testid="wallet-connect-btn"
              onClick={handleWalletConnect}
              variant="outline"
              className="w-full border-[#7000FF]/50 hover:border-[#7000FF] hover:bg-[#7000FF]/10 text-[#7000FF] hover:text-[#7000FF]"
            >
              <Wallet className="mr-2 w-5 h-5" />
              Connect Wallet
            </Button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{' '}
            <button className="text-[#00F0FF] hover:underline">Sign up</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;