import React from 'react';
import { Gift, ShieldCheck, Headphones, Globe, ArrowRight } from 'lucide-react';

interface FeatureHighlightRowProps {
  onOpenStaking: () => void;
  onOpenSecurity: () => void;
  onOpenSupport: () => void;
  onOpenMarkets: () => void;
}

export const FeatureHighlightRow: React.FC<FeatureHighlightRowProps> = ({
  onOpenStaking,
  onOpenSecurity,
  onOpenSupport,
  onOpenMarkets
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Earnings & Rewards */}
      <div className="p-4 rounded-2xl bg-[#081221] border border-slate-800/80 hover:border-[#00A3FF]/40 transition-all group flex flex-col justify-between">
        <div className="flex items-start space-x-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[#00A3FF] flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white mb-1">Earnings & Rewards</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Stake, trade and earn rewards with our exclusive VIP programs.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenStaking}
          className="text-xs text-[#00A3FF] font-bold flex items-center space-x-1 group-hover:translate-x-1 transition-transform cursor-pointer"
        >
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Advanced Security */}
      <div className="p-4 rounded-2xl bg-[#081221] border border-slate-800/80 hover:border-[#00A3FF]/40 transition-all group flex flex-col justify-between">
        <div className="flex items-start space-x-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[#00FF88] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white mb-1">Advanced Security</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Your assets are secured with MPC cold storage & $250M SAFU insurance.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenSecurity}
          className="text-xs text-[#00FF88] font-bold flex items-center space-x-1 group-hover:translate-x-1 transition-transform cursor-pointer"
        >
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 24/7 Support */}
      <div className="p-4 rounded-2xl bg-[#081221] border border-slate-800/80 hover:border-[#00A3FF]/40 transition-all group flex flex-col justify-between">
        <div className="flex items-start space-x-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white mb-1">24/7 Support</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Get instant multilingual VIP support anytime from certified brokers.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenSupport}
          className="text-xs text-purple-400 font-bold flex items-center space-x-1 group-hover:translate-x-1 transition-transform cursor-pointer"
        >
          <span>Contact Support</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Global Markets */}
      <div className="relative p-4 rounded-2xl bg-gradient-to-br from-[#081221] to-[#0B1E38] border border-[#00A3FF]/30 overflow-hidden flex flex-col justify-between group">
        <div className="absolute -right-8 -bottom-8 w-32 h-32 opacity-25 pointer-events-none">
          <Globe className="w-full h-full text-[#00A3FF]" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-white mb-1">Global Markets</h4>
          <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
            Trade on the world&apos;s leading exchanges & liquidity venues seamlessly.
          </p>
        </div>
        <button
          onClick={onOpenMarkets}
          className="text-xs text-[#FFB800] font-bold flex items-center space-x-1 group-hover:translate-x-1 transition-transform cursor-pointer z-10"
        >
          <span>Explore Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
