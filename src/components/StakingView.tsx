import React, { useState } from 'react';
import { Percent, Coins, ArrowUpRight, Check, Sparkles, Lock, Unlock } from 'lucide-react';
import { StakingPool } from '../types';
import confetti from 'canvas-confetti';

interface StakingViewProps {
  pools: StakingPool[];
  userBalance: number;
}

export const StakingView: React.FC<StakingViewProps> = ({ pools, userBalance }) => {
  const [selectedPool, setSelectedPool] = useState<StakingPool | null>(null);
  const [stakeAmount, setStakeAmount] = useState<string>('10');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleStake = (pool: StakingPool) => {
    setSelectedPool(pool);
  };

  const confirmStaking = () => {
    if (!selectedPool) return;
    confetti({ particleCount: 40, spread: 60 });
    setSuccessMsg(`Successfully staked ${stakeAmount} ${selectedPool.coin} at ${selectedPool.apy}% APY!`);
    setSelectedPool(null);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto select-none">
      {/* Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0B1E38] via-[#0A274E] to-[#103E75] border border-[#00A3FF]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#00FF88]/15 border border-[#00FF88]/30 text-[#00FF88] text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BlockExchange Yield Engine 2.0</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
            Earn Up to 12.80% Annual Yield on Crypto & Stables
          </h2>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            Institutional yield aggregation with automated daily compounding, zero management fees,
            and insured multi-validator staking infrastructure.
          </p>
        </div>

        <div className="bg-[#050B18]/80 border border-slate-800 p-4 rounded-2xl text-right">
          <div className="text-[10px] text-slate-400">Total Value Locked</div>
          <div className="text-2xl font-black font-mono text-[#FFB800]">$284,590,200</div>
          <div className="text-[10px] text-[#00FF88] font-bold mt-1">Audit Score: 99/100 (CertiK)</div>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-[#00FF88]/15 border border-[#00FF88]/40 text-[#00FF88] font-bold text-xs">
          {successMsg}
        </div>
      )}

      {/* Pools Table & Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {pools.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl bg-[#081221] border border-slate-800 hover:border-[#00A3FF]/40 p-5 shadow-xl flex flex-col justify-between transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm shadow-md"
                    style={{ backgroundColor: `${p.iconColor}25`, color: p.iconColor }}
                  >
                    {p.coin.slice(0, 3)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">{p.coin}</h3>
                    <p className="text-[10px] text-slate-400">{p.name}</p>
                  </div>
                </div>

                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1 ${
                  p.type === 'flexible'
                    ? 'bg-blue-500/15 text-[#00A3FF] border border-blue-500/30'
                    : 'bg-amber-500/15 text-[#FFB800] border border-amber-500/30'
                }`}>
                  {p.type === 'flexible' ? <Unlock className="w-3 h-3 mr-1" /> : <Lock className="w-3 h-3 mr-1" />}
                  <span className="capitalize">{p.durationDays === 0 ? 'Flexible' : `${p.durationDays} Days`}</span>
                </span>
              </div>

              {/* APY Highlight */}
              <div className="p-4 rounded-xl bg-[#060E1C] border border-slate-800/80 mb-4 text-center">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Est. APY</span>
                <div className="text-3xl font-black font-mono text-[#00FF88]">
                  {p.apy}%
                </div>
                <span className="text-[10px] text-slate-400">Daily Automated Payouts</span>
              </div>

              <div className="space-y-2 text-xs text-slate-400 mb-6 font-mono">
                <div className="flex justify-between">
                  <span>Minimum Stake:</span>
                  <span className="text-white font-bold">{p.minStake} {p.coin}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Staked:</span>
                  <span className="text-slate-200">{p.totalStaked}</span>
                </div>
                <div className="flex justify-between">
                  <span>Redemption:</span>
                  <span className="text-slate-200">{p.type === 'flexible' ? 'Instant' : 'T+1 End of term'}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleStake(p)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#00A3FF] to-blue-600 hover:brightness-110 text-white font-black text-xs shadow-md shadow-[#00A3FF]/20 cursor-pointer active:scale-95 transition-all"
            >
              Stake {p.coin} Now
            </button>
          </div>
        ))}
      </div>

      {/* Stake Modal */}
      {selectedPool && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#081221] border border-[#00A3FF]/30 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-black text-white">Stake {selectedPool.coin}</h3>
              <button onClick={() => setSelectedPool(null)} className="text-slate-400 hover:text-white cursor-pointer">✕</button>
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Amount to Stake:</span>
                <span>Min: {selectedPool.minStake} {selectedPool.coin}</span>
              </div>
              <input
                type="number"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0B172B] border border-slate-700 text-white font-mono text-sm focus:outline-none focus:border-[#00A3FF]"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#060E1C] border border-slate-800 text-xs space-y-1 text-slate-300 font-mono">
              <div className="flex justify-between">
                <span>Annual APY:</span>
                <span className="text-[#00FF88] font-bold">{selectedPool.apy}%</span>
              </div>
              <div className="flex justify-between">
                <span>Est. Yearly Return:</span>
                <span className="text-[#FFB800] font-bold">
                  {((parseFloat(stakeAmount) || 0) * (selectedPool.apy / 100)).toFixed(4)} {selectedPool.coin}
                </span>
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setSelectedPool(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmStaking}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#00FF88] to-emerald-600 text-black text-xs font-black shadow-lg shadow-[#00FF88]/20 cursor-pointer hover:brightness-110"
              >
                Confirm Staking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
