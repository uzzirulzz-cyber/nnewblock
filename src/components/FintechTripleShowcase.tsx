import React from 'react';
import { FintechWalletHome } from './FintechWalletHome';
import { FintechOverview } from './FintechOverview';
import { FintechStatistics } from './FintechStatistics';
import { CryptoPair } from '../types';
import { Wifi, Battery, Signal, Sparkles } from 'lucide-react';

interface FintechTripleShowcaseProps {
  pairs: CryptoPair[];
  onSelectPair: (pair: CryptoPair) => void;
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  onOpenTransfer: () => void;
  onOpenTrade: () => void;
  onOpenOverview: () => void;
  onOpenStaking: () => void;
  onOpenKYC: () => void;
  onOpenWallet: () => void;
}

export const FintechTripleShowcase: React.FC<FintechTripleShowcaseProps> = ({
  pairs,
  onSelectPair,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenTransfer,
  onOpenTrade,
  onOpenOverview,
  onOpenStaking,
  onOpenKYC,
  onOpenWallet,
}) => {
  return (
    <div className="w-full py-6 px-4 space-y-6">
      {/* Top Banner indicating the Showcase Mode */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between p-4 rounded-2xl bg-[#0C122C] border border-[#1E2B5C] gap-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0075FF] via-[#00A3FF] to-[#7928CA] flex items-center justify-center text-white font-black shadow-lg shadow-[#0075FF]/30">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>blockexchange.buzz</span>
              <span className="px-2 py-0.5 rounded-full bg-[#0075FF]/20 text-[#00A3FF] text-[10px] font-mono font-bold">
                Deep Root Edition
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              High-fidelity mobile experience replicating the 3 core views: Home, Overview, and Statistics.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenTrade}
            className="px-4 py-2 rounded-xl bg-[#0075FF] hover:bg-blue-600 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
          >
            Launch Trading Terminal
          </button>
        </div>
      </div>

      {/* Triple Device Showcase Grid matching the uploaded image */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start justify-center">
        {/* ============================================================
            DEVICE 1: HOME (Screen 1 Left)
           ============================================================ */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[380px] rounded-[44px] bg-[#060814] border-[7px] border-[#151C3B] shadow-[0_25px_60px_-15px_rgba(0,117,255,0.25)] overflow-hidden relative group">
            {/* Glossy top edge highlight */}
            <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-30" />
            
            {/* Status Bar */}
            <div className="pt-3 px-6 flex items-center justify-between text-xs text-slate-400 select-none z-20">
              <span className="font-semibold text-white">9:41</span>
              <div className="flex items-center space-x-1.5 text-white">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <Battery className="w-3.5 h-3.5 fill-white" />
              </div>
            </div>

            {/* Screen Content */}
            <div className="pt-2 px-1">
              <FintechWalletHome
                pairs={pairs}
                onSelectPair={onSelectPair}
                onOpenDeposit={onOpenDeposit}
                onOpenWithdraw={onOpenWithdraw}
                onOpenTransfer={onOpenTransfer}
                onOpenTrade={onOpenTrade}
                onOpenOverview={onOpenOverview}
                onOpenStaking={onOpenStaking}
                onOpenKYC={onOpenKYC}
              />
            </div>
          </div>
          <span className="text-xs font-bold text-slate-400 mt-3 font-mono">1. Home & Quick Actions</span>
        </div>

        {/* ============================================================
            DEVICE 2: OVERVIEW (Screen 2 Center)
           ============================================================ */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[380px] rounded-[44px] bg-[#060814] border-[7px] border-[#151C3B] shadow-[0_25px_60px_-15px_rgba(138,43,226,0.25)] overflow-hidden relative group">
            <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-30" />

            {/* Status Bar */}
            <div className="pt-3 px-6 flex items-center justify-between text-xs text-slate-400 select-none z-20">
              <span className="font-semibold text-white">9:41</span>
              <div className="flex items-center space-x-1.5 text-white">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <Battery className="w-3.5 h-3.5 fill-white" />
              </div>
            </div>

            {/* Screen Content */}
            <div className="pt-2 px-1">
              <FintechOverview
                pairs={pairs}
                onSelectPair={onSelectPair}
                onOpenTrade={onOpenTrade}
                onOpenP2P={onOpenTransfer}
                onOpenStaking={onOpenStaking}
                onOpenWallet={onOpenWallet}
              />
            </div>
          </div>
          <span className="text-xs font-bold text-slate-400 mt-3 font-mono">2. Overview & Interactive Chart</span>
        </div>

        {/* ============================================================
            DEVICE 3: STATISTICS (Screen 3 Right)
           ============================================================ */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-[380px] rounded-[44px] bg-[#060814] border-[7px] border-[#151C3B] shadow-[0_25px_60px_-15px_rgba(0,229,255,0.25)] overflow-hidden relative group">
            <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-30" />

            {/* Status Bar */}
            <div className="pt-3 px-6 flex items-center justify-between text-xs text-slate-400 select-none z-20">
              <span className="font-semibold text-white">9:41</span>
              <div className="flex items-center space-x-1.5 text-white">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <Battery className="w-3.5 h-3.5 fill-white" />
              </div>
            </div>

            {/* Screen Content */}
            <div className="pt-2 px-1">
              <FintechStatistics
                onBack={onOpenOverview}
                onOpenDeposit={onOpenDeposit}
                onOpenWithdraw={onOpenWithdraw}
                onOpenTrade={onOpenTrade}
              />
            </div>
          </div>
          <span className="text-xs font-bold text-slate-400 mt-3 font-mono">3. Analytics & Asset Allocation</span>
        </div>
      </div>
    </div>
  );
};
