import React, { useState, useEffect } from 'react';
import { CryptoPair, OpenOrder } from '../types';
import confetti from 'canvas-confetti';

interface TradingTerminalWidgetProps {
  pair: CryptoPair;
  userUsdtBalance: number;
  userCryptoBalance: number;
  onOrderPlaced: (order: OpenOrder) => void;
  openDepositModal: () => void;
}

export const TradingTerminalWidget: React.FC<TradingTerminalWidgetProps> = ({
  pair,
  userUsdtBalance,
  userCryptoBalance,
  onOrderPlaced,
  openDepositModal
}) => {
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState<'limit' | 'market' | 'stop-limit'>('limit');
  const [priceInput, setPriceInput] = useState<string>(pair.price.toString());
  const [amountInput, setAmountInput] = useState<string>('');
  const [percentage, setPercentage] = useState<number>(0);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Update price when pair changes or user switches
  useEffect(() => {
    setPriceInput(pair.price.toString());
  }, [pair.price]);

  // Sync slider percentage with amount
  const handlePercentageClick = (pct: number) => {
    setPercentage(pct);
    const parsedPrice = parseFloat(priceInput) || pair.price;
    if (side === 'buy') {
      const budget = (userUsdtBalance * (pct / 100));
      const calculatedAmount = (budget / parsedPrice).toFixed(4);
      setAmountInput(calculatedAmount);
    } else {
      const calculatedAmount = (userCryptoBalance * (pct / 100)).toFixed(4);
      setAmountInput(calculatedAmount);
    }
  };

  const parsedAmount = parseFloat(amountInput) || 0;
  const parsedPrice = orderType === 'market' ? pair.price : (parseFloat(priceInput) || pair.price);
  const calculatedTotal = (parsedAmount * parsedPrice).toFixed(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedAmount <= 0) {
      setMessage({ text: 'Please enter a valid amount', type: 'error' });
      return;
    }

    const totalCost = parsedAmount * parsedPrice;

    if (side === 'buy' && totalCost > userUsdtBalance) {
      setMessage({ text: 'Insufficient USDT balance. Please deposit.', type: 'error' });
      return;
    }

    if (side === 'sell' && parsedAmount > userCryptoBalance) {
      setMessage({ text: `Insufficient ${pair.baseAsset} balance.`, type: 'error' });
      return;
    }

    const newOrder: OpenOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      pair: pair.symbol,
      type: orderType,
      side,
      price: parsedPrice,
      amount: parsedAmount,
      filled: orderType === 'market' ? parsedAmount : 0,
      total: totalCost,
      time: new Date().toLocaleTimeString(),
      status: orderType === 'market' ? 'filled' : 'open'
    };

    onOrderPlaced(newOrder);

    // Confetti effect for successful trading
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 }
    });

    setMessage({
      text: `${orderType === 'market' ? 'Filled' : 'Submitted'} ${side.toUpperCase()} ${parsedAmount} ${pair.baseAsset}!`,
      type: 'success'
    });

    setAmountInput('');
    setPercentage(0);

    setTimeout(() => setMessage(null), 4000);
  };

  return (
    <div className="rounded-2xl bg-[#081221] border border-[#00A3FF]/20 shadow-xl p-4 flex flex-col justify-between">
      <div>
        {/* Buy / Sell Tab Switches */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <button
            type="button"
            onClick={() => setSide('buy')}
            className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              side === 'buy'
                ? 'bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-black shadow-lg shadow-[#00FF88]/20'
                : 'bg-[#0B172B] text-slate-400 hover:text-white'
            }`}
          >
            Buy {pair.baseAsset}
          </button>
          <button
            type="button"
            onClick={() => setSide('sell')}
            className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              side === 'sell'
                ? 'bg-gradient-to-r from-[#FF4D4D] to-[#E63939] text-white shadow-lg shadow-[#FF4D4D]/25'
                : 'bg-[#0B172B] text-slate-400 hover:text-white'
            }`}
          >
            Sell {pair.baseAsset}
          </button>
        </div>

        {/* Order Type Tabs */}
        <div className="flex items-center space-x-1 p-1 rounded-xl bg-[#060E1C] border border-slate-800 mb-4 text-xs font-semibold">
          {(['limit', 'market', 'stop-limit'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setOrderType(type)}
              className={`flex-1 py-1 rounded-lg transition-all capitalize cursor-pointer ${
                orderType === type
                  ? 'bg-[#0B172B] text-[#00A3FF] border border-[#00A3FF]/30 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {type === 'stop-limit' ? 'Stop-Limit' : type}
            </button>
          ))}
        </div>

        {/* Feedback message banner */}
        {message && (
          <div
            className={`p-2 mb-3 rounded-xl text-xs font-semibold ${
              message.type === 'success'
                ? 'bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/30'
                : 'bg-red-500/10 text-red-400 border border-red-500/30'
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Price Input */}
          <div>
            <div className="flex justify-between text-[11px] text-slate-400 mb-1">
              <span>Price</span>
              <span>USDT</span>
            </div>
            <div className="relative">
              <input
                type="text"
                disabled={orderType === 'market'}
                value={orderType === 'market' ? 'Market Price' : priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0B172B] border border-slate-700 focus:border-[#00A3FF] text-white font-mono text-xs focus:outline-none transition-colors"
                placeholder="0.00"
              />
              <span className="absolute right-3 top-2 text-xs font-mono text-slate-400">USDT</span>
            </div>
          </div>

          {/* Amount Input */}
          <div>
            <div className="flex justify-between text-[11px] text-slate-400 mb-1">
              <span>Amount</span>
              <span>{pair.baseAsset}</span>
            </div>
            <div className="relative">
              <input
                type="number"
                step="any"
                value={amountInput}
                onChange={(e) => {
                  setAmountInput(e.target.value);
                  setPercentage(0);
                }}
                className="w-full px-3 py-2 rounded-xl bg-[#0B172B] border border-slate-700 focus:border-[#00A3FF] text-white font-mono text-xs focus:outline-none transition-colors"
                placeholder="Min 0.0001"
              />
              <span className="absolute right-3 top-2 text-xs font-mono text-slate-400">{pair.baseAsset}</span>
            </div>
          </div>

          {/* Percentage Pills (0%, 25%, 50%, 75%, 100%) */}
          <div>
            <div className="grid grid-cols-5 gap-1.5 pt-1">
              {[0, 25, 50, 75, 100].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => handlePercentageClick(pct)}
                  className={`py-1 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                    percentage === pct
                      ? 'bg-[#00A3FF] text-white shadow-sm'
                      : 'bg-[#0B172B] text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          {/* Total USDT Display */}
          <div>
            <div className="flex justify-between text-[11px] text-slate-400 mb-1">
              <span>Total Value</span>
              <span>USDT</span>
            </div>
            <div className="w-full px-3 py-2 rounded-xl bg-[#060E1C] border border-slate-800 text-slate-200 font-mono text-xs flex justify-between">
              <span>${calculatedTotal}</span>
              <span className="text-slate-400 font-sans text-[11px]">Est. Fee: 0.075%</span>
            </div>
          </div>

          {/* Large Action Button */}
          <button
            type="submit"
            className={`w-full py-3 rounded-xl font-black text-xs tracking-wider uppercase transition-all shadow-lg cursor-pointer ${
              side === 'buy'
                ? 'bg-gradient-to-r from-[#00FF88] via-[#00E577] to-[#00CC6A] text-black hover:brightness-110 active:scale-98 shadow-[#00FF88]/20'
                : 'bg-gradient-to-r from-[#FF4D4D] via-[#F83B3B] to-[#D62828] text-white hover:brightness-110 active:scale-98 shadow-[#FF4D4D]/25'
            }`}
          >
            {side === 'buy' ? `Buy ${pair.baseAsset}` : `Sell ${pair.baseAsset}`}
          </button>
        </form>
      </div>

      {/* Available Balance row */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
        <span className="text-slate-400">Available:</span>
        <div className="flex items-center space-x-2">
          <span className="font-mono font-bold text-slate-200">
            {side === 'buy'
              ? `$${userUsdtBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })} USDT`
              : `${userCryptoBalance.toFixed(4)} ${pair.baseAsset}`}
          </span>
          <button
            onClick={openDepositModal}
            className="text-[#00A3FF] hover:underline font-semibold cursor-pointer"
          >
            + Top up
          </button>
        </div>
      </div>
    </div>
  );
};
