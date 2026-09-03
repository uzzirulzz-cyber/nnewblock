import React, { useState, useMemo } from 'react';
import { 
  Menu, 
  Bell, 
  Eye, 
  EyeOff, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ArrowLeftRight, 
  Users, 
  Coins, 
  MoreHorizontal,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { CryptoPair } from '../types';

interface FintechOverviewProps {
  pairs: CryptoPair[];
  onSelectPair: (pair: CryptoPair) => void;
  onOpenTrade: () => void;
  onOpenP2P: () => void;
  onOpenStaking: () => void;
  onOpenWallet: () => void;
}

export const FintechOverview: React.FC<FintechOverviewProps> = ({
  pairs,
  onSelectPair,
  onOpenTrade,
  onOpenP2P,
  onOpenStaking,
  onOpenWallet,
}) => {
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '3M' | '1Y' | 'All'>('1M');
  const [showBalance, setShowBalance] = useState<boolean>(true);
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'GBP'>('USD');
  const [hoverPoint, setHoverPoint] = useState<{ x: number; y: number; val: string } | null>({
    x: 235,
    y: 40,
    val: '$13,420',
  });

  // Timeframe chart point data
  const chartPoints = useMemo(() => {
    switch (timeframe) {
      case '1D':
        return [
          { label: '00:00', val: 12400 },
          { label: '04:00', val: 12550 },
          { label: '08:00', val: 12480 },
          { label: '12:00', val: 12890 },
          { label: '16:00', val: 13100 },
          { label: '20:00', val: 13420 },
          { label: '24:00', val: 12965 },
        ];
      case '1W':
        return [
          { label: 'Mon', val: 11800 },
          { label: 'Tue', val: 12100 },
          { label: 'Wed', val: 11950 },
          { label: 'Thu', val: 12600 },
          { label: 'Fri', val: 13420 },
          { label: 'Sat', val: 13150 },
          { label: 'Sun', val: 12965 },
        ];
      case '1M':
      default:
        return [
          { label: 'Feb', val: 9800 },
          { label: 'Mar', val: 11200 },
          { label: 'Apr', val: 10400 },
          { label: 'May', val: 12200 },
          { label: 'Jun', val: 13420 },
          { label: 'Jul', val: 12965 },
        ];
      case '3M':
        return [
          { label: 'M-3', val: 8900 },
          { label: 'M-2', val: 10800 },
          { label: 'M-1', val: 12100 },
          { label: 'Now', val: 12965 },
        ];
      case '1Y':
      case 'All':
        return [
          { label: 'Q1', val: 6500 },
          { label: 'Q2', val: 8400 },
          { label: 'Q3', val: 11300 },
          { label: 'Q4', val: 12965 },
        ];
    }
  }, [timeframe]);

  // Top movers sorted by 24h performance
  const topMovers = useMemo(() => {
    return [...pairs].sort((a, b) => b.change24h - a.change24h).slice(0, 4);
  }, [pairs]);

  return (
    <div className="w-full max-w-xl mx-auto pb-24 md:pb-12 space-y-4 md:space-y-5 px-3 md:px-4">
      {/* Header matching Screenshot 2 */}
      <div className="flex items-center justify-between pt-3 pb-1">
        <button 
          onClick={onOpenWallet}
          className="p-2 rounded-xl bg-[#0E1432]/80 border border-[#1C254A] text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <Menu className="w-4 h-4" />
        </button>

        <h2 className="text-base font-bold text-white tracking-wide">Overview</h2>

        <button 
          onClick={() => alert('Notifications: All systems operational.')}
          className="relative p-2 rounded-xl bg-[#0E1432]/80 border border-[#1C254A] text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#0075FF] ring-2 ring-[#080C1E]" />
        </button>
      </div>

      {/* Total Balance + Interactive Area Chart Card */}
      <div className="relative p-5 rounded-3xl bg-gradient-to-br from-[#0D1438] via-[#0A0F2B] to-[#070A1C] border border-[#1D2B5D] shadow-2xl overflow-hidden">
        {/* Ambient chart glow */}
        <div className="absolute top-0 right-1/4 w-52 h-44 bg-[#8A2BE2]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-300">Total Balance</span>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {showBalance ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="relative">
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as any)}
              className="bg-[#121A3F] border border-[#223063] text-xs font-bold text-slate-200 py-1 pl-2.5 pr-6 rounded-xl cursor-pointer focus:outline-none appearance-none"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
            </select>
            <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
          </div>
        </div>

        {/* Big Balance Amount & 24h Growth */}
        <div className="space-y-1 mb-4">
          <div className="text-3xl sm:text-4xl font-black font-sans text-white tracking-tight">
            {showBalance ? '$12,965.00' : '••••••••'}
          </div>
          <div className="flex items-center space-x-1.5 text-xs text-[#00FF88] font-bold font-mono">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>12.45% (24h)</span>
          </div>
        </div>

        {/* High Precision Interactive Area Curve Chart */}
        <div className="relative h-44 w-full">
          {/* Tooltip Tag on high point ($13,420) matching Screenshot 2 */}
          {hoverPoint && (
            <div
              className="absolute z-20 pointer-events-none transform -translate-x-1/2 -translate-y-full mb-1"
              style={{ left: `${(hoverPoint.x / 300) * 100}%`, top: `${(hoverPoint.y / 140) * 100}%` }}
            >
              <div className="px-2.5 py-1 rounded-lg bg-[#7928CA] text-white text-[10px] font-bold font-mono shadow-lg shadow-[#7928CA]/40 border border-purple-400/40">
                {hoverPoint.val}
              </div>
              <div className="w-1.5 h-1.5 bg-[#7928CA] rotate-45 mx-auto -mt-1" />
            </div>
          )}

          <svg className="w-full h-full overflow-visible" viewBox="0 0 300 140" preserveAspectRatio="none">
            <defs>
              <linearGradient id="purpleAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8A2BE2" stopOpacity="0.45" />
                <stop offset="60%" stopColor="#0075FF" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#0A0E24" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="purpleStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0075FF" />
                <stop offset="40%" stopColor="#8A2BE2" />
                <stop offset="75%" stopColor="#9D4EDD" />
                <stop offset="100%" stopColor="#00E5FF" />
              </linearGradient>
            </defs>

            {/* Subtle Grid horizontal levels */}
            <line x1="0" y1="20" x2="300" y2="20" stroke="#162046" strokeDasharray="3 3" />
            <line x1="0" y1="65" x2="300" y2="65" stroke="#162046" strokeDasharray="3 3" />
            <line x1="0" y1="110" x2="300" y2="110" stroke="#162046" strokeDasharray="3 3" />

            {/* Left Y-axis labels */}
            <text x="0" y="16" fill="#64748B" fontSize="8" fontFamily="monospace">15K</text>
            <text x="0" y="62" fill="#64748B" fontSize="8" fontFamily="monospace">10K</text>
            <text x="0" y="108" fill="#64748B" fontSize="8" fontFamily="monospace">5K</text>
            <text x="0" y="138" fill="#64748B" fontSize="8" fontFamily="monospace">0</text>

            {/* Smooth Area Path */}
            <path
              d="M15,115 C45,110 75,70 105,85 C135,100 165,60 195,78 C215,60 235,40 255,80 C275,65 295,45 300,50 L300,135 L15,135 Z"
              fill="url(#purpleAreaGrad)"
            />

            {/* Smooth Glowing Line Path */}
            <path
              d="M15,115 C45,110 75,70 105,85 C135,100 165,60 195,78 C215,60 235,40 255,80 C275,65 295,45 300,50"
              fill="none"
              stroke="url(#purpleStrokeGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Peak indicator dot on (235, 40) */}
            <circle cx="235" cy="40" r="4.5" fill="#FFFFFF" stroke="#8A2BE2" strokeWidth="2.5" />
          </svg>
        </div>

        {/* X-axis months labels */}
        <div className="flex justify-between items-center px-4 -mt-2 text-[10px] font-mono text-slate-400">
          <span>Feb</span>
          <span className="px-1.5 py-0.5 rounded bg-[#0075FF]/20 text-[#00A3FF] font-bold">Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
        </div>

        {/* Timeframe selector pills matching Screenshot 2 */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#18234E]">
          {(['1D', '1W', '1M', '3M', '1Y', 'All'] as const).map((tf) => {
            const isActive = timeframe === tf;
            return (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0075FF] text-white shadow-md shadow-[#0075FF]/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tf}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Income and Outcome Cards matching Screenshot 2 */}
      <div className="grid grid-cols-2 gap-3">
        {/* Income Card */}
        <div className="p-3.5 rounded-2xl bg-[#0C122C] border border-[#1A244E] shadow-md space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-[#0075FF]/20 border border-[#0075FF]/40 flex items-center justify-center text-[#0075FF]">
              <ArrowDownLeft className="w-4 h-4 stroke-[2.5]" />
            </div>
            <span className="text-xs text-slate-400 font-medium">Income</span>
          </div>
          <div>
            <div className="text-lg font-black font-sans text-white">$1,860.00</div>
            <div className="flex items-center space-x-1 text-[11px] text-[#00FF88] font-bold font-mono">
              <TrendingUp className="w-3 h-3" />
              <span>8.32%</span>
            </div>
          </div>
        </div>

        {/* Outcome Card */}
        <div className="p-3.5 rounded-2xl bg-[#0C122C] border border-[#1A244E] shadow-md space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-[#00E5FF]/20 border border-[#00E5FF]/40 flex items-center justify-center text-[#00E5FF]">
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </div>
            <span className="text-xs text-slate-400 font-medium">Outcome</span>
          </div>
          <div>
            <div className="text-lg font-black font-sans text-white">$1,240.00</div>
            <div className="flex items-center space-x-1 text-[11px] text-[#FF4D4D] font-bold font-mono">
              <TrendingDown className="w-3 h-3" />
              <span>3.21%</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Feature Quick Tiles matching Screenshot 2 */}
      <div className="grid grid-cols-4 gap-2.5">
        {/* Spot Trading */}
        <button
          onClick={onOpenTrade}
          className="p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#1A244E] hover:border-[#0075FF]/50 transition-all flex flex-col items-center justify-center cursor-pointer group shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-[#0075FF]/15 border border-[#0075FF]/30 flex items-center justify-center text-[#0075FF] group-hover:scale-105 transition-all">
            <ArrowLeftRight className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold text-slate-200 mt-2 text-center leading-tight">
            Spot Trading
          </span>
        </button>

        {/* P2P Trade */}
        <button
          onClick={onOpenP2P}
          className="p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#1A244E] hover:border-[#7928CA]/50 transition-all flex flex-col items-center justify-center cursor-pointer group shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-[#7928CA]/15 border border-[#7928CA]/30 flex items-center justify-center text-[#9D4EDD] group-hover:scale-105 transition-all">
            <Users className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold text-slate-200 mt-2 text-center leading-tight">
            P2P Trade
          </span>
        </button>

        {/* Staking */}
        <button
          onClick={onOpenStaking}
          className="p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#1A244E] hover:border-[#00FF88]/50 transition-all flex flex-col items-center justify-center cursor-pointer group shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-[#00FF88]/15 border border-[#00FF88]/30 flex items-center justify-center text-[#00FF88] group-hover:scale-105 transition-all">
            <Coins className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold text-slate-200 mt-2 text-center leading-tight">
            Staking
          </span>
        </button>

        {/* More */}
        <button
          onClick={onOpenWallet}
          className="p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#1A244E] hover:border-slate-500/50 transition-all flex flex-col items-center justify-center cursor-pointer group shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 group-hover:scale-105 transition-all">
            <MoreHorizontal className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold text-slate-200 mt-2 text-center leading-tight">
            More
          </span>
        </button>
      </div>

      {/* Top Movers Section matching Screenshot 2 */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold text-white tracking-wide">Top Movers</h3>
          <button
            onClick={onOpenTrade}
            className="text-xs font-semibold text-[#00A3FF] hover:text-cyan-300 transition-colors cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="space-y-2">
          {topMovers.map((pair) => {
            const isPositive = pair.change24h >= 0;
            return (
              <div
                key={pair.id}
                onClick={() => {
                  onSelectPair(pair);
                  onOpenTrade();
                }}
                className="p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#161F42] hover:border-[#0075FF]/40 transition-all flex items-center justify-between cursor-pointer group shadow-sm"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black shadow-md"
                    style={{
                      backgroundColor: `${pair.iconColor || '#0075FF'}22`,
                      color: pair.iconColor || '#0075FF',
                      border: `1px solid ${pair.iconColor || '#0075FF'}44`
                    }}
                  >
                    {(pair.baseAsset || pair.symbol || '').slice(0, 1)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white group-hover:text-[#00A3FF] transition-colors">
                      {pair.name || pair.baseAsset}
                    </div>
                    <div className="text-[11px] text-slate-400 uppercase font-mono">
                      {pair.baseAsset}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm font-bold font-mono text-white">
                    ${pair.price >= 1 ? pair.price.toLocaleString(undefined, { minimumFractionDigits: 2 }) : pair.price.toFixed(4)}
                  </div>
                  <div className={`text-[11px] font-mono font-semibold ${isPositive ? 'text-[#00FF88]' : 'text-[#FF4D4D]'}`}>
                    {isPositive ? `+${pair.change24h}%` : `${pair.change24h}%`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
