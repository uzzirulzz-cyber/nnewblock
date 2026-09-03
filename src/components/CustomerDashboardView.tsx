import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowUpDown,
  Plus,
  ShieldCheck,
  Zap,
  Coins,
  Wallet,
  Users,
  Eye,
  EyeOff,
  ChevronRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const CustomerDashboardView: React.FC = () => {
  const {
    currentUser,
    portfolioUsdTotal,
    availableUsdtTotal,
    pairs,
    setSelectedPair,
    setCustomerView,
    setDepositModalOpen,
    setWithdrawModalOpen,
    setTransferModalOpen,
    rewards,
    claimReward,
    deposits,
    withdrawals
  } = usePlatform();

  const [timeframe, setTimeframe] = useState<'24H' | '7D' | '1M' | '3M' | '1Y' | 'ALL'>('1M');
  const [hideBalance, setHideBalance] = useState(false);

  // Available rewards
  const availableRewards = rewards.filter((r) => r.status === 'available');

  // Chart data simulation based on timeframe
  const chartPoints: Record<string, number[]> = {
    '24H': [12100, 12240, 12180, 12350, 12420, 12390, 12510, 12640, 12580, 12790, 12850, 12940],
    '7D': [11400, 11650, 11520, 11890, 12100, 12450, 12940],
    '1M': [9800, 10200, 10100, 10600, 10950, 11200, 11800, 12150, 12600, 12940],
    '3M': [8200, 8900, 9400, 9100, 10100, 10800, 11500, 12400, 12940],
    '1Y': [4500, 5200, 6800, 7500, 8900, 10200, 11600, 12940],
    'ALL': [2500, 4100, 6000, 7800, 9500, 11000, 12940]
  };

  const points = chartPoints[timeframe] || chartPoints['1M'];
  const minVal = Math.min(...points);
  const maxVal = Math.max(...points);
  const range = maxVal - minVal || 1;

  // SVG coordinates for mini sparkline chart
  const svgPath = points
    .map((val, idx) => {
      const x = (idx / (points.length - 1)) * 100;
      const y = 100 - ((val - minVal) / range) * 80 - 10;
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  // Calculate locked total
  const lockedTotal = (Object.entries(currentUser.balances) as [string, { available: number; locked: number }][]).reduce((acc, [asset, bal]) => {
    const rate = asset === 'USDT' ? 1 : asset === 'BTC' ? 67000 : asset === 'ETH' ? 3550 : 1;
    return acc + bal.locked * rate;
  }, 0);

  return (
    <div className="space-y-6 max-w-[1720px] mx-auto pb-16">
      {/* Top Greeting & VIP Tier Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-[#080D26] via-[#0E1742] to-[#080D26] border border-[#1A2556] shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.fullName}
              className="w-14 h-14 rounded-2xl object-cover border-2 border-[#0075FF]"
            />
            <div className="absolute -bottom-1 -right-1 p-1 bg-[#00FF88] rounded-full text-black">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Welcome back, {currentUser.fullName}
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40">
                VIP Tier 4
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 flex items-center space-x-2">
              <span className="font-mono">{currentUser.id}</span>
              <span>•</span>
              <span className="text-[#00FF88] flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00FF88] animate-ping" />
                <span>Institutional Custody Active</span>
              </span>
            </p>
          </div>
        </div>

        {/* Quick Deposit & Actions Deck */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setDepositModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0075FF] to-[#00C2FF] hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-[#0075FF]/30 transition-all flex items-center space-x-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Deposit Assets</span>
          </button>
          <button
            onClick={() => setWithdrawModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#0E1538] hover:bg-[#152050] border border-[#1E2B60] text-slate-200 hover:text-white font-semibold text-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <ArrowUpRight className="w-4 h-4 text-slate-400" />
            <span>Withdraw</span>
          </button>
          <button
            onClick={() => setTransferModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#0E1538] hover:bg-[#152050] border border-[#1E2B60] text-slate-200 hover:text-white font-semibold text-xs transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <ArrowUpDown className="w-4 h-4 text-slate-400" />
            <span>Transfer</span>
          </button>
        </div>
      </div>

      {/* Available Rewards Banner (if any available) */}
      {availableRewards.length > 0 && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FFD700]/15 via-[#7928CA]/20 to-[#0075FF]/15 border border-[#FFD700]/40 flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in duration-300">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/30 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white flex items-center space-x-2">
                <span>You have {availableRewards.length} Unclaimed Rewards Waiting!</span>
                <span className="text-[#FFD700] font-mono">
                  +${availableRewards.reduce((s, r) => s + r.amount, 0).toFixed(2)} USDT
                </span>
              </h4>
              <p className="text-[11px] text-slate-300">
                {availableRewards[0].title} — Claim instantly to your available balance.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => claimReward(availableRewards[0].id)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#E5A800] hover:brightness-110 text-black font-extrabold text-xs shadow-md shadow-[#FFD700]/20 transition-all cursor-pointer"
            >
              Claim ${availableRewards[0].amount.toFixed(2)}
            </button>
            <button
              onClick={() => setCustomerView('earnings')}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-white transition-colors"
            >
              View All
            </button>
          </div>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Total Portfolio */}
        <div className="p-5 rounded-3xl bg-[#080C22] border border-[#182350] space-y-3 relative overflow-hidden group hover:border-[#0075FF]/40 transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold">Total Portfolio Valuation</span>
            <button
              onClick={() => setHideBalance(!hideBalance)}
              className="text-slate-400 hover:text-white"
            >
              {hideBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="text-2xl sm:text-3xl font-black font-mono text-white tracking-tight">
            {hideBalance ? '••••••••••' : `$${portfolioUsdTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-[#00FF88] flex items-center space-x-1 font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+8.42% (+$1,004.10)</span>
            </span>
            <span className="text-slate-500 text-[11px]">30D Growth</span>
          </div>
        </div>

        {/* Metric 2: Available Spot USDT */}
        <div className="p-5 rounded-3xl bg-[#080C22] border border-[#182350] space-y-3 relative overflow-hidden group hover:border-[#0075FF]/40 transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold">Available Spot Cash</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#00FF88]/20 text-[#00FF88]">
              Ready to Trade
            </span>
          </div>

          <div className="text-2xl sm:text-3xl font-black font-mono text-white tracking-tight">
            {hideBalance ? '••••••••••' : `$${availableUsdtTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-slate-400">USDT Stablecoin</span>
            <button
              onClick={() => setCustomerView('trading')}
              className="text-xs text-[#00A3FF] hover:underline flex items-center space-x-0.5"
            >
              <span>Trade Spot</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Metric 3: Locked in Orders / Withdrawals */}
        <div className="p-5 rounded-3xl bg-[#080C22] border border-[#182350] space-y-3 relative overflow-hidden group hover:border-[#0075FF]/40 transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold">In Open Orders & Margin</span>
            <span className="text-amber-400 text-[11px] font-mono">2 Active Orders</span>
          </div>

          <div className="text-2xl sm:text-3xl font-black font-mono text-slate-200 tracking-tight">
            {hideBalance ? '••••••••••' : `$${lockedTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-slate-400">Locked Liquidity</span>
            <button
              onClick={() => setCustomerView('trading')}
              className="text-xs text-[#00A3FF] hover:underline"
            >
              Manage Orders
            </button>
          </div>
        </div>

        {/* Metric 4: Referral Commission Rate & Yield */}
        <div className="p-5 rounded-3xl bg-[#080C22] border border-[#182350] space-y-3 relative overflow-hidden group hover:border-[#0075FF]/40 transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold">Referral & Rebates Earned</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFD700]/20 text-[#FFD700]">
              25% Tier
            </span>
          </div>

          <div className="text-2xl sm:text-3xl font-black font-mono text-[#FFD700] tracking-tight">
            +$894.40
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-slate-400">18 Invited Traders</span>
            <button
              onClick={() => setCustomerView('referrals')}
              className="text-xs text-[#FFD700] hover:underline flex items-center space-x-0.5"
            >
              <span>Referral Hub</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Chart + Asset Allocation Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Portfolio Performance Chart (2 cols) */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">Portfolio Performance</h3>
              <p className="text-xs text-slate-400">Real-time cumulative equity tracking</p>
            </div>

            {/* Timeframe Buttons */}
            <div className="flex items-center space-x-1 p-1 rounded-xl bg-[#050714] border border-[#141C3D]">
              {(['24H', '7D', '1M', '3M', '1Y', 'ALL'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    timeframe === tf
                      ? 'bg-[#0075FF] text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* SVG Sparkline / Interactive Line */}
          <div className="h-64 w-full relative">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0075FF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#0075FF" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Fill area */}
              <path
                d={`${svgPath} L 100 100 L 0 100 Z`}
                fill="url(#chartGradient)"
              />
              {/* Line */}
              <path
                d={svgPath}
                fill="none"
                stroke="#00E5FF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="absolute top-2 left-2 text-xs font-mono text-slate-400">
              High: ${maxVal.toLocaleString()}
            </div>
            <div className="absolute bottom-2 left-2 text-xs font-mono text-slate-500">
              Low: ${minVal.toLocaleString()}
            </div>
          </div>

          {/* Key Stats Bar */}
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#141C3D] text-center">
            <div>
              <div className="text-[10px] text-slate-400">Total Deposits</div>
              <div className="text-xs font-mono font-bold text-white mt-0.5">$51,500.00</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Total Withdrawals</div>
              <div className="text-xs font-mono font-bold text-white mt-0.5">$25,350.00</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Realized Trading PnL</div>
              <div className="text-xs font-mono font-bold text-[#00FF88] mt-0.5">+$4,290.15</div>
            </div>
          </div>
        </div>

        {/* Right: Custodial Asset Allocation */}
        <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-bold text-white">Asset Allocation</h3>
              <button
                onClick={() => setCustomerView('wallet')}
                className="text-xs text-[#00A3FF] hover:underline"
              >
                View Wallet
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-4">Multi-token cold & warm balance breakdown</p>

            {/* Asset items */}
            <div className="space-y-3">
              {(Object.entries(currentUser.balances) as [string, { available: number; locked: number }][]).map(([asset, bal]) => {
                const isUsdt = asset === 'USDT';
                const price = isUsdt
                  ? 1
                  : pairs.find((p) => p.baseAsset === asset)?.price || (asset === 'BTC' ? 67000 : 3550);
                const totalAssetVal = (bal.available + bal.locked) * price;
                const pct = portfolioUsdTotal > 0 ? (totalAssetVal / portfolioUsdTotal) * 100 : 0;

                return (
                  <div key={asset} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white">{asset}</span>
                        <span className="text-slate-400 font-mono text-[11px]">
                          {(bal.available + bal.locked).toFixed(asset === 'USDT' ? 2 : 4)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 font-mono">
                        <span className="text-slate-300">${totalAssetVal.toFixed(2)}</span>
                        <span className="text-[11px] text-[#00E5FF]">{pct.toFixed(1)}%</span>
                      </div>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#121A3D] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0075FF] to-[#00E5FF]"
                        style={{ width: `${Math.min(100, Math.max(2, pct))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => setCustomerView('wallet')}
            className="w-full py-2.5 rounded-xl bg-[#0E1538] hover:bg-[#141E4E] border border-[#1A2556] text-xs font-bold text-white transition-colors cursor-pointer"
          >
            Manage Custodial Wallets
          </button>
        </div>
      </div>

      {/* Markets Ticker & Quick Trading Shortcuts */}
      <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Live Institutional Markets</h3>
            <p className="text-xs text-slate-400">High-speed matching engine with 0.05% maker fee</p>
          </div>
          <button
            onClick={() => setCustomerView('trading')}
            className="text-xs font-bold text-[#00A3FF] hover:underline flex items-center space-x-1"
          >
            <span>Launch Trading Terminal</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {pairs.slice(0, 6).map((pair) => (
            <div
              key={pair.id}
              onClick={() => {
                setSelectedPair(pair);
                setCustomerView('trading');
              }}
              className="p-3.5 rounded-2xl bg-[#06091B] border border-[#151F48] hover:border-[#0075FF] transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                  {pair.symbol}
                </span>
                <span
                  className={`text-[11px] font-mono font-bold flex items-center ${
                    pair.change24h >= 0 ? 'text-[#00FF88]' : 'text-red-400'
                  }`}
                >
                  {pair.change24h >= 0 ? '+' : ''}
                  {pair.change24h}%
                </span>
              </div>
              <div className="text-sm font-mono font-bold text-white">
                ${pair.price.toLocaleString(undefined, { minimumFractionDigits: pair.price < 1 ? 4 : 2 })}
              </div>
              <div className="text-[10px] text-slate-500 mt-1 truncate">
                Vol: {pair.volumeQuote}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Recent Financial Activity</h3>
            <p className="text-xs text-slate-400">Latest deposits and withdrawal transactions</p>
          </div>
          <button
            onClick={() => setCustomerView('transactions')}
            className="text-xs font-bold text-[#00A3FF] hover:underline"
          >
            View All Transactions
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#141C3D] text-slate-400 font-semibold">
                <th className="pb-3">Type</th>
                <th className="pb-3">Asset</th>
                <th className="pb-3">Network</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Timestamp</th>
                <th className="pb-3 text-right">Explorer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101738]">
              {deposits.slice(0, 3).map((dep) => (
                <tr key={dep.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3">
                    <span className="flex items-center space-x-1.5 text-[#00FF88] font-bold">
                      <ArrowDownLeft className="w-3.5 h-3.5" />
                      <span>Deposit</span>
                    </span>
                  </td>
                  <td className="py-3 font-bold text-white">{dep.asset}</td>
                  <td className="py-3 text-slate-400">{dep.network}</td>
                  <td className="py-3 font-mono text-white font-semibold">
                    +{dep.amount} {dep.asset}
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        dep.status === 'confirmed'
                          ? 'bg-[#00FF88]/20 text-[#00FF88]'
                          : dep.status === 'flagged'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-amber-500/20 text-amber-400'
                      }`}
                    >
                      {dep.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 text-slate-500">{new Date(dep.timestamp).toLocaleDateString()}</td>
                  <td className="py-3 text-right">
                    <span className="font-mono text-slate-400 text-[11px] hover:text-[#00A3FF] cursor-pointer">
                      {dep.txHash.slice(0, 8)}...
                    </span>
                  </td>
                </tr>
              ))}

              {withdrawals.slice(0, 2).map((wth) => (
                <tr key={wth.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3">
                    <span className="flex items-center space-x-1.5 text-red-400 font-bold">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      <span>Withdrawal</span>
                    </span>
                  </td>
                  <td className="py-3 font-bold text-white">{wth.asset}</td>
                  <td className="py-3 text-slate-400">{wth.network}</td>
                  <td className="py-3 font-mono text-white font-semibold">
                    -{wth.amount} {wth.asset}
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        wth.status === 'approved' || wth.status === 'completed'
                          ? 'bg-[#00FF88]/20 text-[#00FF88]'
                          : wth.status === 'rejected'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-amber-500/20 text-amber-400'
                      }`}
                    >
                      {wth.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 text-slate-500">{new Date(wth.timestamp).toLocaleDateString()}</td>
                  <td className="py-3 text-right">
                    <span className="font-mono text-slate-400 text-[11px]">
                      {wth.destinationAddress.slice(0, 8)}...
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
