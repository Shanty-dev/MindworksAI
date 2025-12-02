import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  TrendingUp,
  Wallet,
  Activity,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { Button } from '../components/ui/button';

const Dashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 sidebar transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-gradient-to-br from-[#00F0FF] to-[#7000FF] rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-black" />
            </div>
            <h1 className="font-display text-xl font-bold">MindworksAI</h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            {[
              { icon: <TrendingUp className="w-5 h-5" />, label: 'Dashboard', active: true },
              { icon: <Activity className="w-5 h-5" />, label: 'Trades' },
              { icon: <Wallet className="w-5 h-5" />, label: 'Portfolio' },
              { icon: <Settings className="w-5 h-5" />, label: 'Settings' },
            ].map((item, idx) => (
              <button
                key={idx}
                data-testid={`nav-${item.label.toLowerCase()}`}
                className={`w-full flex items-center gap-3 py-3 sidebar-link rounded-lg ${
                  item.active ? 'active' : ''
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Logout */}
          <Button
            data-testid="logout-btn"
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start text-gray-400 hover:text-white hover:bg-red-500/10"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </Button>
        </div>
      </div>

      {/* Mobile sidebar toggle */}
      <button
        data-testid="sidebar-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-[#0B0F19] p-2 rounded-lg border border-white/10"
      >
        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Main Content */}
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="font-display text-3xl font-bold mb-2">Trading Dashboard</h2>
          <p className="text-gray-400">Welcome back! Here's your trading overview.</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total P/L', value: '+$12,456', change: '+23%', positive: true },
            { label: 'Win Rate', value: '67.8%', change: '+5.2%', positive: true },
            { label: 'Total Trades', value: '1,234', change: '+89', positive: true },
            { label: 'Portfolio Value', value: '$52,890', change: '+12%', positive: true },
          ].map((kpi, idx) => (
            <div key={idx} data-testid={`kpi-card-${idx}`} className="kpi-card">
              <p className="text-gray-400 text-sm mb-2">{kpi.label}</p>
              <p className="font-display text-3xl font-bold mb-1">{kpi.value}</p>
              <p
                className={`text-sm ${
                  kpi.positive ? 'text-[#00FF94]' : 'text-[#FF0055]'
                }`}
              >
                {kpi.change}
              </p>
            </div>
          ))}
        </div>

        {/* Charts Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="glass-card rounded-xl p-6">
            <h3 className="font-display text-xl font-semibold mb-4">Performance Chart</h3>
            <div className="h-64 flex items-center justify-center text-gray-500">
              Chart will be displayed here
            </div>
          </div>

          <div className="glass-card rounded-xl p-6">
            <h3 className="font-display text-xl font-semibold mb-4">AI Predictions</h3>
            <div className="h-64 flex items-center justify-center text-gray-500">
              AI predictions will be displayed here
            </div>
          </div>
        </div>

        {/* Recent Trades Table */}
        <div className="trade-table">
          <div className="p-6">
            <h3 className="font-display text-xl font-semibold mb-4">Recent Trades</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left">
                    <th>Symbol</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Price</th>
                    <th>P/L</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300">
                  {[
                    {
                      symbol: 'BTC/USDT',
                      type: 'Buy',
                      amount: '0.5',
                      price: '$42,500',
                      pl: '+$1,250',
                      time: '2 hours ago',
                    },
                    {
                      symbol: 'ETH/USDT',
                      type: 'Sell',
                      amount: '2.3',
                      price: '$2,850',
                      pl: '+$320',
                      time: '5 hours ago',
                    },
                    {
                      symbol: 'SOL/USDT',
                      type: 'Buy',
                      amount: '15',
                      price: '$98.50',
                      pl: '-$45',
                      time: '1 day ago',
                    },
                  ].map((trade, idx) => (
                    <tr key={idx} data-testid={`trade-row-${idx}`}>
                      <td className="font-mono font-semibold">{trade.symbol}</td>
                      <td>
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            trade.type === 'Buy'
                              ? 'bg-[#00FF94]/20 text-[#00FF94]'
                              : 'bg-[#FF0055]/20 text-[#FF0055]'
                          }`}
                        >
                          {trade.type}
                        </span>
                      </td>
                      <td>{trade.amount}</td>
                      <td>{trade.price}</td>
                      <td
                        className={trade.pl.startsWith('+') ? 'text-[#00FF94]' : 'text-[#FF0055]'}
                      >
                        {trade.pl}
                      </td>
                      <td className="text-gray-500">{trade.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;