import React, { useState } from 'react';
import {
  X,
  ArrowUpDown,
  CheckCircle2,
  Zap,
  ShieldCheck
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export const TransferModal: React.FC = () => {
  const {
    transferModalOpen,
    setTransferModalOpen,
    currentUser,
    pushNotification
  } = usePlatform();

  const [fromAccount, setFromAccount] = useState('Spot Trading Wallet');
  const [toAccount, setToAccount] = useState('Futures Cross-Margin Account');
  const [selectedAsset, setSelectedAsset] = useState('USDT');
  const [amount, setAmount] = useState('500');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!transferModalOpen) return null;

  const accounts = [
    'Spot Trading Wallet',
    'Futures Cross-Margin Account',
    'Funding & Fiat Gateway',
    'High-Yield Staking Vault'
  ];

  const handleSwap = () => {
    const temp = fromAccount;
    setFromAccount(toAccount);
    setToAccount(temp);
  };

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    pushNotification(
      'Internal Transfer Completed',
      `Transferred ${amount} ${selectedAsset} from ${fromAccount} to ${toAccount} with 0 fees.`,
      'trade'
    );
    setTimeout(() => {
      setIsSuccess(false);
      setTransferModalOpen(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div
        className="relative bg-gradient-to-b from-[#0B102B] to-[#050714] border border-[#1E2B60] rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#141E45] pb-4">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">Internal Sub-Account Transfer</h3>
            <p className="text-xs text-slate-400">Instant cross-vault reallocation • 0.00% fee</p>
          </div>
          <button
            onClick={() => setTransferModalOpen(false)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-[#00FF88]/20 border border-[#00FF88] flex items-center justify-center text-[#00FF88] animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-base font-bold text-white">Transfer Successful!</h4>
            <p className="text-xs text-slate-400">
              {amount} {selectedAsset} has been credited to {toAccount}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleTransfer} className="space-y-4">
            {/* Account Selector */}
            <div className="space-y-2">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">From</label>
                <select
                  value={fromAccount}
                  onChange={(e) => setFromAccount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs text-white focus:outline-none focus:border-[#0075FF]"
                >
                  {accounts.map((acc) => (
                    <option key={acc} value={acc}>
                      {acc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-center -my-1">
                <button
                  type="button"
                  onClick={handleSwap}
                  className="p-2 rounded-full bg-[#121B47] hover:bg-[#1A2768] text-[#00E5FF] border border-[#1F2F6C] transition-colors"
                >
                  <ArrowUpDown className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">To</label>
                <select
                  value={toAccount}
                  onChange={(e) => setToAccount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs text-white focus:outline-none focus:border-[#0075FF]"
                >
                  {accounts
                    .filter((acc) => acc !== fromAccount)
                    .map((acc) => (
                      <option key={acc} value={acc}>
                        {acc}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Asset */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Asset</label>
              <div className="grid grid-cols-3 gap-2">
                {['USDT', 'BTC', 'ETH'].map((coin) => (
                  <button
                    key={coin}
                    type="button"
                    onClick={() => setSelectedAsset(coin)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedAsset === coin
                        ? 'bg-[#0075FF]/20 border-[#0075FF] text-[#00E5FF]'
                        : 'bg-[#080C1E] border-[#162046] text-slate-400'
                    }`}
                  >
                    {coin}
                  </button>
                ))}
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Transfer Amount</label>
              <input
                type="number"
                step="any"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C1E] border border-[#1A244E] text-sm font-mono text-white focus:outline-none focus:border-[#0075FF]"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#060919] border border-[#17234E] flex items-center justify-between text-xs">
              <span className="text-slate-400">Transfer Fee:</span>
              <span className="text-[#00FF88] font-bold">0.00 USDT (Free)</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0075FF] to-[#00A3FF] hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-[#0075FF]/20 cursor-pointer transition-all flex items-center justify-center space-x-2"
            >
              <Zap className="w-4 h-4 text-[#FFD700]" />
              <span>Confirm Instant Transfer</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
