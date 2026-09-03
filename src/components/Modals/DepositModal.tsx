import React, { useState } from 'react';
import {
  X,
  Copy,
  Check,
  QrCode,
  AlertCircle,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export const DepositModal: React.FC = () => {
  const { depositModalOpen, setDepositModalOpen, submitDeposit, currentUser } = usePlatform();
  const [selectedAsset, setSelectedAsset] = useState('USDT');
  const [selectedNetwork, setSelectedNetwork] = useState('TRC20');
  const [copied, setCopied] = useState(false);
  const [amount, setAmount] = useState('1000');
  const [customTxHash, setCustomTxHash] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!depositModalOpen) return null;

  const networks: Record<string, string[]> = {
    USDT: ['TRC20 (Instant - $0 Fee)', 'ERC20 (Ethereum)', 'BEP20 (BNB Chain)', 'SOL (Solana)'],
    BTC: ['Bitcoin Native (SegWit)', 'Lightning Network', 'BEP20 (Binance-Peg)'],
    ETH: ['Ethereum (ERC20)', 'Arbitrum One', 'Optimism', 'Base'],
    SOL: ['Solana Native'],
    BNB: ['BNB Smart Chain (BEP20)', 'BNB Beacon Chain'],
    XRP: ['XRP Ledger (Ripple)']
  };

  const depositAddresses: Record<string, string> = {
    USDT: `TJY82vNmP3xKLqR9W14bM37tUxYpQz2xV7`,
    BTC: `bc1qbx932145medleycustodyvault99281`,
    ETH: `0x71C..9B24A910E34D9081B4310`,
    SOL: `BXSoL938217custodyVaultMedley`,
    BNB: `0x88bC992810aF920b7841`,
    XRP: `rBXrippleVault938210481Tag991`
  };

  const currentAddress = depositAddresses[selectedAsset] || '0xCustodialVault';

  const handleCopy = () => {
    navigator.clipboard.writeText(currentAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      submitDeposit(
        selectedAsset,
        selectedNetwork,
        numAmount,
        customTxHash || undefined
      );
      setIsSubmitting(false);
      setDepositModalOpen(false);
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
            <h3 className="text-lg font-bold text-white tracking-tight">Deposit Digital Assets</h3>
            <p className="text-xs text-slate-400">Institutional multi-sig custodial deposit vault</p>
          </div>
          <button
            onClick={() => setDepositModalOpen(false)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Asset Selector */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            Select Asset to Deposit
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {['USDT', 'BTC', 'ETH', 'SOL', 'BNB', 'XRP'].map((asset) => (
              <button
                key={asset}
                type="button"
                onClick={() => {
                  setSelectedAsset(asset);
                  setSelectedNetwork(networks[asset][0]);
                }}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition-all border ${
                  selectedAsset === asset
                    ? 'bg-[#0075FF]/20 border-[#0075FF] text-[#00E5FF] shadow-md shadow-[#0075FF]/20'
                    : 'bg-[#080D24] border-[#162046] text-slate-400 hover:text-white hover:border-[#1E2E66]'
                }`}
              >
                {asset}
              </button>
            ))}
          </div>
        </div>

        {/* Network Selector */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            Deposit Network
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(networks[selectedAsset] || ['Default Network']).map((net) => (
              <button
                key={net}
                type="button"
                onClick={() => setSelectedNetwork(net)}
                className={`py-2 px-3 rounded-xl text-xs font-medium text-left transition-all border truncate ${
                  selectedNetwork === net
                    ? 'bg-[#0075FF]/20 border-[#0075FF] text-white font-bold'
                    : 'bg-[#080D24] border-[#162046] text-slate-400 hover:text-white'
                }`}
              >
                {net}
              </button>
            ))}
          </div>
        </div>

        {/* Deposit Address Box */}
        <div className="p-4 rounded-2xl bg-[#060919] border border-[#17234E] space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Your Personal {selectedAsset} Deposit Address:</span>
            <span className="text-[#00FF88] flex items-center space-x-1 text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Multi-Sig Protected</span>
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#03050F] border border-[#1E2B5A]">
            <span className="font-mono text-xs text-white break-all">{currentAddress}</span>
            <button
              onClick={handleCopy}
              className="p-2 rounded-lg bg-[#0075FF]/20 hover:bg-[#0075FF]/30 text-[#00E5FF] transition-colors shrink-0"
              title="Copy Address"
            >
              {copied ? <Check className="w-4 h-4 text-[#00FF88]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center space-x-2 text-[11px] text-amber-400 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              Send only <strong>{selectedAsset}</strong> to this address. Sending any other asset will result in permanent loss.
            </span>
          </div>
        </div>

        {/* Instant Blockchain Simulation Form */}
        <form onSubmit={handleDepositSubmit} className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="font-semibold">Simulate Incoming Transaction:</span>
            <span className="text-slate-500 text-[10px]">Test on-chain arrival</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-slate-400 mb-1">Amount</label>
              <input
                type="number"
                step="any"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="1000"
                className="w-full px-3 py-2 rounded-xl bg-[#080C1E] border border-[#18234D] text-xs font-mono text-white focus:outline-none focus:border-[#0075FF]"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1">TxHash (Optional)</label>
              <input
                type="text"
                value={customTxHash}
                onChange={(e) => setCustomTxHash(e.target.value)}
                placeholder="0x9f8b...auto"
                className="w-full px-3 py-2 rounded-xl bg-[#080C1E] border border-[#18234D] text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-[#0075FF]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0075FF] via-[#00A3FF] to-[#00E5FF] hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-[#0075FF]/30 cursor-pointer transition-all flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#FFD700]" />
                <span>Simulate On-Chain Deposit ({amount} {selectedAsset})</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
