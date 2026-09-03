import React from 'react';
import { ShieldCheck, Lock, Award, ArrowUpRight, Plus, Eye, TrendingUp, Sparkles } from 'lucide-react';

interface TradingHeroBannerProps {
  onStartTrading: () => void;
  onExploreMarkets: () => void;
  openDepositModal: () => void;
  openWithdrawModal: () => void;
  portfolioValue: number;
}

export const TradingHeroBanner: React.FC<TradingHeroBannerProps> = ({
  onStartTrading,
  onExploreMarkets,
  openDepositModal,
  openWithdrawModal,
  portfolioValue
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 select-none">
      {/* Welcome Hero Card (2 cols on lg) */}
      <div className="lg:col-span-2 relative rounded-3xl bg-gradient-to-r from-[#060E1C] via-[#08172D] to-[#0A2242] border border-[#00A3FF]/30 p-6 shadow-2xl overflow-hidden flex flex-col justify-between">
        {/* Glowing cyber particle effects & neon rings */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00A3FF]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#FFB800]/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00A3FF]/15 border border-[#00A3FF]/30 text-[#00A3FF] text-[11px] font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
            <span>Institutional Grade Crypto Exchange</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white font-sans tracking-tight mb-2">
            WELCOME TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A3FF] via-cyan-300 to-[#FFB800]">BLOCKEXCHANGE</span>
          </h1>

          <p className="text-xs text-slate-300 font-medium leading-relaxed mb-6">
            Trade. Invest. Grow. Discover the world of digital assets with advanced trading tools,
            sub-millisecond execution, deep liquidity, and institutional-grade security.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onStartTrading}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FFB800] via-[#F3BA2F] to-[#D99A00] text-black font-black text-xs hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-[#FFB800]/25 cursor-pointer flex items-center space-x-2"
            >
              <span>Start Trading</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              onClick={onExploreMarkets}
              className="px-5 py-2.5 rounded-xl bg-[#081221]/80 hover:bg-[#0B1A33] border border-slate-700 hover:border-[#00A3FF]/50 text-white font-bold text-xs transition-all cursor-pointer"
            >
              Explore Markets
            </button>
          </div>
        </div>

        {/* 3D Glowing Bitcoin Hologram Asset matching Image 2 */}
        <div className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 items-center justify-center pointer-events-none">
          <div className="relative w-40 h-40 flex items-center justify-center">
            {/* Outer rotating neon rings */}
            <div className="absolute inset-0 rounded-full border border-[#00A3FF]/40 animate-spin" style={{ animationDuration: '20s' }}></div>
            <div className="absolute inset-2 rounded-full border-2 border-dashed border-[#FFB800]/50 animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }}></div>
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#00A3FF]/20 to-[#FFB800]/20 blur-md"></div>

            {/* Glowing Bitcoin Coin */}
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-b from-[#FFE082] via-[#FFB800] to-[#E59E00] border-2 border-[#FFF3C4] flex items-center justify-center shadow-2xl shadow-[#FFB800]/50">
              <div className="w-20 h-20 rounded-full border border-[#FFE082]/60 flex items-center justify-center text-4xl font-extrabold text-black drop-shadow font-mono">
                ₿
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Card & Quick Actions matching Image 2 right */}
      <div className="rounded-3xl bg-[#081221] border border-[#00A3FF]/25 p-5 shadow-2xl flex flex-col justify-between">
        <div>
          {/* User info header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#00A3FF] to-indigo-600 text-white font-black text-sm flex items-center justify-center shadow-md">
                M
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-sm text-white">Muhammad Uzair</span>
                </div>
                <span className="text-[11px] text-[#FFB800] font-medium">Super Administrator</span>
              </div>
            </div>
            <span className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-[#00FF88]/15 border border-[#00FF88]/30 text-[#00FF88] text-[10px] font-bold">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified</span>
            </span>
          </div>

          {/* Balance display */}
          <div className="space-y-1 mb-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Total Portfolio Value</span>
              <Eye className="w-3.5 h-3.5 text-slate-400 cursor-pointer hover:text-white" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-black font-mono text-white tracking-tight">
                ${portfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="text-xs font-bold text-[#00FF88] font-mono flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" />
                +8.45% (24h)
              </span>
            </div>
          </div>

          {/* Quick Deposit & Withdraw Buttons */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              onClick={openDepositModal}
              className="py-2 px-3 rounded-xl bg-gradient-to-r from-[#00A3FF] to-[#0070E0] hover:from-[#26B4FF] hover:to-[#0080FF] text-white text-xs font-bold shadow-md shadow-[#00A3FF]/20 flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Deposit</span>
            </button>
            <button
              onClick={openWithdrawModal}
              className="py-2 px-3 rounded-xl bg-[#FFB800]/15 hover:bg-[#FFB800]/25 border border-[#FFB800]/40 text-[#FFB800] text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
            >
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Withdraw</span>
            </button>
          </div>
        </div>

        {/* Security / VIP Badges matching Image 2 */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800/80 text-center">
          <div className="p-2 rounded-xl bg-[#060E1C] border border-slate-800/80">
            <ShieldCheck className="w-4 h-4 text-[#00FF88] mx-auto mb-1" />
            <div className="text-[10px] font-bold text-white">KYC</div>
            <div className="text-[9px] text-[#00FF88]">Verified</div>
          </div>
          <div className="p-2 rounded-xl bg-[#060E1C] border border-slate-800/80">
            <Lock className="w-4 h-4 text-[#00A3FF] mx-auto mb-1" />
            <div className="text-[10px] font-bold text-white">2FA</div>
            <div className="text-[9px] text-[#00A3FF]">Active</div>
          </div>
          <div className="p-2 rounded-xl bg-[#060E1C] border border-slate-800/80">
            <Award className="w-4 h-4 text-[#FFB800] mx-auto mb-1" />
            <div className="text-[10px] font-bold text-white">VIP</div>
            <div className="text-[9px] text-[#FFB800]">Tier 5</div>
          </div>
        </div>
      </div>
    </div>
  );
};
