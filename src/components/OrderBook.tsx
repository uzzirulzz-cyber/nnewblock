import React, { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { CryptoPair, OrderBookEntry, RecentTrade } from '../types';

export interface OrderBookProps {
  pair: CryptoPair;
  onPriceClick?: (price: number) => void;
  onSelectPrice?: (price: number) => void;
}

export const OrderBook: React.FC<OrderBookProps> = ({ pair, onPriceClick, onSelectPrice }) => {
  const [activeTab, setActiveTab] = useState<'orderbook' | 'trades' | 'recent'>('orderbook');
  const [asks, setAsks] = useState<OrderBookEntry[]>([]);
  const [bids, setBids] = useState<OrderBookEntry[]>([]);
  const [trades, setTrades] = useState<RecentTrade[]>([]);

  const handlePriceSelect = (pr: number) => {
    if (onPriceClick) onPriceClick(pr);
    if (onSelectPrice) onSelectPrice(pr);
  };

  // Generate initial order book around current price
  useEffect(() => {
    const p = pair.price;
    const step = p * 0.0003;

    // Asks (selling above market price)
    const newAsks: OrderBookEntry[] = Array.from({ length: 7 }, (_, i) => {
      const price = p + (7 - i) * step;
      const amount = +(Math.random() * 1.5 + 0.15).toFixed(4);
      const total = +(price * amount).toFixed(2);
      return { price, amount, total, depthPercent: Math.min(100, Math.floor(Math.random() * 60 + 20)) };
    });

    // Bids (buying below market price)
    const newBids: OrderBookEntry[] = Array.from({ length: 7 }, (_, i) => {
      const price = p - (i + 1) * step;
      const amount = +(Math.random() * 1.8 + 0.2).toFixed(4);
      const total = +(price * amount).toFixed(2);
      return { price, amount, total, depthPercent: Math.min(100, Math.floor(Math.random() * 60 + 20)) };
    });

    setAsks(newAsks);
    setBids(newBids);

    // Initial recent trades
    const newTrades: RecentTrade[] = Array.from({ length: 10 }, (_, i) => {
      const isBuy = Math.random() > 0.45;
      const tradePrice = +(p + (Math.random() - 0.5) * step * 2).toFixed(2);
      const amount = +(Math.random() * 0.8 + 0.05).toFixed(4);
      const d = new Date(Date.now() - i * 15000);
      return {
        id: `t-${i}`,
        price: tradePrice,
        amount,
        time: `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`,
        type: isBuy ? 'buy' : 'sell'
      };
    });
    setTrades(newTrades);
  }, [pair.id]);

  // Subtle live tick simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const delta = (Math.random() - 0.49) * (pair.price * 0.0002);
      const newPrice = +(pair.price + delta).toFixed(2);
      const isBuy = delta >= 0;

      const d = new Date();
      const newTrade: RecentTrade = {
        id: `t-${Date.now()}`,
        price: newPrice,
        amount: +(Math.random() * 0.4 + 0.05).toFixed(4),
        time: `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`,
        type: isBuy ? 'buy' : 'sell'
      };

      setTrades((prev) => [newTrade, ...prev.slice(0, 14)]);
    }, 2500);

    return () => clearInterval(interval);
  }, [pair.price]);

  return (
    <div className="rounded-2xl bg-[#081221] border border-[#00A3FF]/20 shadow-xl overflow-hidden flex flex-col h-[400px]">
      {/* Tabs Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#060E1C] px-3 py-2">
        <div className="flex items-center space-x-2">
          {(['orderbook', 'trades', 'recent'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#00A3FF]/20 text-[#00A3FF] border border-[#00A3FF]/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'orderbook' ? 'Order Book' : tab === 'trades' ? 'Market Trades' : 'Recent Trades'}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'orderbook' ? (
        <div className="flex-1 flex flex-col justify-between text-xs font-mono p-2 overflow-hidden">
          {/* Column labels */}
          <div className="grid grid-cols-3 text-[11px] text-slate-400 pb-1.5 px-2 font-sans font-medium border-b border-slate-800/40">
            <span>Price (USDT)</span>
            <span className="text-right">Amount ({pair.baseAsset})</span>
            <span className="text-right">Total (USDT)</span>
          </div>

          {/* Asks (Sell orders - Red) */}
          <div className="space-y-0.5 overflow-hidden flex flex-col justify-end py-1">
            {(asks || []).slice(0, 5).map((ask, i) => (
              <div
                key={`ask-${i}`}
                onClick={() => handlePriceSelect(ask.price)}
                className="relative grid grid-cols-3 px-2 py-0.5 hover:bg-red-500/10 cursor-pointer rounded transition-colors group"
              >
                <div
                  className="absolute right-0 top-0 bottom-0 bg-red-500/10 pointer-events-none rounded"
                  style={{ width: `${ask.depthPercent}%` }}
                />
                <span className="text-[#FF4D4D] font-bold z-10">{ask.price.toFixed(2)}</span>
                <span className="text-right text-slate-300 z-10">{ask.amount.toFixed(4)}</span>
                <span className="text-right text-slate-400 z-10">{ask.total.toLocaleString()}</span>
              </div>
            ))}
          </div>

          {/* Middle Spread & Current Price Banner */}
          <div className="my-1 py-1.5 px-3 bg-[#0B172B] rounded-xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-base font-bold text-[#00FF88] flex items-center">
                {pair.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                <ArrowUp className="w-4 h-4 ml-1 stroke-[3]" />
              </span>
              <span className="text-[11px] text-slate-400 font-sans">Spread: 0.01%</span>
            </div>
            <span className="text-[11px] text-slate-400">Oracle: Real-time</span>
          </div>

          {/* Bids (Buy orders - Green) */}
          <div className="space-y-0.5 overflow-hidden py-1">
            {(bids || []).slice(0, 5).map((bid, i) => (
              <div
                key={`bid-${i}`}
                onClick={() => handlePriceSelect(bid.price)}
                className="relative grid grid-cols-3 px-2 py-0.5 hover:bg-green-500/10 cursor-pointer rounded transition-colors group"
              >
                <div
                  className="absolute right-0 top-0 bottom-0 bg-[#00FF88]/10 pointer-events-none rounded"
                  style={{ width: `${bid.depthPercent}%` }}
                />
                <span className="text-[#00FF88] font-bold z-10">{bid.price.toFixed(2)}</span>
                <span className="text-right text-slate-300 z-10">{bid.amount.toFixed(4)}</span>
                <span className="text-right text-slate-400 z-10">{bid.total.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Market / Recent Trades View */
        <div className="flex-1 p-2 overflow-y-auto custom-scrollbar font-mono text-xs">
          <div className="grid grid-cols-3 text-[11px] text-slate-400 pb-1.5 px-2 font-sans font-medium border-b border-slate-800/40">
            <span>Price (USDT)</span>
            <span className="text-right">Amount ({pair.baseAsset})</span>
            <span className="text-right">Time</span>
          </div>
          <div className="divide-y divide-slate-800/30">
            {trades.map((t) => (
              <div key={t.id} className="grid grid-cols-3 px-2 py-1 hover:bg-white/5 transition-colors">
                <span className={t.type === 'buy' ? 'text-[#00FF88] font-bold' : 'text-[#FF4D4D] font-bold'}>
                  {t.price.toFixed(2)}
                </span>
                <span className="text-right text-slate-300">{t.amount}</span>
                <span className="text-right text-slate-500">{t.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
