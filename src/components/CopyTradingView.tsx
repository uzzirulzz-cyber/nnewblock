import React, { useState } from 'react';
import { Users, TrendingUp, ShieldCheck, Award, Check, Sparkles, Sliders } from 'lucide-react';
import { CopyTrader } from '../types';
import confetti from 'canvas-confetti';

interface CopyTradingViewProps {
  traders: CopyTrader[];
}

export const CopyTradingView: React.FC<CopyTradingViewProps> = ({ traders }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTrader, setSelectedTrader] = useState<CopyTrader | null>(null);
  const [copyAmount, setCopyAmount] = useState<string>('1000');

  const handleCopy = (trader: CopyTrader) => {
    setSelectedTrader(trader);
  };

  const confirmCopy = () => {
    if (!selectedTrader) return;
    setCopiedId(selectedTrader.id);
    confetti({ particleCount: 35, spread: 60 });
    setSelectedTrader(null);
    setTimeout(() => setCopiedId(null), 3000);
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto select-none">
      {/* Hero Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#08172D] via-[#0A2242] to-[#0D2E59] border border-[#00A3FF]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FFB800]/15 border border-[#FFB800]/30 text-[#FFB800] text-xs font-bold mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Leaderboard Pro Copy Traders</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
            Replicate the World&apos;s Most Profitable Crypto Traders
          </h2>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            Automatically mirror trades in real time. Choose from verified alpha generators,
            set your risk parameters, and maintain full custody over your assets.
          </p>
        </div>

        <div className="flex items-center space-x-4 bg-[#050B18]/70 border border-slate-800 p-4 rounded-2xl">
          <div>
            <div className="text-[10px] text-slate-400">Total Copied Profit</div>
            <div className="text-lg font-black font-mono text-[#00FF88]">+$18,492,100</div>
          </div>
          <div className="h-8 w-px bg-slate-800"></div>
          <div>
            <div className="text-[10px] text-slate-400">Active Copiers</div>
            <div className="text-lg font-black font-mono text-white">42,850</div>
          </div>
        </div>
      </div>

      {/* Traders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {traders.map((t) => {
          const isCopied = copiedId === t.id;

          return (
            <div
              key={t.id}
              className="rounded-2xl bg-[#081221] border border-slate-800 hover:border-[#00A3FF]/50 p-4 shadow-xl flex flex-col justify-between transition-all group"
            >
              <div>
                {/* Header with avatar & handle */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0B1E38] to-[#081221] border border-[#00A3FF]/30 flex items-center justify-center text-xl shadow-md">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="flex items-center space-x-1">
                        <span className="font-bold text-xs text-white">{t.name}</span>
                        {t.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-[#00FF88]" />}
                      </div>
                      <span className="text-[10px] text-slate-400">{t.handle}</span>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    t.riskScore <= 2 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    t.riskScore <= 4 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}>
                    Risk: {t.riskScore}/10
                  </span>
                </div>

                {/* 30D ROI Highlight */}
                <div className="p-3 rounded-xl bg-[#060E1C] border border-slate-800/80 mb-3">
                  <div className="text-[10px] text-slate-400 mb-0.5">30D ROI</div>
                  <div className="text-xl font-black font-mono text-[#00FF88]">
                    +{t.roi30d}%
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>Win Rate: <strong className="text-white font-mono">{t.winRate}%</strong></span>
                    <span>Profit: <strong className="text-[#00FF88] font-mono">{t.totalProfit}</strong></span>
                  </div>
                </div>

                {/* Mini SVG curve */}
                <div className="h-10 w-full mb-3">
                  <svg viewBox="0 0 100 30" className="w-full h-full overflow-visible">
                    <polyline
                      fill="none"
                      stroke="#00FF88"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={t.chartData.map((val, idx) => `${(idx / (t.chartData.length - 1)) * 100},${30 - ((val - 100) / 250) * 26}`).join(' ')}
                    />
                  </svg>
                </div>

                <div className="space-y-1 text-[11px] text-slate-400 mb-4">
                  <div className="flex justify-between">
                    <span>Strategy:</span>
                    <span className="text-slate-200 font-medium truncate max-w-[130px]">{t.specialty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Copiers:</span>
                    <span className="text-white font-mono">{t.copiers} / {t.maxCopiers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>AUM:</span>
                    <span className="text-[#FFB800] font-mono font-bold">{t.aum}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleCopy(t)}
                className={`w-full py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                  isCopied
                    ? 'bg-[#00FF88] text-black'
                    : 'bg-gradient-to-r from-[#00A3FF] to-blue-600 hover:brightness-110 text-white shadow-md shadow-[#00A3FF]/20 active:scale-95'
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Copying Active</span>
                  </>
                ) : (
                  <>
                    <Users className="w-3.5 h-3.5" />
                    <span>Copy Trader</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Copy Modal Dialog */}
      {selectedTrader && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#081221] border border-[#00A3FF]/30 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{selectedTrader.avatar}</div>
                <div>
                  <h3 className="text-sm font-black text-white">Copy {selectedTrader.name}</h3>
                  <p className="text-xs text-slate-400">{selectedTrader.handle} • ROI +{selectedTrader.roi30d}%</p>
                </div>
              </div>
              <button onClick={() => setSelectedTrader(null)} className="text-slate-400 hover:text-white cursor-pointer">✕</button>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Allocated Copy Budget (USDT)</label>
              <input
                type="number"
                value={copyAmount}
                onChange={(e) => setCopyAmount(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0B172B] border border-slate-700 text-white font-mono text-sm focus:outline-none focus:border-[#00A3FF]"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#060E1C] border border-slate-800 text-xs space-y-1 text-slate-300">
              <div className="flex justify-between">
                <span>Profit Share:</span>
                <span className="text-[#FFB800] font-bold font-mono">10% of profit</span>
              </div>
              <div className="flex justify-between">
                <span>Max Drawdown Stop:</span>
                <span className="text-[#FF4D4D] font-bold font-mono">20% auto-exit</span>
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setSelectedTrader(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmCopy}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#00A3FF] to-blue-600 text-white text-xs font-black shadow-lg shadow-[#00A3FF]/30 cursor-pointer hover:brightness-110"
              >
                Confirm Auto-Copy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
