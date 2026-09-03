import React, { useState } from 'react';
import {
  Coins,
  Sparkles,
  Gift,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Percent,
  Lock,
  ChevronRight,
  Info
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const CustomerEarningsView: React.FC = () => {
  const { rewards, claimReward, setCustomerView } = usePlatform();
  const [activeTab, setActiveTab] = useState<'rewards' | 'staking'>('rewards');

  const availableRewards = rewards.filter((r) => r.status === 'available');
  const claimedRewards = rewards.filter((r) => r.status === 'claimed');

  const totalClaimed = claimedRewards.reduce((sum, r) => sum + r.amount, 0);
  const totalAvailable = availableRewards.reduce((sum, r) => sum + r.amount, 0);

  const stakingPools = [
    {
      coin: 'USDT',
      name: 'Tether USD Flex Staking',
      apy: 12.8,
      duration: 'Flexible (Daily Payout)',
      minStake: 100,
      totalStaked: '14.2M USDT',
      bg: '#009393'
    },
    {
      coin: 'SOL',
      name: 'Solana High-Yield Validator',
      apy: 8.4,
      duration: '30 Days Locked',
      minStake: 2.0,
      totalStaked: '48,200 SOL',
      bg: '#14F195'
    },
    {
      coin: 'ETH',
      name: 'Ethereum PoS Consensus Vault',
      apy: 5.6,
      duration: 'Flexible',
      minStake: 0.1,
      totalStaked: '3,840 ETH',
      bg: '#627EEA'
    },
    {
      coin: 'BTC',
      name: 'Bitcoin Institutional Lending Pool',
      apy: 4.2,
      duration: '60 Days Locked',
      minStake: 0.01,
      totalStaked: '412 BTC',
      bg: '#F7931A'
    }
  ];

  return (
    <div className="space-y-6 max-w-[1720px] mx-auto pb-16">
      {/* Earnings Hero Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-[#090E2E] via-[#141C48] to-[#090E2E] border border-[#1C2A62] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-[#FFD700] uppercase tracking-wider flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>BLOCKEXCHANGE Rewards & Yield</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Institutional Earnings Hub
          </h1>
          <p className="text-xs text-slate-300 max-w-xl">
            Accumulate spot trading fee rebates, high-tier referral kickbacks, VIP incentives, and institutional staking yields credited directly into your custodial balance.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#060817] border border-[#182452] flex items-center space-x-6">
          <div>
            <div className="text-[11px] text-slate-400">Available to Claim</div>
            <div className="text-2xl font-black font-mono text-[#00FF88]">
              ${totalAvailable.toFixed(2)} USDT
            </div>
          </div>
          <div className="h-8 w-[1px] bg-[#16204E]" />
          <div>
            <div className="text-[11px] text-slate-400">Total Lifetime Claimed</div>
            <div className="text-2xl font-black font-mono text-white">
              ${totalClaimed.toFixed(2)} USDT
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 p-1.5 rounded-2xl bg-[#080C22] border border-[#16204E] w-fit">
        <button
          onClick={() => setActiveTab('rewards')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
            activeTab === 'rewards'
              ? 'bg-[#0075FF] text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Gift className="w-4 h-4" />
          <span>Active Rewards ({availableRewards.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('staking')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
            activeTab === 'staking'
              ? 'bg-[#0075FF] text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Percent className="w-4 h-4" />
          <span>Earn & Staking Pools</span>
        </button>
      </div>

      {/* TAB 1: ACTIVE REWARDS */}
      {activeTab === 'rewards' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.map((rwd) => {
              const isAvailable = rwd.status === 'available';
              return (
                <div
                  key={rwd.id}
                  className={`p-5 rounded-3xl border transition-all ${
                    isAvailable
                      ? 'bg-[#0A0F2E] border-[#FFD700]/50 shadow-lg shadow-[#FFD700]/5'
                      : 'bg-[#070A1E] border-[#141C3E] opacity-80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`p-2.5 rounded-2xl border ${
                          isAvailable
                            ? 'bg-[#FFD700]/20 text-[#FFD700] border-[#FFD700]/40'
                            : 'bg-white/5 text-slate-400 border-white/10'
                        }`}
                      >
                        <Coins className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-400">
                          {rwd.type.toUpperCase()} INCENTIVE • {rwd.id}
                        </span>
                        <h4 className="text-sm font-bold text-white">{rwd.title}</h4>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        isAvailable
                          ? 'bg-[#00FF88]/20 text-[#00FF88] border border-[#00FF88]/40 animate-pulse'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {rwd.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 mb-4">{rwd.terms}</p>

                  <div className="flex items-center justify-between pt-3 border-t border-[#141C3D]">
                    <div>
                      <div className="text-[10px] text-slate-400">Reward Value</div>
                      <div className="text-lg font-black font-mono text-white">
                        +${rwd.amount.toFixed(2)} {rwd.asset}
                      </div>
                    </div>

                    {isAvailable ? (
                      <button
                        onClick={() => claimReward(rwd.id)}
                        className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#E5A800] hover:brightness-110 text-black font-extrabold text-xs shadow-md shadow-[#FFD700]/20 transition-all cursor-pointer"
                      >
                        Claim to Balance
                      </button>
                    ) : (
                      <div className="flex items-center space-x-1 text-xs text-[#00FF88]">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Claimed on {rwd.date}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: STAKING VAULTS */}
      {activeTab === 'staking' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stakingPools.map((pool) => (
            <div
              key={pool.coin}
              className="p-5 rounded-3xl bg-[#080C22] border border-[#16204E] hover:border-[#0075FF]/40 transition-all space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white text-xs shadow-md"
                    style={{ backgroundColor: pool.bg }}
                  >
                    {pool.coin}
                  </div>
                  <span className="text-sm font-black font-mono text-[#00FF88]">
                    {pool.apy}% APY
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white">{pool.name}</h4>
                <p className="text-xs text-slate-400 mt-1">{pool.duration}</p>

                <div className="mt-4 p-3 rounded-xl bg-[#050714] border border-[#121838] space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Min. Deposit:</span>
                    <span className="font-mono text-white">
                      {pool.minStake} {pool.coin}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Total Staked:</span>
                    <span className="font-mono text-slate-200">{pool.totalStaked}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setCustomerView('wallet')}
                className="w-full py-2.5 rounded-xl bg-[#0075FF]/20 hover:bg-[#0075FF]/30 text-[#00E5FF] font-bold text-xs border border-[#0075FF]/40 transition-colors cursor-pointer"
              >
                Stake from Custodial Wallet
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
