import React from 'react';
import { CryptoPair } from '../types';

export interface MarketTickerRowProps {
  pairs: CryptoPair[];
  activePair?: CryptoPair;
  selectedPair?: CryptoPair;
  onSelectPair: (pair: CryptoPair) => void;
}

export const MarketTickerRow: React.FC<MarketTickerRowProps> = ({
  pairs,
  activePair,
  selectedPair,
  onSelectPair
}) => {
  const currentPair = activePair || selectedPair || (pairs && pairs[0]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 select-none">
      {(pairs || []).map((p) => {
        const isSelected = currentPair ? currentPair.id === p.id : false;
        const isPositive = p.change24h >= 0;

        // Generate clean mini SVG sparkline
        const spark = p.sparkline && p.sparkline.length ? p.sparkline : [10, 12, 11, 14, 13, 16];
        const minVal = Math.min(...spark);
        const maxVal = Math.max(...spark);
        const range = maxVal - minVal || 1;
        const sparkWidth = 70;
        const sparkHeight = 22;

        const points = spark
          .map((val, idx) => {
            const x = (idx / (spark.length - 1)) * sparkWidth;
            const y = sparkHeight - ((val - minVal) / range) * sparkHeight;
            return `${x},${y}`;
          })
          .join(' ');

        return (
          <div
            key={p.id}
            onClick={() => onSelectPair(p)}
            className={`p-3 rounded-2xl cursor-pointer transition-all duration-200 border ${
              isSelected
                ? 'bg-[#0B172B] border-[#00A3FF] shadow-lg shadow-[#00A3FF]/20 scale-[1.02]'
                : 'bg-[#081221] border-slate-800/80 hover:border-slate-700 hover:bg-[#0A1628]'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center space-x-2">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shadow-sm"
                  style={{ backgroundColor: `${p.iconColor}22`, color: p.iconColor }}
                >
                  {(p.baseAsset || p.symbol || '').slice(0, 1)}
                </div>
                <span className="text-xs font-bold text-white font-sans">{p.symbol}</span>
              </div>
              <span
                className={`text-[11px] font-mono font-bold ${
                  isPositive ? 'text-[#00FF88]' : 'text-[#FF4D4D]'
                }`}
              >
                {isPositive ? `+${p.change24h}%` : `${p.change24h}%`}
              </span>
            </div>

            <div className="flex items-end justify-between">
              <span className="text-sm font-extrabold text-white font-mono">
                ${p.price.toLocaleString(undefined, { minimumFractionDigits: p.price < 1 ? 4 : 2 })}
              </span>

              {/* Mini Sparkline SVG */}
              <svg width={sparkWidth} height={sparkHeight} className="overflow-visible">
                <polyline
                  fill="none"
                  stroke={isPositive ? '#00FF88' : '#FF4D4D'}
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={points}
                />
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
};
