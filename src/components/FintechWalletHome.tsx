import React, { useState } from 'react';
import { 
  Bell, 
  Eye, 
  EyeOff, 
  ArrowDown, 
  ArrowUp, 
  ArrowLeftRight, 
  Plus, 
  CheckCircle2, 
  ChevronDown, 
  TrendingUp, 
  TrendingDown, 
  ShieldCheck,
  Zap,
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';
import { CryptoPair } from '../types';

interface FintechWalletHomeProps {
  pairs: CryptoPair[];
  onSelectPair: (pair: CryptoPair) => void;
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  onOpenTransfer: () => void;
  onOpenTrade: () => void;
  onOpenOverview: () => void;
  onOpenStaking: () => void;
  onOpenKYC: () => void;
}

export const FintechWalletHome: React.FC<FintechWalletHomeProps> = ({
  pairs,
  onSelectPair,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenTransfer,
  onOpenTrade,
  onOpenOverview,
  onOpenStaking,
  onOpenKYC,
}) => {
  const [showBalance, setShowBalance] = useState<boolean>(true);
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'GBP' | 'BTC'>('USD');
  const [showMoreActions, setShowMoreActions] = useState<boolean>(false);

  // Currency multiplier calculation
  const currencyMultiplier = currency === 'EUR' ? 0.92 : currency === 'GBP' ? 0.79 : currency === 'BTC' ? 0.000019 : 1;
  const currencySymbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : '₿ ';
  
  const rawBalance = 12965.00;
  const displayBalance = (rawBalance * currencyMultiplier).toLocaleString(undefined, {
    minimumFractionDigits: currency === 'BTC' ? 6 : 2,
    maximumFractionDigits: currency === 'BTC' ? 6 : 2,
  });

  return (
    <div className="w-full max-w-xl mx-auto pb-24 md:pb-12 space-y-4 md:space-y-5 px-3 md:px-4">
      {/* Top Header Bar matching blockexchange.buzz brand in screenshot */}
      <div className="flex items-center justify-between pt-3 pb-1">
        <div className="flex items-center space-x-2.5">
          {/* Hexagonal Blue 3D Brand Logo */}
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-[#0075FF] via-[#00A3FF] to-[#7928CA] flex items-center justify-center p-0.5 shadow-lg shadow-[#0075FF]/30">
            <div className="w-full h-full bg-[#080C1E] rounded-[7px] flex items-center justify-center">
              <div className="w-4 h-4 bg-gradient-to-br from-[#00A3FF] to-[#7928CA] transform rotate-45 rounded-[2px]" />
            </div>
          </div>
          <span className="text-base font-black tracking-tight text-white font-sans flex items-center">
            blockexchange<span className="text-[#00A3FF]">.buzz</span>
          </span>
        </div>

        <button 
          onClick={() => alert('Notifications: All multi-sig cryptographic settlement systems active.')}
          className="relative p-2 rounded-full bg-[#0E1432]/80 border border-[#1C254A] text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#7928CA] ring-2 ring-[#080C1E]" />
        </button>
      </div>

      {/* User Welcome Profile Card */}
      <div 
        onClick={onOpenKYC}
        className="p-3.5 rounded-2xl bg-gradient-to-r from-[#0C122C] to-[#0A0E24] border border-[#1A244E] hover:border-[#0075FF]/40 transition-all flex items-center justify-between cursor-pointer group shadow-lg"
      >
        <div className="flex items-center space-x-3">
          {/* User Avatar with radiant cyan-blue ring */}
          <div className="relative w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-[#0075FF] via-[#00E5FF] to-[#7928CA]">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
              alt="Xaviora Medley"
              className="w-full h-full rounded-full object-cover bg-slate-900"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#00FF88] rounded-full ring-2 ring-[#080C1E]" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block leading-tight">Welcome back,</span>
            <h3 className="text-sm font-bold text-white group-hover:text-[#00A3FF] transition-colors leading-snug">
              Xaviora Medley!
            </h3>
            <div className="flex items-center space-x-1.5 mt-0.5">
              <span className="text-[10px] text-slate-400 font-mono">ID: BX932145</span>
              <span className="text-[10px] text-slate-500">•</span>
              <span className="inline-flex items-center space-x-1 text-[10px] text-[#00FF88] font-semibold">
                <span>Verified</span>
                <CheckCircle2 className="w-3 h-3 fill-[#00FF88] text-[#080C1E]" />
              </span>
            </div>
          </div>
        </div>

        <div className="p-2 rounded-xl bg-[#141D42]/60 border border-[#202E5E] text-slate-400 group-hover:text-white transition-colors">
          <ShieldCheck className="w-4 h-4 text-[#00E5FF]" />
        </div>
      </div>

      {/* Total Balance Card matching Screenshot 1 */}
      <div className="relative p-5 rounded-3xl bg-gradient-to-br from-[#0F173D] via-[#0B102B] to-[#070A1C] border border-[#1E2B5C] shadow-2xl overflow-hidden group">
        {/* Ambient background glow */}
        <div className="absolute -top-16 -right-16 w-44 h-44 bg-[#0075FF]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-44 h-44 bg-[#7928CA]/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top balance card controls */}
        <div className="relative z-10 flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-300">Total Balance</span>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {showBalance ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Currency dropdown selector */}
          <div className="relative">
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as any)}
              className="bg-[#121A3F] border border-[#223063] text-xs font-bold text-slate-200 py-1 pl-2.5 pr-6 rounded-xl cursor-pointer focus:outline-none appearance-none hover:border-[#0075FF]"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="BTC">BTC</option>
            </select>
            <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
          </div>
        </div>

        {/* Big Amount Typography */}
        <div className="relative z-10 space-y-1 mb-3">
          <div className="text-3xl sm:text-4xl font-black font-sans text-white tracking-tight">
            {showBalance ? `${currencySymbol}${displayBalance}` : '••••••••'}
          </div>
          <div className="text-xs text-slate-400 font-mono">
            {showBalance ? '≈ 0.248713 BTC' : '≈ •••••• BTC'}
          </div>
        </div>

        {/* Flowing purple/blue neon sparkline graph curve matching the image */}
        <div className="relative z-10 h-10 w-full overflow-hidden mt-1">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 320 40" preserveAspectRatio="none">
            <defs>
              <linearGradient id="balanceLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0075FF" />
                <stop offset="50%" stopColor="#9D4EDD" />
                <stop offset="100%" stopColor="#00E5FF" />
              </linearGradient>
            </defs>
            <path
              d="M0,28 Q30,12 60,22 T120,18 T180,26 T240,10 T300,16 L320,12"
              fill="none"
              stroke="url(#balanceLineGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 4 Quick Action Buttons matching Screenshot 1 */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {/* Deposit */}
        <button
          onClick={onOpenDeposit}
          className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#1A244E] hover:border-[#7928CA]/50 transition-all group cursor-pointer shadow-md"
        >
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1A2350] to-[#0A0F26] border border-[#26356E] flex items-center justify-center text-[#9D4EDD] group-hover:scale-105 group-hover:text-[#C77DFF] transition-all shadow-md">
            <ArrowDown className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-[11px] font-bold text-slate-300 group-hover:text-white mt-2">
            Deposit
          </span>
        </button>

        {/* Withdraw */}
        <button
          onClick={onOpenWithdraw}
          className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#1A244E] hover:border-[#7928CA]/50 transition-all group cursor-pointer shadow-md"
        >
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1A2350] to-[#0A0F26] border border-[#26356E] flex items-center justify-center text-[#9D4EDD] group-hover:scale-105 group-hover:text-[#C77DFF] transition-all shadow-md">
            <ArrowUp className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-[11px] font-bold text-slate-300 group-hover:text-white mt-2">
            Withdraw
          </span>
        </button>

        {/* Transfer */}
        <button
          onClick={onOpenTransfer}
          className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#1A244E] hover:border-[#0075FF]/50 transition-all group cursor-pointer shadow-md"
        >
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1A2350] to-[#0A0F26] border border-[#26356E] flex items-center justify-center text-[#00E5FF] group-hover:scale-105 group-hover:text-cyan-300 transition-all shadow-md">
            <ArrowLeftRight className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-[11px] font-bold text-slate-300 group-hover:text-white mt-2">
            Transfer
          </span>
        </button>

        {/* + More */}
        <button
          onClick={() => setShowMoreActions(!showMoreActions)}
          className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#1A244E] hover:border-[#0075FF]/50 transition-all group cursor-pointer shadow-md"
        >
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1A2350] to-[#0A0F26] border border-[#26356E] flex items-center justify-center text-[#0075FF] group-hover:scale-105 group-hover:text-blue-300 transition-all shadow-md">
            <Plus className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-[11px] font-bold text-slate-300 group-hover:text-white mt-2">
            + More
          </span>
        </button>
      </div>

      {/* Expanded Quick Actions if toggled */}
      {showMoreActions && (
        <div className="p-3.5 rounded-2xl bg-[#0B0F28] border border-[#1C254E] grid grid-cols-3 gap-2 text-xs">
          <button
            onClick={onOpenStaking}
            className="p-2.5 rounded-xl bg-[#12173B] hover:bg-[#182050] text-left cursor-pointer transition-colors"
          >
            <span className="text-[#00FF88] font-bold block">Staking Vaults</span>
            <span className="text-[10px] text-slate-400">Up to 24.5% APY</span>
          </button>
          <button
            onClick={onOpenOverview}
            className="p-2.5 rounded-xl bg-[#12173B] hover:bg-[#182050] text-left cursor-pointer transition-colors"
          >
            <span className="text-[#00E5FF] font-bold block">P2P Escrow</span>
            <span className="text-[10px] text-slate-400">0% maker fee</span>
          </button>
          <button
            onClick={onOpenTrade}
            className="p-2.5 rounded-xl bg-[#12173B] hover:bg-[#182050] text-left cursor-pointer transition-colors"
          >
            <span className="text-[#9D4EDD] font-bold block">Futures 125x</span>
            <span className="text-[10px] text-slate-400">Isolated leverage</span>
          </button>
        </div>
      )}

      {/* Promotional Banner: Trade. Exchange. Grow. matching Screenshot 1 */}
      <div className="relative p-5 rounded-3xl bg-gradient-to-r from-[#0C1333] via-[#0E1940] to-[#081026] border border-[#1E2C60] overflow-hidden shadow-xl">
        {/* Floating 3D Elements graphic overlay */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 w-32 h-32 pointer-events-none flex items-center justify-center">
          <div className="relative w-24 h-24">
            {/* Glowing isometric cubes & crypto token illustration */}
            <div className="absolute top-0 right-2 w-12 h-12 rounded-xl bg-gradient-to-br from-[#0075FF] to-[#7928CA] opacity-85 rotate-12 blur-[1px] shadow-lg shadow-[#0075FF]/50" />
            <div className="absolute bottom-2 left-1 w-10 h-10 rounded-lg bg-gradient-to-tr from-[#00E5FF] to-[#0075FF] opacity-90 -rotate-12 shadow-lg shadow-[#00E5FF]/40 flex items-center justify-center font-black text-xs text-white">
              ₿
            </div>
            <div className="absolute -top-1 left-3 w-7 h-7 rounded-md bg-[#9D4EDD] opacity-75 rotate-45 shadow-sm" />
          </div>
        </div>

        <div className="relative z-10 max-w-[210px] sm:max-w-xs space-y-2">
          <h4 className="text-base sm:text-lg font-black text-white tracking-tight leading-tight">
            Trade. Exchange. Grow.
          </h4>
          <p className="text-[11px] text-slate-400 leading-normal">
            Join thousands of traders on <span className="text-[#00A3FF] font-semibold">blockexchange.buzz</span>
          </p>
          <button
            onClick={onOpenTrade}
            className="mt-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0075FF] to-[#0052CC] hover:from-[#1A82FF] hover:to-[#0060E6] text-white text-xs font-bold shadow-lg shadow-[#0075FF]/30 transition-all cursor-pointer flex items-center space-x-1.5"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Watchlist Section matching Screenshot 1 */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold text-white tracking-wide">Watchlist</h3>
          <button
            onClick={onOpenOverview}
            className="text-xs font-semibold text-[#00A3FF] hover:text-cyan-300 transition-colors cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="space-y-2">
          {pairs.slice(0, 5).map((pair) => {
            const isPositive = pair.change24h >= 0;
            const spark = pair.sparkline && pair.sparkline.length ? pair.sparkline : [40, 42, 41, 45, 44, 48];
            const min = Math.min(...spark);
            const max = Math.max(...spark);
            const range = max - min || 1;

            const points = spark
              .map((val, idx) => {
                const x = (idx / (spark.length - 1)) * 60;
                const y = 20 - ((val - min) / range) * 18;
                return `${x},${y}`;
              })
              .join(' ');

            return (
              <div
                key={pair.id}
                onClick={() => {
                  onSelectPair(pair);
                  onOpenTrade();
                }}
                className="p-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#161F42] hover:border-[#0075FF]/40 transition-all flex items-center justify-between cursor-pointer group shadow-sm"
              >
                {/* Left Coin Icon & Symbol */}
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

                {/* Center Mini Sparkline */}
                <div className="hidden sm:block w-16 h-6">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 60 20">
                    <polyline
                      fill="none"
                      stroke={isPositive ? '#00FF88' : '#FF4D4D'}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={points}
                    />
                  </svg>
                </div>

                {/* Right Price & % Change */}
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
