import React from 'react';
import { Home, LineChart, ArrowLeftRight, Wallet, User } from 'lucide-react';
import { ViewMode } from '../types';

interface FintechBottomNavProps {
  activeView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  onOpenTradeModal: () => void;
}

export const FintechBottomNav: React.FC<FintechBottomNavProps> = ({
  activeView,
  onViewChange,
  onOpenTradeModal,
}) => {
  return (
    <div className="fixed bottom-3 inset-x-0 z-40 max-w-sm mx-auto px-4 pointer-events-none">
      <div className="p-1.5 rounded-full bg-[#090D24]/90 backdrop-blur-2xl border border-[#1E2B5C] shadow-2xl shadow-black/80 flex items-center justify-between pointer-events-auto">
        {/* Home Tab */}
        <button
          onClick={() => onViewChange('home')}
          className={`flex-1 py-1.5 flex flex-col items-center justify-center transition-all cursor-pointer ${
            activeView === 'home' ? 'text-[#0075FF]' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className={`p-1 rounded-full ${activeView === 'home' ? 'bg-[#0075FF]/20 text-[#00A3FF]' : ''}`}>
            <Home className="w-5 h-5 stroke-[2.2]" />
          </div>
          <span className="text-[10px] font-bold mt-0.5">Home</span>
        </button>

        {/* Market / Overview Tab */}
        <button
          onClick={() => onViewChange('overview')}
          className={`flex-1 py-1.5 flex flex-col items-center justify-center transition-all cursor-pointer ${
            activeView === 'overview' ? 'text-[#0075FF]' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className={`p-1 rounded-full ${activeView === 'overview' ? 'bg-[#0075FF]/20 text-[#00A3FF]' : ''}`}>
            <LineChart className="w-5 h-5 stroke-[2.2]" />
          </div>
          <span className="text-[10px] font-bold mt-0.5">Market</span>
        </button>

        {/* Center Floating Glowing Action Button (Swap / Trade) matching Screenshot 2 */}
        <div className="flex-none -my-3 px-1">
          <button
            onClick={onOpenTradeModal}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#0052CC] via-[#0075FF] to-[#7928CA] p-0.5 shadow-xl shadow-[#0075FF]/50 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center cursor-pointer group"
          >
            <div className="w-full h-full rounded-full bg-[#080C1E] group-hover:bg-[#0E1538] flex items-center justify-center text-[#00E5FF] transition-colors">
              <ArrowLeftRight className="w-5 h-5 stroke-[2.5]" />
            </div>
          </button>
        </div>

        {/* Wallet Tab */}
        <button
          onClick={() => onViewChange('wallet')}
          className={`flex-1 py-1.5 flex flex-col items-center justify-center transition-all cursor-pointer ${
            activeView === 'wallet' ? 'text-[#0075FF]' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className={`p-1 rounded-full ${activeView === 'wallet' ? 'bg-[#0075FF]/20 text-[#00A3FF]' : ''}`}>
            <Wallet className="w-5 h-5 stroke-[2.2]" />
          </div>
          <span className="text-[10px] font-bold mt-0.5">Wallet</span>
        </button>

        {/* Profile / Stats Tab */}
        <button
          onClick={() => onViewChange('statistics')}
          className={`flex-1 py-1.5 flex flex-col items-center justify-center transition-all cursor-pointer ${
            activeView === 'statistics' ? 'text-[#0075FF]' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className={`p-1 rounded-full ${activeView === 'statistics' ? 'bg-[#0075FF]/20 text-[#00A3FF]' : ''}`}>
            <User className="w-5 h-5 stroke-[2.2]" />
          </div>
          <span className="text-[10px] font-bold mt-0.5">Profile</span>
        </button>
      </div>
    </div>
  );
};
