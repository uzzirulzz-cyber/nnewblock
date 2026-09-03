import React, { useState } from 'react';
import { 
  ChevronLeft, 
  SlidersHorizontal, 
  TrendingUp, 
  Target, 
  Sparkles, 
  ArrowDownLeft, 
  ArrowUpRight, 
  ArrowLeftRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { CryptoPair } from '../types';

interface FintechStatisticsProps {
  onBack: () => void;
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  onOpenTrade: () => void;
}

export const FintechStatistics: React.FC<FintechStatisticsProps> = ({
  onBack,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenTrade,
}) => {
  const [period, setPeriod] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Yearly'>('Weekly');
  const [activeBar, setActiveBar] = useState<number>(4); // Friday default

  // Days and trading volume values matching screenshot
  const volumeData = [
    { day: 'Mon', val: 1800, height: 45 },
    { day: 'Tue', val: 2400, height: 60 },
    { day: 'Wed', val: 2100, height: 50 },
    { day: 'Thu', val: 3100, height: 75 },
    { day: 'Fri', val: 3820, height: 95 }, // Peak Friday tooltip
    { day: 'Sat', val: 2700, height: 65 },
    { day: 'Sun', val: 2900, height: 70 },
  ];

  // Asset allocation donut segments matching screenshot
  const allocations = [
    { name: 'BTC', pct: 40.2, color: '#FF9900', strokeDash: '101 150', strokeOffset: '0' },
    { name: 'ETH', pct: 25.8, color: '#0075FF', strokeDash: '65 186', strokeOffset: '-101' },
    { name: 'USDT', pct: 15.6, color: '#00E5FF', strokeDash: '39 212', strokeOffset: '-166' },
    { name: 'BNB', pct: 10.3, color: '#F3BA2F', strokeDash: '26 225', strokeOffset: '-205' },
    { name: 'Others', pct: 8.1, color: '#64748B', strokeDash: '20 231', strokeOffset: '-231' },
  ];

  return (
    <div className="w-full max-w-xl mx-auto pb-24 md:pb-12 space-y-4 md:space-y-5 px-3 md:px-4">
      {/* Top Header matching Screenshot 3 */}
      <div className="flex items-center justify-between pt-3 pb-1">
        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-[#0E1432]/80 border border-[#1C254A] text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <h2 className="text-base font-bold text-white tracking-wide">Statistics</h2>

        <button
          onClick={() => alert('Filter settings: Spot, Margin, Staking combined analytics active.')}
          className="p-2 rounded-xl bg-[#0E1432]/80 border border-[#1C254A] text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Timeframe Filter Pills: Daily | Weekly | Monthly | Yearly */}
      <div className="p-1 rounded-2xl bg-[#0C122C] border border-[#161F42] grid grid-cols-4 gap-1">
        {(['Daily', 'Weekly', 'Monthly', 'Yearly'] as const).map((p) => {
          const isActive = period === p;
          return (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                isActive
                  ? 'bg-[#0075FF] text-white shadow-md shadow-[#0075FF]/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {p}
            </button>
          );
        })}
      </div>

      {/* Trading Volume Card with Bar Chart matching Screenshot 3 */}
      <div className="relative p-5 rounded-3xl bg-gradient-to-br from-[#0D1438] via-[#0A0F2B] to-[#070A1C] border border-[#1D2B5D] shadow-2xl space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-slate-400">Trading Volume</span>
          <div className="text-3xl font-black font-sans text-white tracking-tight">
            $18,642.50
          </div>
          <div className="flex items-center space-x-1.5 text-xs text-[#00FF88] font-bold font-mono">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>15.6% vs last week</span>
          </div>
        </div>

        {/* Vertical Bar Chart with Tooltip on Friday matching Screenshot 3 */}
        <div className="relative pt-8 pb-2">
          {/* Tooltip on active bar (Fri) */}
          {activeBar !== null && (
            <div
              className="absolute top-0 z-10 -translate-x-1/2 transition-all"
              style={{ left: `${((activeBar * 2 + 1) / (volumeData.length * 2)) * 100}%` }}
            >
              <div className="px-2.5 py-1 rounded-lg bg-[#0075FF] text-white text-[10px] font-bold font-mono shadow-lg shadow-[#0075FF]/40 border border-blue-400/30">
                ${volumeData[activeBar].val.toLocaleString()}
              </div>
              <div className="w-1.5 h-1.5 bg-[#0075FF] rotate-45 mx-auto -mt-1" />
            </div>
          )}

          {/* Bars */}
          <div className="h-32 flex items-end justify-between px-2 gap-2">
            {volumeData.map((d, idx) => {
              const isSelected = activeBar === idx;
              return (
                <div
                  key={d.day}
                  onClick={() => setActiveBar(idx)}
                  className="flex-1 flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className="w-full flex items-end justify-center h-28">
                    <div
                      style={{ height: `${d.height}%` }}
                      className={`w-full max-w-[28px] rounded-t-lg transition-all ${
                        isSelected
                          ? 'bg-gradient-to-t from-[#0052CC] via-[#0075FF] to-[#00E5FF] shadow-lg shadow-[#0075FF]/50 scale-105'
                          : 'bg-gradient-to-t from-[#0C1B45] to-[#0052CC]/70 group-hover:to-[#0075FF]'
                      }`}
                    />
                  </div>
                  <span className={`text-[11px] font-mono transition-colors ${
                    isSelected ? 'text-white font-bold' : 'text-slate-400 group-hover:text-slate-200'
                  }`}>
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2 Key Performance Metrics Badges: Total Trades & Success Rate */}
      <div className="grid grid-cols-2 gap-3">
        {/* Total Trades Card */}
        <div className="p-3.5 rounded-2xl bg-[#0C122C] border border-[#1A244E] shadow-md space-y-2 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium">Total Trades</span>
            <div className="text-2xl font-black font-mono text-white">560</div>
            <div className="flex items-center space-x-1 text-[11px] text-[#00FF88] font-bold font-mono">
              <TrendingUp className="w-3 h-3" />
              <span>12.4%</span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-full bg-[#00FF88]/15 border border-[#00FF88]/30 flex items-center justify-center text-[#00FF88]">
            <Target className="w-5 h-5" />
          </div>
        </div>

        {/* Success Rate Card */}
        <div className="p-3.5 rounded-2xl bg-[#0C122C] border border-[#1A244E] shadow-md space-y-2 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium">Success Rate</span>
            <div className="text-2xl font-black font-mono text-white">78.6%</div>
            <div className="flex items-center space-x-1 text-[11px] text-[#00FF88] font-bold font-mono">
              <TrendingUp className="w-3 h-3" />
              <span>5.3%</span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-full bg-[#7928CA]/15 border border-[#7928CA]/30 flex items-center justify-center text-[#9D4EDD]">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Asset Allocation Donut Chart matching Screenshot 3 */}
      <div className="p-5 rounded-3xl bg-[#0C122C] border border-[#1A244E] shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white tracking-wide">Asset Allocation</h3>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* SVG Donut Chart with Center Text */}
          <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle track */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#121838"
                strokeWidth="12"
              />

              {/* BTC segment (40.2%) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#FF9900"
                strokeWidth="12"
                strokeDasharray="101 150"
                strokeDashoffset="0"
                strokeLinecap="round"
              />

              {/* ETH segment (25.8%) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#0075FF"
                strokeWidth="12"
                strokeDasharray="65 186"
                strokeDashoffset="-101"
              />

              {/* USDT segment (15.6%) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#00E5FF"
                strokeWidth="12"
                strokeDasharray="39 212"
                strokeDashoffset="-166"
              />

              {/* BNB segment (10.3%) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#F3BA2F"
                strokeWidth="12"
                strokeDasharray="26 225"
                strokeDashoffset="-205"
              />

              {/* Others segment (8.1%) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                stroke="#64748B"
                strokeWidth="12"
                strokeDasharray="20 231"
                strokeDashoffset="-231"
              />
            </svg>

            {/* Donut Center Display: Total $12,965 */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-[10px] text-slate-400 font-medium">Total</span>
              <span className="text-sm font-black font-mono text-white">$12,965</span>
            </div>
          </div>

          {/* Allocation Legend List matching Screenshot 3 */}
          <div className="flex-1 w-full space-y-2">
            {allocations.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center space-x-2.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="font-bold text-white">{item.name}</span>
                </div>
                <span className="text-slate-300 font-semibold">{item.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity List matching Screenshot 3 */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold text-white tracking-wide">Recent Activity</h3>
          <button
            onClick={onOpenTrade}
            className="text-xs font-semibold text-[#00A3FF] hover:text-cyan-300 transition-colors cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="space-y-2">
          {/* Deposit USDT */}
          <div 
            onClick={onOpenDeposit}
            className="p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#161F42] hover:border-[#0075FF]/40 transition-all flex items-center justify-between cursor-pointer group shadow-sm"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#00E5FF]/15 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] font-black text-sm">
                ₮
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-[#00A3FF] transition-colors">
                  Deposit
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  USDT • Today, 10:30 AM
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold font-mono text-[#00FF88]">
                +500.00
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                Completed
              </div>
            </div>
          </div>

          {/* Withdraw BTC */}
          <div 
            onClick={onOpenWithdraw}
            className="p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#161F42] hover:border-[#0075FF]/40 transition-all flex items-center justify-between cursor-pointer group shadow-sm"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#FF9900]/15 border border-[#FF9900]/30 flex items-center justify-center text-[#FF9900] font-black text-sm">
                ₿
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-[#00A3FF] transition-colors">
                  Withdraw
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  BTC • Today, 09:15 AM
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold font-mono text-[#FF4D4D]">
                -0.0201
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                Completed
              </div>
            </div>
          </div>

          {/* Trade ETH/USDT */}
          <div 
            onClick={onOpenTrade}
            className="p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#161F42] hover:border-[#0075FF]/40 transition-all flex items-center justify-between cursor-pointer group shadow-sm"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#0075FF]/15 border border-[#0075FF]/30 flex items-center justify-center text-[#0075FF] font-black text-sm">
                Ξ
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-[#00A3FF] transition-colors">
                  Trade
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  ETH/USDT • Today, 08:45 AM
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold font-mono text-[#00FF88]">
                +2.35
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                Filled
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
