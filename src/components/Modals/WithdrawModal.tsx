import React, { useState } from 'react';
import {
  X,
  ArrowUpRight,
  AlertCircle,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Zap,
  Info
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export const WithdrawModal: React.FC = () => {
  const {
    withdrawModalOpen,
    setWithdrawModalOpen,
    currentUser,
    submitWithdrawal
  } = usePlatform();

  const [selectedAsset, setSelectedAsset] = useState('USDT');
  const [selectedNetwork, setSelectedNetwork] = useState('TRC20 (Tron)');
  const [destinationAddress, setDestinationAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!withdrawModalOpen) return null;

  const currentBal = currentUser.balances[selectedAsset]?.available || 0;

  const feeMap: Record<string, { fee: number; unit: string; networks: string[] }> = {
    USDT: { fee: 1.0, unit: 'USDT', networks: ['TRC20 (Tron) - $1.00 Fee', 'ERC20 (Ethereum) - $12.00 Fee', 'BEP20 (BNB Chain) - $0.80 Fee', 'SOL (Solana) - $0.50 Fee'] },
    BTC: { fee: 0.0004, unit: 'BTC', networks: ['Bitcoin Native (SegWit)', 'Lightning Network'] },
    ETH: { fee: 0.005, unit: 'ETH', networks: ['Ethereum (ERC20)', 'Arbitrum One', 'Optimism'] },
    SOL: { fee: 0.01, unit: 'SOL', networks: ['Solana Native'] },
    BNB: { fee: 0.002, unit: 'BNB', networks: ['BNB Smart Chain (BEP20)'] },
    XRP: { fee: 0.25, unit: 'XRP', networks: ['XRP Ledger (Ripple)'] }
  };

  const currentFee = feeMap[selectedAsset]?.fee || 1.0;
  const numAmount = parseFloat(amount) || 0;
  const netAmount = Math.max(0, numAmount - currentFee);

  const handlePercentage = (pct: number) => {
    const calculated = +((currentBal * pct) / 100).toFixed(6);
    setAmount(calculated.toString());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!destinationAddress || destinationAddress.length < 10) {
      setErrorMsg('Please enter a valid destination blockchain address.');
      return;
    }

    if (numAmount <= currentFee) {
      setErrorMsg(`Withdrawal amount must be greater than the network fee (${currentFee} ${selectedAsset}).`);
      return;
    }

    if (numAmount > currentBal) {
      setErrorMsg(`Insufficient available balance. You have ${currentBal} ${selectedAsset}.`);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const success = submitWithdrawal(
        selectedAsset,
        selectedNetwork,
        destinationAddress,
        numAmount
      );
      setIsSubmitting(false);

      if (success) {
        setWithdrawModalOpen(false);
      } else {
        setErrorMsg('Withdrawal failed. Insufficient available balance.');
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div
        className="relative bg-gradient-to-b from-[#0B102B] to-[#050714] border border-[#1E2B60] rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#141E45] pb-4">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">Withdraw Digital Assets</h3>
            <p className="text-xs text-slate-400">Institutional cold storage withdrawal gateway</p>
          </div>
          <button
            onClick={() => setWithdrawModalOpen(false)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Asset Selector */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-300">Select Asset</label>
              <span className="text-xs text-slate-400">
                Available: <strong className="text-white font-mono">{currentBal} {selectedAsset}</strong>
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {['USDT', 'BTC', 'ETH', 'SOL', 'BNB', 'XRP'].map((asset) => (
                <button
                  key={asset}
                  type="button"
                  onClick={() => {
                    setSelectedAsset(asset);
                    setSelectedNetwork(feeMap[asset].networks[0]);
                    setAmount('');
                  }}
                  className={`py-2 px-2 rounded-xl text-xs font-bold transition-all border ${
                    selectedAsset === asset
                      ? 'bg-[#0075FF]/20 border-[#0075FF] text-[#00E5FF]'
                      : 'bg-[#080D24] border-[#162046] text-slate-400 hover:text-white'
                  }`}
                >
                  {asset}
                </button>
              ))}
            </div>
          </div>

          {/* Network Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Withdrawal Network</label>
            <select
              value={selectedNetwork}
              onChange={(e) => setSelectedNetwork(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs text-white focus:outline-none focus:border-[#0075FF]"
            >
              {feeMap[selectedAsset].networks.map((net) => (
                <option key={net} value={net}>
                  {net}
                </option>
              ))}
            </select>
          </div>

          {/* Destination Address */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Destination Address
            </label>
            <input
              type="text"
              required
              value={destinationAddress}
              onChange={(e) => setDestinationAddress(e.target.value)}
              placeholder={`Paste recipient ${selectedAsset} address`}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
            />
          </div>

          {/* Amount input + Quick percentage pills */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-300">Amount to Withdraw</label>
              <div className="flex items-center space-x-1">
                {[25, 50, 75, 100].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => handlePercentage(pct)}
                    className="px-2 py-0.5 rounded-md bg-[#121A44] hover:bg-[#1A2562] text-[10px] font-bold text-slate-300 hover:text-white transition-colors"
                  >
                    {pct === 100 ? 'MAX' : `${pct}%`}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative">
              <input
                type="number"
                step="any"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-3.5 pr-16 py-2.5 rounded-xl bg-[#080C1E] border border-[#1A244E] text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                {selectedAsset}
              </span>
            </div>
          </div>

          {/* Summary Breakdown */}
          <div className="p-3.5 rounded-2xl bg-[#060919] border border-[#17234E] space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Network Gas Fee:</span>
              <span className="font-mono text-slate-200">
                {currentFee} {selectedAsset}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Compliance & Security Check:</span>
              <span className="text-[#00FF88] flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Tier 2 Passed</span>
              </span>
            </div>
            <div className="h-[1px] bg-[#141C3D] pt-1" />
            <div className="flex items-center justify-between font-bold text-white pt-1">
              <span>Net Amount Received:</span>
              <span className="text-sm font-mono text-[#00E5FF]">
                {netAmount.toFixed(4)} {selectedAsset}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || numAmount <= 0}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] via-[#E5A800] to-[#B47B09] hover:brightness-110 text-black font-extrabold text-xs shadow-lg shadow-[#FFD700]/20 cursor-pointer transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <ArrowUpRight className="w-4 h-4" />
                <span>Submit Withdrawal Request</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
