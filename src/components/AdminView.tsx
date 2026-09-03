import React, { useState } from 'react';
import { 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Wallet, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  PlusCircle,
  UserCheck,
  FileText,
  Settings,
  ArrowUpRight,
  ShieldCheck,
  ChevronRight,
  Activity,
  Server,
  Zap
} from 'lucide-react';
import { CryptoPair } from '../types';

interface AdminViewProps {
  pairs: CryptoPair[];
  onOpenNewProductModal: () => void;
  onOpenTrading: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  pairs,
  onOpenNewProductModal,
  onOpenTrading
}) => {
  const [activeRange, setActiveRange] = useState<'1D' | '1W' | '1M' | '3M' | '1Y' | 'All'>('1M');
  const [selectedProductMonth, setSelectedProductMonth] = useState('This Month');

  // KPI Sparkline points
  const revenuePoints = [40, 48, 45, 52, 60, 58, 75, 82];
  const ordersPoints = [20, 24, 22, 28, 32, 35, 39, 44];
  const usersPoints = [10, 14, 18, 22, 26, 30, 36, 42];
  const balancePoints = [30, 35, 34, 42, 45, 50, 56, 62];

  const renderSparkline = (points: number[], color: string) => {
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const w = 90;
    const h = 30;
    const coords = points
      .map((val, idx) => {
        const x = (idx / (points.length - 1)) * w;
        const y = h - ((val - min) / range) * (h - 6) - 3;
        return `${x},${y}`;
      })
      .join(' ');

    return (
      <svg width={w} height={h} className="overflow-visible">
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={coords}
        />
      </svg>
    );
  };

  const recentOrders = [
    { id: '#ORD-24589', name: 'Netflix Premium', price: '$4.99', status: 'Paid', time: '2m ago', color: 'text-emerald-400 bg-emerald-500/10' },
    { id: '#ORD-24588', name: 'ChatGPT Plus', price: '$19.99', status: 'Paid', time: '5m ago', color: 'text-emerald-400 bg-emerald-500/10' },
    { id: '#ORD-24587', name: 'Disney+', price: '$3.99', status: 'Pending', time: '8m ago', color: 'text-amber-400 bg-amber-500/10' },
    { id: '#ORD-24586', name: 'Amazon Prime', price: '$2.99', status: 'Paid', time: '10m ago', color: 'text-emerald-400 bg-emerald-500/10' },
    { id: '#ORD-24585', name: 'Spotify Premium', price: '$1.99', status: 'Failed', time: '12m ago', color: 'text-red-400 bg-red-500/10' },
  ];

  const topSellingProducts = [
    { name: 'Netflix Premium', duration: '1 Month', revenue: '$24,588.00', change: '+12.5%', color: 'text-red-500' },
    { name: 'ChatGPT Plus', duration: '1 Month', revenue: '$18,742.00', change: '+8.3%', color: 'text-emerald-500' },
    { name: 'Disney+ Premium', duration: '1 Month', revenue: '$15,690.00', change: '+11.2%', color: 'text-blue-500' },
    { name: 'Amazon Prime', duration: '1 Month', revenue: '$11,234.00', change: '+7.8%', color: 'text-sky-500' },
    { name: 'Spotify Premium', duration: '1 Month', revenue: '$8,923.00', change: '+6.1%', color: 'text-green-500' },
  ];

  const recentTransactions = [
    { id: 'TXN-24589', user: 'John Doe', type: 'Deposit', amount: '+$500.00', status: 'Completed', time: '2m ago' },
    { id: 'TXN-24588', user: 'Jane Smith', type: 'Withdrawal', amount: '-$250.00', status: 'Completed', time: '5m ago' },
    { id: 'TXN-24587', user: 'Mike Johnson', type: 'Deposit', amount: '+$1,000.00', status: 'Pending', time: '8m ago' },
    { id: 'TXN-24586', user: 'Sarah Wilson', type: 'Purchase', amount: '-$19.99', status: 'Completed', time: '10m ago' },
    { id: 'TXN-24585', user: 'David Brown', type: 'Refund', amount: '+$4.99', status: 'Completed', time: '12m ago' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto select-none">
      {/* Top 4 KPI Cards matching Image 1 Right */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Revenue */}
        <div className="p-4 rounded-2xl bg-[#081221] border border-slate-800/80 hover:border-[#00A3FF]/40 shadow-xl flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs text-slate-400 mb-1">
              <span>Total Revenue</span>
              <DollarSign className="w-3.5 h-3.5 text-[#00A3FF]" />
            </div>
            <div className="text-xl font-black font-mono text-white mb-1">
              $2,547,892.45
            </div>
            <span className="text-[11px] font-bold text-[#00FF88] font-mono">
              +12.45%
            </span>
          </div>
          <div>{renderSparkline(revenuePoints, '#00A3FF')}</div>
        </div>

        {/* Total Orders */}
        <div className="p-4 rounded-2xl bg-[#081221] border border-slate-800/80 hover:border-emerald-500/40 shadow-xl flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs text-slate-400 mb-1">
              <span>Total Orders</span>
              <ShoppingBag className="w-3.5 h-3.5 text-[#00FF88]" />
            </div>
            <div className="text-xl font-black font-mono text-white mb-1">
              24,589
            </div>
            <span className="text-[11px] font-bold text-[#00FF88] font-mono">
              +8.25%
            </span>
          </div>
          <div>{renderSparkline(ordersPoints, '#00FF88')}</div>
        </div>

        {/* Total Users */}
        <div className="p-4 rounded-2xl bg-[#081221] border border-slate-800/80 hover:border-purple-500/40 shadow-xl flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs text-slate-400 mb-1">
              <span>Total Users</span>
              <Users className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div className="text-xl font-black font-mono text-white mb-1">
              18,742
            </div>
            <span className="text-[11px] font-bold text-[#00FF88] font-mono">
              +6.35%
            </span>
          </div>
          <div>{renderSparkline(usersPoints, '#A855F7')}</div>
        </div>

        {/* Total Balance */}
        <div className="p-4 rounded-2xl bg-[#081221] border border-slate-800/80 hover:border-[#FFB800]/40 shadow-xl flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs text-slate-400 mb-1">
              <span>Total Balance</span>
              <Wallet className="w-3.5 h-3.5 text-[#FFB800]" />
            </div>
            <div className="text-xl font-black font-mono text-white mb-1">
              $1,456,321.21
            </div>
            <span className="text-[11px] font-bold text-[#00FF88] font-mono">
              +9.15%
            </span>
          </div>
          <div>{renderSparkline(balancePoints, '#FFB800')}</div>
        </div>
      </div>

      {/* Middle Row: Market Overview + Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Market Overview with Candlesticks & Rates (2 cols on lg) */}
        <div className="lg:col-span-2 rounded-2xl bg-[#081221] border border-slate-800/80 p-5 shadow-xl flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between pb-3 border-b border-slate-800/80 mb-4 gap-2">
            <h3 className="font-black text-sm text-white font-sans">Market Overview</h3>
            <div className="flex items-center space-x-1 p-0.5 rounded-lg bg-[#0B172B] border border-slate-800 text-xs">
              {(['1D', '1W', '1M', '3M', '1Y', 'All'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRange(r)}
                  className={`px-2 py-0.5 rounded font-bold cursor-pointer transition-colors ${
                    activeRange === r ? 'bg-[#00A3FF] text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            {/* Rates list on left */}
            <div className="space-y-2.5">
              {pairs.slice(0, 5).map((p) => (
                <div
                  key={p.id}
                  onClick={onOpenTrading}
                  className="flex items-center justify-between p-2 rounded-xl bg-[#0B172B] hover:bg-[#0E203B] cursor-pointer transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black"
                      style={{ backgroundColor: `${p.iconColor}22`, color: p.iconColor }}
                    >
                      {p.baseAsset.slice(0, 1)}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white leading-tight">{p.symbol}</div>
                      <div className="text-[10px] text-slate-400">{p.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-white">
                      ${p.price.toLocaleString(undefined, { minimumFractionDigits: p.price < 1 ? 4 : 2 })}
                    </div>
                    <div className={`text-[10px] font-mono font-bold ${p.change24h >= 0 ? 'text-[#00FF88]' : 'text-[#FF4D4D]'}`}>
                      {p.change24h >= 0 ? `+${p.change24h}%` : `${p.change24h}%`}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Candlestick illustration area */}
            <div className="md:col-span-2 h-56 rounded-xl bg-[#060E1C] border border-slate-800/60 p-3 relative flex flex-col justify-between cyber-grid">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>BTC/USDT 1M Index</span>
                <span className="text-[#00FF88] font-bold">$67,284.59 (+2.45%)</span>
              </div>

              {/* Decorative Candlestick SVG */}
              <svg viewBox="0 0 320 120" className="w-full h-36">
                {[
                  { x: 20, o: 60, c: 45, h: 35, l: 70, up: true },
                  { x: 45, o: 45, c: 55, h: 40, l: 65, up: false },
                  { x: 70, o: 55, c: 40, h: 30, l: 60, up: true },
                  { x: 95, o: 40, c: 35, h: 25, l: 50, up: true },
                  { x: 120, o: 35, c: 50, h: 30, l: 60, up: false },
                  { x: 145, o: 50, c: 30, h: 20, l: 55, up: true },
                  { x: 170, o: 30, c: 25, h: 15, l: 40, up: true },
                  { x: 195, o: 25, c: 35, h: 20, l: 45, up: false },
                  { x: 220, o: 35, c: 20, h: 10, l: 40, up: true },
                  { x: 245, o: 20, c: 15, h: 5, l: 30, up: true },
                  { x: 270, o: 15, c: 22, h: 10, l: 28, up: false },
                  { x: 295, o: 22, c: 12, h: 8, l: 26, up: true },
                ].map((cd, i) => (
                  <g key={i}>
                    <line x1={cd.x} y1={cd.h} x2={cd.x} y2={cd.l} stroke={cd.up ? '#00FF88' : '#FF4D4D'} strokeWidth="1.2" />
                    <rect
                      x={cd.x - 5}
                      y={Math.min(cd.o, cd.c)}
                      width="10"
                      height={Math.max(4, Math.abs(cd.c - cd.o))}
                      fill={cd.up ? '#00FF88' : '#FF4D4D'}
                      rx="1"
                    />
                  </g>
                ))}
              </svg>

              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>15 May</span>
                <span>20 May</span>
                <span>25 May</span>
                <span>30 May</span>
                <span>4 Jun</span>
                <span>9 Jun</span>
                <span>14 Jun</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Orders List matching Image 1 */}
        <div className="rounded-2xl bg-[#081221] border border-slate-800/80 p-5 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
            <h3 className="font-black text-sm text-white">Recent Orders</h3>
            <span className="text-xs text-[#00A3FF] hover:underline cursor-pointer">View All</span>
          </div>

          <div className="space-y-3">
            {recentOrders.map((ord) => (
              <div key={ord.id} className="flex items-center justify-between py-1.5 border-b border-slate-800/40 text-xs">
                <div>
                  <div className="font-bold text-white">{ord.name}</div>
                  <div className="text-[10px] text-slate-400">{ord.id} • {ord.time}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-bold text-white">{ord.price}</div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${ord.color}`}>
                    {ord.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Third Row: Top Selling Products + Revenue Analytics + System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Selling Products */}
        <div className="rounded-2xl bg-[#081221] border border-slate-800/80 p-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
            <h3 className="font-black text-sm text-white">Top Selling Products</h3>
            <select
              value={selectedProductMonth}
              onChange={(e) => setSelectedProductMonth(e.target.value)}
              className="bg-[#0B172B] border border-slate-700 text-slate-300 text-xs rounded-lg px-2 py-1 focus:outline-none"
            >
              <option>This Month</option>
              <option>Last Month</option>
              <option>All Time</option>
            </select>
          </div>

          <div className="space-y-3">
            {topSellingProducts.map((p, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-800/30">
                <div className="flex items-center space-x-2.5">
                  <div className={`w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center font-black ${p.color}`}>
                    {(p.name || '').slice(0, 1)}
                  </div>
                  <div>
                    <div className="font-bold text-white">{p.name}</div>
                    <div className="text-[10px] text-slate-400">{p.duration}</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono font-bold text-white">{p.revenue}</div>
                  <div className="text-[10px] font-mono text-[#00FF88] font-bold">{p.change}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Analytics Curve */}
        <div className="rounded-2xl bg-[#081221] border border-slate-800/80 p-5 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-2">
            <h3 className="font-black text-sm text-white">Revenue Analytics</h3>
            <span className="text-xs text-slate-400">This Month</span>
          </div>

          <div className="my-2">
            <div className="text-2xl font-black font-mono text-white mb-1">
              $2,547,892.45
            </div>
            <span className="text-xs font-bold text-[#00FF88] font-mono">
              +12.45% vs last month
            </span>
          </div>

          {/* Revenue wave SVG */}
          <div className="h-32 w-full mt-2">
            <svg viewBox="0 0 300 100" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00A3FF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00A3FF" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M 0 70 Q 50 30 100 60 T 200 40 T 300 20 L 300 100 L 0 100 Z"
                fill="url(#revGrad)"
              />
              <path
                d="M 0 70 Q 50 30 100 60 T 200 40 T 300 20"
                fill="none"
                stroke="#00A3FF"
                strokeWidth="2.5"
              />
            </svg>
          </div>

          <div className="flex justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-800/60">
            <span>May 15</span>
            <span>May 22</span>
            <span>May 29</span>
            <span>Jun 5</span>
            <span>Jun 12</span>
          </div>
        </div>

        {/* System Status matching Image 1 */}
        <div className="rounded-2xl bg-[#081221] border border-slate-800/80 p-5 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
            <h3 className="font-black text-sm text-white">System Status</h3>
            <span className="text-xs text-[#00FF88] font-bold flex items-center">
              <span className="w-2 h-2 rounded-full bg-[#00FF88] mr-1.5 live-pulse"></span>
              99.99%
            </span>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Server Status', status: 'Operational' },
              { label: 'Payment Gateway', status: 'Operational' },
              { label: 'Database Cluster', status: 'Operational' },
              { label: 'API Services', status: 'Operational' },
              { label: 'WebSocket Stream', status: 'Operational' },
            ].map((srv, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00FF88]" />
                  <span className="text-slate-300 font-medium">{srv.label}</span>
                </div>
                <span className="text-[#00FF88] font-bold text-[11px] px-2 py-0.5 rounded-full bg-[#00FF88]/10 border border-[#00FF88]/20">
                  {srv.status}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-400">
            Latency: <span className="text-white font-mono font-bold">14ms</span> (Global Edge)
          </div>
        </div>
      </div>

      {/* Fourth Row: Recent Transactions Table & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions Table (2 cols on lg) */}
        <div className="lg:col-span-2 rounded-2xl bg-[#081221] border border-slate-800/80 p-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
            <h3 className="font-black text-sm text-white">Recent Transactions</h3>
            <span className="text-xs text-[#00A3FF] hover:underline cursor-pointer">View All</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="text-[10px] text-slate-400 uppercase tracking-wider font-sans border-b border-slate-800/50 pb-2">
                <tr>
                  <th className="py-2">ID</th>
                  <th className="py-2">User</th>
                  <th className="py-2">Type</th>
                  <th className="py-2">Amount</th>
                  <th className="py-2">Status</th>
                  <th className="py-2 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {recentTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 text-[#00A3FF] font-bold">{tx.id}</td>
                    <td className="py-2.5 text-white font-sans">{tx.user}</td>
                    <td className="py-2.5 text-slate-300 font-sans">{tx.type}</td>
                    <td className={`py-2.5 font-bold ${tx.amount.startsWith('+') ? 'text-[#00FF88]' : 'text-slate-200'}`}>
                      {tx.amount}
                    </td>
                    <td className="py-2.5">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold font-sans ${
                        tx.status === 'Completed' ? 'bg-[#00FF88]/15 text-[#00FF88]' : 'bg-amber-500/15 text-amber-400'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right text-slate-500">{tx.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions matching Image 1 */}
        <div className="rounded-2xl bg-[#081221] border border-slate-800/80 p-5 shadow-xl flex flex-col justify-between">
          <div className="pb-3 border-b border-slate-800/80 mb-3">
            <h3 className="font-black text-sm text-white">Quick Actions</h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onOpenNewProductModal}
              className="p-4 rounded-xl bg-[#0B172B] hover:bg-[#00A3FF]/15 border border-slate-800 hover:border-[#00A3FF]/40 text-center transition-all cursor-pointer group flex flex-col items-center justify-center space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-[#00A3FF]/20 text-[#00A3FF] flex items-center justify-center group-hover:scale-110 transition-transform">
                <PlusCircle className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-white group-hover:text-[#00A3FF]">Add New Product</span>
            </button>

            <button
              onClick={() => alert('User Management Portal: 18,742 total registered users.')}
              className="p-4 rounded-xl bg-[#0B172B] hover:bg-amber-500/15 border border-slate-800 hover:border-amber-500/40 text-center transition-all cursor-pointer group flex flex-col items-center justify-center space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FFB800]/20 text-[#FFB800] flex items-center justify-center group-hover:scale-110 transition-transform">
                <UserCheck className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-white group-hover:text-[#FFB800]">Manage Users</span>
            </button>

            <button
              onClick={() => alert('Order Catalog: 24,589 orders logged.')}
              className="p-4 rounded-xl bg-[#0B172B] hover:bg-purple-500/15 border border-slate-800 hover:border-purple-500/40 text-center transition-all cursor-pointer group flex flex-col items-center justify-center space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-white group-hover:text-purple-400">View All Orders</span>
            </button>

            <button
              onClick={() => alert('System Settings: SSL, 2FA, Multi-Sig cold storage enabled.')}
              className="p-4 rounded-xl bg-[#0B172B] hover:bg-emerald-500/15 border border-slate-800 hover:border-emerald-500/40 text-center transition-all cursor-pointer group flex flex-col items-center justify-center space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-[#00FF88]/20 text-[#00FF88] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Settings className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-white group-hover:text-[#00FF88]">System Settings</span>
            </button>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 text-center">
            Super Administrator Session Active
          </div>
        </div>
      </div>
    </div>
  );
};
