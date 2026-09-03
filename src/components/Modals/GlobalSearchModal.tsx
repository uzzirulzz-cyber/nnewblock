import React, { useState } from 'react';
import { Search, TrendingUp, ArrowRight, Zap, Wallet, BarChart2 } from 'lucide-react';
import { CryptoPair } from '../../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  pairs: CryptoPair[];
  onSelectPair: (pair: CryptoPair) => void;
  onNavigate?: (view: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  pairs,
  onSelectPair,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const safePairs = pairs || [];

  const filteredPairs = safePairs.filter(
    (p) =>
      p.symbol.toLowerCase().includes(query.toLowerCase()) ||
      (p.name && p.name.toLowerCase().includes(query.toLowerCase())) ||
      (p.baseAsset && p.baseAsset.toLowerCase().includes(query.toLowerCase()))
  );

  const quickLinks = [
    { label: 'Wallet Vault', view: 'wallet', desc: 'Manage custodial sub-accounts & balances', icon: Wallet },
    { label: 'Overview Analytics', view: 'overview', desc: 'View 24h performance & interactive chart', icon: BarChart2 },
    { label: 'Futures 125x', view: 'futures', desc: 'Derivatives with up to 125x leverage', icon: Zap },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-20 p-4 select-none animate-fadeIn">
      <div 
        className="bg-[#0A0E24] border border-[#1C254A] rounded-3xl p-5 max-w-xl w-full shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input header */}
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-[#0075FF] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search crypto assets, trading pairs, metrics..."
            className="w-full pl-11 pr-12 py-3 rounded-2xl bg-[#080C1E] border border-[#1A244E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
          />
          <button
            onClick={onClose}
            className="absolute right-3 text-xs font-mono text-slate-400 bg-[#141D42] px-2 py-1 rounded-lg hover:text-white cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto custom-scrollbar space-y-4 pr-1">
          {/* Crypto Pairs */}
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 uppercase tracking-wider mb-2 font-mono">
              <span className="flex items-center space-x-1">
                <TrendingUp className="w-3.5 h-3.5 text-[#00FF88]" />
                <span>Crypto Trading Markets ({filteredPairs.length})</span>
              </span>
            </div>
            <div className="space-y-1.5">
              {filteredPairs.slice(0, 6).map((pair) => (
                <div
                  key={pair.id}
                  onClick={() => {
                    onSelectPair(pair);
                    onClose();
                  }}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#0C122C] hover:bg-[#121A40] border border-[#161F42] hover:border-[#0075FF]/40 cursor-pointer transition-colors group"
                >
                  <div className="flex items-center space-x-2.5">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs"
                      style={{
                        backgroundColor: `${pair.iconColor || '#0075FF'}22`,
                        color: pair.iconColor || '#0075FF',
                        border: `1px solid ${pair.iconColor || '#0075FF'}44`
                      }}
                    >
                      {(pair.baseAsset || pair.symbol || '').slice(0, 1)}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-[#00A3FF]">
                        {pair.name || pair.baseAsset}
                      </div>
                      <div className="text-[10px] text-slate-400 uppercase font-mono">
                        {pair.symbol}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-white">
                      ${pair.price >= 1 ? pair.price.toLocaleString(undefined, { minimumFractionDigits: 2 }) : pair.price.toFixed(4)}
                    </div>
                    <div
                      className={`text-[10px] font-mono font-bold ${
                        pair.change24h >= 0 ? 'text-[#00FF88]' : 'text-[#FF4D4D]'
                      }`}
                    >
                      {pair.change24h >= 0 ? `+${pair.change24h}%` : `${pair.change24h}%`}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Quick Links */}
          {query.length === 0 && (
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-mono">
                Platform Navigation
              </div>
              <div className="grid grid-cols-1 gap-2">
                {quickLinks.map((ql) => {
                  const Icon = ql.icon;
                  return (
                    <button
                      key={ql.view}
                      onClick={() => {
                        if (onNavigate) onNavigate(ql.view);
                        onClose();
                      }}
                      className="w-full text-left p-2.5 rounded-xl bg-[#0C122C] hover:bg-[#121A40] border border-[#161F42] flex items-center justify-between cursor-pointer group transition-colors"
                    >
                      <div className="flex items-center space-x-2.5">
                        <div className="p-2 rounded-lg bg-[#141D42] text-[#0075FF] group-hover:bg-[#0075FF] group-hover:text-white transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white group-hover:text-[#00A3FF]">
                            {ql.label}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {ql.desc}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
