import React, { useState } from 'react';
import { Bot, Sparkles, ChevronRight, Zap, TrendingUp, CheckCircle2 } from 'lucide-react';

export const AIAnalystWidget: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<'BTC' | 'ETH' | 'SOL'>('BTC');

  const insights = {
    BTC: {
      headline: 'Bitcoin shows strong bullish momentum breaking key resistance at $68,500.',
      target: '$72,400',
      stopLoss: '$65,100',
      confidence: '94%',
      pattern: 'Cup and Handle + ETF Net Inflow Acceleration',
      signal: 'STRONG BUY'
    },
    ETH: {
      headline: 'Ethereum consolidation nearing apex, layer-2 burn rate surging.',
      target: '$3,850',
      stopLoss: '$3,420',
      confidence: '88%',
      pattern: 'Ascending Triangle Breakout',
      signal: 'BUY'
    },
    SOL: {
      headline: 'Solana DEX volume overtakes competitors, testing $165 hurdle.',
      target: '$180',
      stopLoss: '$148',
      confidence: '86%',
      pattern: 'Bull Flag Continuation',
      signal: 'ACCUMULATE'
    }
  };

  const activeInsight = insights[selectedAsset];

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#0B172B] via-[#081221] to-[#050B18] border border-[#00A3FF]/30 shadow-xl p-3.5 relative overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#00A3FF] to-blue-700 flex items-center justify-center text-white shadow-md shadow-[#00A3FF]/30">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-extrabold text-white text-xs flex items-center space-x-1">
              <span>AI Market Insight</span>
              <Sparkles className="w-3 h-3 text-[#FFB800]" />
            </h4>
          </div>
        </div>

        {/* Small token switcher */}
        <div className="flex space-x-1 text-[10px] font-mono">
          {(['BTC', 'ETH', 'SOL'] as const).map((coin) => (
            <button
              key={coin}
              onClick={() => setSelectedAsset(coin)}
              className={`px-1.5 py-0.5 rounded cursor-pointer ${
                selectedAsset === coin ? 'bg-[#00A3FF] text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {coin}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed font-normal my-2">
        {activeInsight.headline}
      </p>

      {/* Action link */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-xs text-[#00A3FF] hover:text-[#38BDF8] font-bold flex items-center space-x-1 cursor-pointer group"
      >
        <span>{isExpanded ? 'Collapse Analysis' : 'View Full Analysis'}</span>
        <ChevronRight className={`w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
      </button>

      {/* Expanded AI Technical Analysis Panel */}
      {isExpanded && (
        <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2 text-[11px] font-mono animate-fadeIn">
          <div className="flex justify-between">
            <span className="text-slate-400">Signal:</span>
            <span className="text-[#00FF88] font-bold">{activeInsight.signal}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Target:</span>
            <span className="text-white font-bold">{activeInsight.target}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Support / Stop:</span>
            <span className="text-[#FF4D4D] font-bold">{activeInsight.stopLoss}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">AI Confidence:</span>
            <span className="text-[#FFB800] font-bold">{activeInsight.confidence}</span>
          </div>
          <div className="p-2 rounded-lg bg-[#050B18] border border-slate-800 text-[10px] text-slate-300 font-sans">
            Pattern: {activeInsight.pattern}
          </div>
        </div>
      )}
    </div>
  );
};
