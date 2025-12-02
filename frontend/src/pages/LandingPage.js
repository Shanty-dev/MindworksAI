import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BarChart3, Brain, Shield, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#030712] text-white relative">
      {/* Animated gradient background */}
      <div className="hero-gradient hero-gradient-cyan" />
      <div className="hero-gradient hero-gradient-violet" />

      {/* Navigation */}
      <nav className="relative z-10 border-b border-white/10 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00F0FF] to-[#7000FF] rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-black" />
              </div>
              <h1 className="font-display text-2xl font-bold tracking-tight">MindworksAI</h1>
            </div>
            <Button
              data-testid="login-btn"
              onClick={() => navigate('/login')}
              className="bg-[#00F0FF] text-black font-bold hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all uppercase tracking-wider"
            >
              Login
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h2
              data-testid="hero-title"
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 tracking-tight leading-tight"
            >
              Next-Gen Crypto Trading
              <span className="block bg-gradient-to-r from-[#00F0FF] via-[#7000FF] to-[#FF00E5] bg-clip-text text-transparent mt-2">
                Powered by AI
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Harness the power of machine learning to predict market movements, automate trading signals, and maximize your portfolio returns across multiple exchanges.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                data-testid="get-started-btn"
                onClick={() => navigate('/login')}
                size="lg"
                className="bg-[#00F0FF] text-black font-bold hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all uppercase tracking-wider text-lg px-8 py-6"
              >
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                data-testid="learn-more-btn"
                variant="outline"
                size="lg"
                className="border border-white/20 hover:border-white/40 hover:bg-white/5 text-lg px-8 py-6"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="font-display text-3xl sm:text-4xl font-bold mb-4">Why Choose MindworksAI?</h3>
            <p className="text-gray-400 text-lg">Professional-grade tools for modern traders</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Brain className="w-8 h-8" />,
                title: 'AI Predictions',
                description: 'ARIMA and LSTM models forecast price movements with confidence scores',
                color: '#7000FF',
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Multi-Exchange',
                description: 'Trade across KuCoin, Phemex, Binance with unified interface',
                color: '#00F0FF',
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Secure & Private',
                description: 'Bank-grade encryption for API keys and wallet authentication',
                color: '#00FF94',
              },
              {
                icon: <BarChart3 className="w-8 h-8" />,
                title: 'Real-time Analytics',
                description: 'Live P/L tracking, win rates, and portfolio insights',
                color: '#FFB800',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                data-testid={`feature-card-${idx}`}
                className="glass-card rounded-xl p-8 hover:scale-105 transition-transform duration-300"
              >
                <div
                  className="w-16 h-16 rounded-lg mb-6 flex items-center justify-center"
                  style={{ background: `${feature.color}20`, color: feature.color }}
                >
                  {feature.icon}
                </div>
                <h4 className="font-display text-xl font-semibold mb-3">{feature.title}</h4>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Exchanges */}
      <section className="relative z-10 py-20 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="font-display text-2xl font-bold mb-8">Supported Exchanges</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {['KuCoin', 'Phemex', 'Binance', 'OKX'].map((exchange) => (
              <div key={exchange} className="text-xl font-semibold tracking-wide">
                {exchange}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card rounded-2xl p-12 border-2 border-[#00F0FF]/30">
            <h3 className="font-display text-4xl font-bold mb-6">Ready to Transform Your Trading?</h3>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of traders using AI-powered insights to stay ahead of the market.
            </p>
            <Button
              data-testid="cta-start-btn"
              onClick={() => navigate('/login')}
              size="lg"
              className="bg-[#00F0FF] text-black font-bold hover:shadow-[0_0_30px_rgba(0,240,255,0.8)] transition-all uppercase tracking-wider text-lg px-10 py-6"
            >
              Start Trading Now <ArrowRight className="ml-2 w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>&copy; 2025 MindworksAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;