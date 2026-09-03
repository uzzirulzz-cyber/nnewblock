import React from 'react';
import { Gauge, ArrowUpRight } from 'lucide-react';

export const MarketSentimentWidget: React.FC = () => {
  const score = 73; // 73% Bullish

  return (
    <div className="rounded-2xl bg-[#081221] border border-[#00A3FF]/20 shadow-xl p-3.5 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-extrabold text-white text-xs tracking-wider">Market Sentiment</h4>
        <span className="text-[10px] text-[#00FF88] font-bold px-1.5 py-0.5 rounded bg-[#00FF88]/10 border border-[#00FF88]/30">
          Extreme Greed
        </span>
      </div>

      <div className="relative flex flex-col items-center justify-center my-2">
        {/* Semi-circle Gauge SVG */}
        <svg viewBox="0 0 160 90" className="w-40 h-24 overflow-visible">
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF4D4D" />
              <stop offset="50%" stopColor="#FFB800" />
              <stop offset="100%" stopColor="#00FF88" />
            </linearGradient>
          </defs>

          {/* Background Track Arc */}
          <path
            d="M 15 80 A 65 65 0 0 1 145 80"
            fill="none"
            stroke="#0B172B"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Colored Gradient Arc */}
          <path
            d="M 15 80 A 65 65 0 0 1 145 80"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="12"
            strokeDasharray="204"
            strokeDashoffset={204 - (204 * score) / 100}
            strokeLinecap="round"
          />

          {/* Center text */}
          <text
            x="80"
            y="70"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="22"
            fontWeight="bold"
            fontFamily="monospace"
          >
            {score}%
          </text>
          <text
            x="80"
            y="85"
            textAnchor="middle"
            fill="#00FF88"
            fontSize="10"
            fontWeight="bold"
            letterSpacing="1"
          >
            BULLISH
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 border-t border-slate-800/60 pt-2">
        <div>
          <span>24h Inflows: </span>
          <span className="text-white font-mono font-bold">+$1.4B</span>
        </div>
        <div className="text-right">
          <span>Long/Short: </span>
          <span className="text-[#00FF88] font-mono font-bold">2.41</span>
        </div>
      </div>
    </div>
  );
};
