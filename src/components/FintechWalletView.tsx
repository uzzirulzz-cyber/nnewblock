import React, { useState } from 'react';
import { 
  Wallet, 
  ArrowDown, 
  ArrowUp, 
  ArrowLeftRight, 
  Copy, 
  CheckCircle2, 
  QrCode, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { CryptoPair } from '../types';

interface FintechWalletViewProps {
  pairs: CryptoPair[];
  userUsdtBalance: number;
  onOpenDeposit: () => void;
  onOpenWithdraw: () => void;
  onOpenTransfer: () => void;
  onOpenTrade: () => void;
}

export const FintechWalletView: React.FC<FintechWalletViewProps> = ({
  pairs,
  userUsdtBalance,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenTransfer,
  onOpenTrade,
}) => {
  const [showBalance, setShowBalance] = useState(true);
  const [copiedSymbol, setCopiedSymbol] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'spot' | 'futures' | 'earn'>('all');

  const assets = [
    {
      symbol: 'USDT',
      name: 'Tether USD',
      balance: userUsdtBalance,
      usdValue: userUsdtBalance,
      address: '0x71C...84920F',
      change24h: 0.01,
      color: '#00E5FF',
      icon: '₮',
    },
    {
      symbol: 'BTC',
      name: 'Bitcoin',
      balance: 0.248713,
      usdValue: 0.248713 * (pairs.find(p => p.symbol.startsWith('BTC'))?.price || 43629),
      address: 'bc1q9...83dla0',
      change24h: 2.35,
      color: '#FF9900',
      icon: '₿',
    },
    {
      symbol: 'ETH',
      name: 'Ethereum',
      balance: 2.145,
      usdValue: 2.145 * (pairs.find(p => p.symbol.startsWith('ETH'))?.price || 2356),
      address: '0x32A...8921Fa',
      change24h: 1.18,
      color: '#0075FF',
      icon: 'Ξ',
    },
    {
      symbol: 'SOL',
      name: 'Solana',
      balance: 14.5,
      usdValue: 14.5 * (pairs.find(p => p.symbol.startsWith('SOL'))?.price || 104.35),
      address: '7xK9...9402La',
      change24h: 6.25,
      color: '#9D4EDD',
      icon: 'S',
    },
    {
      symbol: 'BNB',
      name: 'BNB Chain',
      balance: 3.8,
      usdValue: 3.8 * (pairs.find(p => p.symbol.startsWith('BNB'))?.price || 312.58),
      address: 'bnb1...839201',
      change24h: 3.48,
      color: '#F3BA2F',
      icon: 'B',
    },
  ];

  const totalValue = assets.reduce((sum, a) => sum + a.usdValue, 0);

  const handleCopy = (sym: string, addr: string) => {
    navigator.clipboard?.writeText(addr);
    setCopiedSymbol(sym);
    setTimeout(() => setCopiedSymbol(null), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Wallet Overview Card in Deep Root theme */}
      <div className="relative p-6 rounded-3xl bg-gradient-to-br from-[#0F173D] via-[#0A0E2B] to-[#060814] border border-[#1E2C60] shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#0075FF]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-slate-300">Total Net Worth</span>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                {showBalance ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="text-3xl sm:text-4xl font-black font-sans text-white tracking-tight">
              {showBalance ? `$${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••••'}
            </div>
            <div className="flex items-center space-x-3 text-xs font-mono">
              <span className="text-slate-400">≈ 0.2981 BTC</span>
              <span className="text-[#00FF88] font-bold flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                +8.42% (30d)
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenDeposit}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#0075FF] to-blue-600 hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-[#0075FF]/30 transition-all cursor-pointer flex items-center space-x-2"
            >
              <ArrowDown className="w-4 h-4 stroke-[2.5]" />
              <span>Deposit</span>
            </button>
            <button
              onClick={onOpenWithdraw}
              className="px-5 py-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#1A244E] text-slate-200 hover:text-white font-bold text-xs transition-colors cursor-pointer flex items-center space-x-2"
            >
              <ArrowUp className="w-4 h-4 stroke-[2.5]" />
              <span>Withdraw</span>
            </button>
            <button
              onClick={onOpenTransfer}
              className="px-5 py-3 rounded-2xl bg-[#0C122C] hover:bg-[#121A40] border border-[#1A244E] text-[#00E5FF] font-bold text-xs transition-colors cursor-pointer flex items-center space-x-2"
            >
              <ArrowLeftRight className="w-4 h-4 stroke-[2.5]" />
              <span>Transfer</span>
            </button>
          </div>
        </div>

        {/* Sub-account vault allocations */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[#18234E]">
          <div className="p-3 rounded-xl bg-[#080C1E] border border-[#141D42]">
            <span className="text-[10px] text-slate-400 block">Spot Trading</span>
            <span className="text-sm font-bold font-mono text-white mt-0.5 block">
              ${(totalValue * 0.65).toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#080C1E] border border-[#141D42]">
            <span className="text-[10px] text-slate-400 block">Futures Derivatives</span>
            <span className="text-sm font-bold font-mono text-white mt-0.5 block">
              ${(totalValue * 0.20).toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#080C1E] border border-[#141D42]">
            <span className="text-[10px] text-slate-400 block">Yield & Staking</span>
            <span className="text-sm font-bold font-mono text-[#00FF88] mt-0.5 block">
              ${(totalValue * 0.10).toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#080C1E] border border-[#141D42]">
            <span className="text-[10px] text-slate-400 block">Funding & P2P</span>
            <span className="text-sm font-bold font-mono text-white mt-0.5 block">
              ${(totalValue * 0.05).toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
        </div>
      </div>

      {/* Asset Balances List */}
      <div className="p-5 rounded-3xl bg-[#0C122C] border border-[#161F42] shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white tracking-wide">Crypto Asset Balances</h3>
          <div className="flex items-center space-x-1.5 bg-[#080C1E] p-1 rounded-xl border border-[#141D42]">
            {(['all', 'spot', 'futures', 'earn'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#0075FF] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#141D42]">
          {assets.map((asset) => {
            const isPositive = asset.change24h >= 0;
            const isCopied = copiedSymbol === asset.symbol;

            return (
              <div
                key={asset.symbol}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#10173A]/40 px-2 rounded-xl transition-colors"
              >
                {/* Asset info */}
                <div className="flex items-center space-x-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black shadow-md"
                    style={{
                      backgroundColor: `${asset.color}22`,
                      color: asset.color,
                      border: `1px solid ${asset.color}44`,
                    }}
                  >
                    {asset.icon}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-white">{asset.name}</span>
                      <span className="text-xs text-slate-400 font-mono uppercase">{asset.symbol}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-[11px] text-slate-400 font-mono mt-0.5">
                      <span>Deposit Address: {asset.address}</span>
                      <button
                        onClick={() => handleCopy(asset.symbol, asset.address)}
                        className="text-slate-400 hover:text-[#0075FF] cursor-pointer"
                        title="Copy Address"
                      >
                        {isCopied ? <CheckCircle2 className="w-3 h-3 text-[#00FF88]" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Balance & Value */}
                <div className="flex items-center justify-between sm:justify-end sm:space-x-6">
                  <div className="text-right">
                    <div className="text-sm font-bold font-mono text-white">
                      {showBalance ? asset.balance.toLocaleString() : '••••••'} <span className="text-xs text-slate-400">{asset.symbol}</span>
                    </div>
                    <div className="text-xs font-mono text-slate-400">
                      ≈ ${showBalance ? asset.usdValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '••••'}
                    </div>
                  </div>

                  {/* 24h Change */}
                  <div className={`text-xs font-mono font-bold hidden sm:block ${isPositive ? 'text-[#00FF88]' : 'text-[#FF4D4D]'}`}>
                    {isPositive ? `+${asset.change24h}%` : `${asset.change24h}%`}
                  </div>

                  {/* Action */}
                  <button
                    onClick={onOpenTrade}
                    className="px-3 py-1.5 rounded-xl bg-[#141D42] hover:bg-[#0075FF] text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Trade
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
