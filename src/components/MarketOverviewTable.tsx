import React, { useState } from 'react';
import { CryptoPair } from '../types';

export interface MarketOverviewTableProps {
  pairs: CryptoPair[];
  selectedPair?: CryptoPair;
  onSelectPair: (pair: CryptoPair) => void;
  onTradeClick?: (pair: CryptoPair, side: 'buy' | 'sell') => void;
}

export const MarketOverviewTable: React.FC<MarketOverviewTableProps> = ({
  pairs,
  selectedPair,
  onSelectPair,
  onTradeClick
}) => {
  const [activeFilter, setActiveFilter] = useState<'gainers' | 'losers' | 'new'>('gainers');

  const safePairs = pairs || [];
  const filteredPairs = [...safePairs].sort((a, b) => {
    if (activeFilter === 'gainers') return (b.change24h || 0) - (a.change24h || 0);
    if (activeFilter === 'losers') return (a.change24h || 0) - (b.change24h || 0);
    return (b.volume24h || 0) - (a.volume24h || 0);
  });

  return (
    <div className="rounded-2xl bg-[#081221] border border-[#00A3FF]/20 shadow-xl overflow-hidden">
      {/* Table Header with Tabs */}
      <div className="flex flex-wrap items-center justify-between p-4 border-b border-slate-800/80 bg-[#060E1C] gap-3">
        <h3 className="font-extrabold text-white text-sm font-sans tracking-wide">
          Market Overview
        </h3>

        <div className="flex items-center space-x-1.5 p-1 rounded-xl bg-[#0B172B] border border-slate-800 text-xs">
          <button
            onClick={() => setActiveFilter('gainers')}
            className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
              activeFilter === 'gainers'
                ? 'bg-[#00A3FF] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Top Gainers
          </button>
          <button
            onClick={() => setActiveFilter('losers')}
            className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
              activeFilter === 'losers'
                ? 'bg-[#00A3FF] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Top Losers
          </button>
          <button
            onClick={() => setActiveFilter('new')}
            className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
              activeFilter === 'new'
                ? 'bg-[#00A3FF] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            New Listings
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#050B18]/60 text-slate-400 border-b border-slate-800/40 uppercase tracking-wider font-semibold text-[10px]">
            <tr>
              <th className="py-2.5 px-3">#</th>
              <th className="py-2.5 px-3">Coin</th>
              <th className="py-2.5 px-3">Price</th>
              <th className="py-2.5 px-3">24h Change</th>
              <th className="py-2.5 px-3 hidden md:table-cell">Market Cap</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/30 font-mono">
            {filteredPairs.map((p, idx) => {
              const isPositive = p.change24h >= 0;

              return (
                <tr
                  key={p.id}
                  onClick={() => onSelectPair(p)}
                  className="hover:bg-[#0B172B]/60 cursor-pointer transition-colors group"
                >
                  <td className="py-3 px-3 text-slate-500 font-sans">{idx + 1}.</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center space-x-2.5">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shadow-sm font-sans"
                        style={{ backgroundColor: `${p.iconColor || '#00A3FF'}25`, color: p.iconColor || '#00A3FF' }}
                      >
                        {(p.baseAsset || p.symbol || '').slice(0, 1)}
                      </div>
                      <div>
                        <div className="font-bold text-white group-hover:text-[#00A3FF] transition-colors font-sans">
                          {p.baseAsset || p.symbol}
                        </div>
                        <div className="text-[10px] text-slate-400 font-sans">{p.name || p.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 font-bold text-slate-100">
                    ${p.price.toLocaleString(undefined, { minimumFractionDigits: p.price < 1 ? 4 : 2 })}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`font-bold ${
                        isPositive ? 'text-[#00FF88]' : 'text-[#FF4D4D]'
                      }`}
                    >
                      {isPositive ? `+${p.change24h}%` : `${p.change24h}%`}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-400 hidden md:table-cell">
                    {p.marketCap}
                  </td>
                  <td className="py-3 px-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        onClick={() => {
                          onSelectPair(p);
                          onTradeClick && onTradeClick(p, 'buy');
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#00FF88]/15 hover:bg-[#00FF88]/25 text-[#00FF88] font-sans font-bold text-[11px] border border-[#00FF88]/30 transition-colors cursor-pointer"
                      >
                        Buy
                      </button>
                      <button
                        onClick={() => {
                          onSelectPair(p);
                          onTradeClick && onTradeClick(p, 'sell');
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#FF4D4D]/15 hover:bg-[#FF4D4D]/25 text-[#FF4D4D] font-sans font-bold text-[11px] border border-[#FF4D4D]/30 transition-colors cursor-pointer"
                      >
                        Sell
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
