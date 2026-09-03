import React, { useState } from 'react';
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowUpDown,
  Zap,
  ShieldCheck,
  Search,
  CheckCircle2,
  Lock,
  ExternalLink,
  ChevronRight,
  Plus
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const CustomerWalletView: React.FC = () => {
  const {
    currentUser,
    pairs,
    portfolioUsdTotal,
    availableUsdtTotal,
    setDepositModalOpen,
    setWithdrawModalOpen,
    setTransferModalOpen,
    setSelectedPair,
    setCustomerView
  } = usePlatform();

  const [searchQuery, setSearchQuery] = useState('');
  const [hideZeroBalances, setHideZeroBalances] = useState(false);

  const assetDetails: Record<
    string,
    { name: string; symbol: string; iconBg: string; network: string; change24h: number }
  > = {
    USDT: { name: 'Tether USD (Omni/TRC/ERC)', symbol: 'USDT', iconBg: '#009393', network: 'Multi-Network (Tron, Eth, BSC, Sol)', change24h: 0.01 },
    BTC: { name: 'Bitcoin (Native SegWit)', symbol: 'BTC', iconBg: '#F7931A', network: 'Bitcoin Native / Lightning', change24h: 2.45 },
    ETH: { name: 'Ethereum Proof-of-Stake', symbol: 'ETH', iconBg: '#627EEA', network: 'Ethereum ERC20 / Arbitrum / Base', change24h: 3.12 },
    SOL: { name: 'Solana High-Performance Layer 1', symbol: 'SOL', iconBg: '#14F195', network: 'Solana Native', change24h: 5.80 },
    BNB: { name: 'BNB Smart Chain', symbol: 'BNB', iconBg: '#F3BA2F', network: 'BNB Smart Chain (BEP20)', change24h: 1.20 },
    XRP: { name: 'XRP Ledger (Ripple)', symbol: 'XRP', iconBg: '#23292F', network: 'XRP Ledger', change24h: -0.45 }
  };

  const assetList = (Object.entries(currentUser.balances) as [string, { available: number; locked: number }][]).map(([symbol, bal]) => {
    const details = assetDetails[symbol] || {
      name: symbol,
      symbol,
      iconBg: '#0075FF',
      network: 'Mainnet',
      change24h: 0
    };

    const price =
      symbol === 'USDT'
        ? 1.0
        : pairs.find((p) => p.baseAsset === symbol)?.price || (symbol === 'BTC' ? 67000 : 3550);

    const totalCoins = bal.available + bal.locked;
    const usdValuation = totalCoins * price;

    return {
      ...details,
      available: bal.available,
      locked: bal.locked,
      total: totalCoins,
      usdValuation,
      price
    };
  });

  const filteredAssets = assetList.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.symbol.toLowerCase().includes(searchQuery.toLowerCase());
    if (hideZeroBalances) return matchesSearch && a.total > 0;
    return matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-[1720px] mx-auto pb-16">
      {/* Wallet Overview Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#070B22] via-[#0E1744] to-[#070B22] border border-[#1A255A] shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Custodial Master Portfolio
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#00FF88]/20 text-[#00FF88] flex items-center space-x-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Multi-Sig Cold Storage Active</span>
            </span>
          </div>

          <div className="text-3xl sm:text-4xl font-black font-mono text-white tracking-tight">
            ${portfolioUsdTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>

          <p className="text-xs text-slate-400">
            Available: <strong className="text-white font-mono">${availableUsdtTotal.toFixed(2)} USDT</strong> • Locked in orders: <strong className="text-slate-300 font-mono">${(portfolioUsdTotal - availableUsdtTotal).toFixed(2)}</strong>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setDepositModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#0075FF] to-[#00C2FF] hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-[#0075FF]/30 transition-all flex items-center space-x-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Deposit</span>
          </button>
          <button
            onClick={() => setWithdrawModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-[#0E1538] hover:bg-[#152052] border border-[#1E2B60] text-white font-bold text-xs transition-colors flex items-center space-x-2 cursor-pointer"
          >
            <ArrowUpRight className="w-4 h-4 text-slate-400" />
            <span>Withdraw</span>
          </button>
          <button
            onClick={() => setTransferModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-[#0E1538] hover:bg-[#152052] border border-[#1E2B60] text-white font-bold text-xs transition-colors flex items-center space-x-2 cursor-pointer"
          >
            <ArrowUpDown className="w-4 h-4 text-slate-400" />
            <span>Transfer</span>
          </button>
        </div>
      </div>

      {/* Asset Filters and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-[#080C22] border border-[#16204E]">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search coin or network..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#040612] border border-[#1A2552] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
          />
        </div>

        <div className="flex items-center space-x-3 text-xs text-slate-400">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={hideZeroBalances}
              onChange={(e) => setHideZeroBalances(e.target.checked)}
              className="rounded border-[#1A2552] text-[#0075FF] bg-[#040612] focus:ring-0"
            />
            <span>Hide 0 Balances</span>
          </label>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400 font-mono">{filteredAssets.length} Assets Listed</span>
        </div>
      </div>

      {/* Assets Table */}
      <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#141C3D] text-slate-400 font-semibold">
                <th className="pb-3.5">Asset</th>
                <th className="pb-3.5">Network Protocol</th>
                <th className="pb-3.5 text-right">Market Price</th>
                <th className="pb-3.5 text-right">Available Balance</th>
                <th className="pb-3.5 text-right">Locked in Orders</th>
                <th className="pb-3.5 text-right">Total Valuation (USD)</th>
                <th className="pb-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101738]">
              {filteredAssets.map((asset) => (
                <tr key={asset.symbol} className="hover:bg-white/[0.02] transition-colors group">
                  {/* Asset name & logo */}
                  <td className="py-4">
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-white shadow-md text-xs shrink-0"
                        style={{ backgroundColor: asset.iconBg }}
                      >
                        {asset.symbol.slice(0, 3)}
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm group-hover:text-[#00E5FF] transition-colors">
                          {asset.symbol}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate max-w-[140px]">
                          {asset.name}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Network */}
                  <td className="py-4 text-slate-400 text-[11px] max-w-[180px] truncate">
                    {asset.network}
                  </td>

                  {/* Price & 24h */}
                  <td className="py-4 text-right">
                    <div className="font-mono text-white font-bold">
                      ${asset.price.toLocaleString(undefined, { minimumFractionDigits: asset.price < 1 ? 4 : 2 })}
                    </div>
                    <div
                      className={`text-[10px] font-mono ${
                        asset.change24h >= 0 ? 'text-[#00FF88]' : 'text-red-400'
                      }`}
                    >
                      {asset.change24h >= 0 ? '+' : ''}
                      {asset.change24h}%
                    </div>
                  </td>

                  {/* Available */}
                  <td className="py-4 text-right font-mono font-bold text-white">
                    {asset.available.toFixed(asset.symbol === 'USDT' ? 2 : 4)} {asset.symbol}
                  </td>

                  {/* Locked */}
                  <td className="py-4 text-right font-mono text-slate-400">
                    {asset.locked > 0 ? (
                      <span className="text-amber-400 font-bold">
                        {asset.locked.toFixed(asset.symbol === 'USDT' ? 2 : 4)}
                      </span>
                    ) : (
                      '0.00'
                    )}
                  </td>

                  {/* Total Valuation */}
                  <td className="py-4 text-right">
                    <div className="font-mono font-black text-white text-sm">
                      ${asset.usdValuation.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {asset.total.toFixed(asset.symbol === 'USDT' ? 2 : 4)} {asset.symbol}
                    </div>
                  </td>

                  {/* Action buttons */}
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        onClick={() => setDepositModalOpen(true)}
                        className="px-2.5 py-1 rounded-lg bg-[#0075FF]/20 hover:bg-[#0075FF]/30 text-[#00E5FF] font-bold text-[11px] transition-colors cursor-pointer"
                      >
                        Deposit
                      </button>
                      <button
                        onClick={() => setWithdrawModalOpen(true)}
                        className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-[11px] transition-colors cursor-pointer"
                      >
                        Withdraw
                      </button>
                      {asset.symbol !== 'USDT' && (
                        <button
                          onClick={() => {
                            const pair = pairs.find((p) => p.baseAsset === asset.symbol);
                            if (pair) setSelectedPair(pair);
                            setCustomerView('trading');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#FFD700]/15 hover:bg-[#FFD700]/25 text-[#FFD700] font-bold text-[11px] transition-colors cursor-pointer"
                        >
                          Trade
                        </button>
                      )}
                    </div>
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
