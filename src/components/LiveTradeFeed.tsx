import React, { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface FeedItem {
  id: string;
  pair: string;
  price: number;
  amount: number;
  time: string;
  isUp: boolean;
}

export const LiveTradeFeed: React.FC = () => {
  const [trades, setTrades] = useState<FeedItem[]>([
    { id: '1', pair: 'BTC/USDT', price: 67284.59, amount: 0.256, time: '12:45:01', isUp: true },
    { id: '2', pair: 'ETH/USDT', price: 3598.20, amount: 1.24, time: '12:45:01', isUp: true },
    { id: '3', pair: 'SOL/USDT', price: 157.29, amount: 5.12, time: '12:45:15', isUp: false },
    { id: '4', pair: 'BTC/USDT', price: 67275.11, amount: 0.152, time: '12:45:12', isUp: true },
    { id: '5', pair: 'BNB/USDT', price: 595.68, amount: 2.45, time: '12:45:09', isUp: true },
    { id: '6', pair: 'XRP/USDT', price: 0.6221, amount: 100, time: '12:45:06', isUp: false },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      const pairs = [
        { name: 'BTC/USDT', basePrice: 67284 },
        { name: 'ETH/USDT', basePrice: 3598 },
        { name: 'SOL/USDT', basePrice: 157.3 },
        { name: 'BNB/USDT', basePrice: 595.6 }
      ];
      const randomPair = pairs[Math.floor(Math.random() * pairs.length)];
      const isUp = Math.random() > 0.45;
      const delta = (Math.random() - 0.5) * (randomPair.basePrice * 0.001);
      const price = +(randomPair.basePrice + delta).toFixed(2);
      const amount = +(Math.random() * 0.8 + 0.05).toFixed(3);
      const d = new Date();
      const time = `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;

      setTrades((prev) => [
        { id: Date.now().toString(), pair: randomPair.name, price, amount, time, isUp },
        ...prev.slice(0, 5)
      ]);
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-2xl bg-[#081221] border border-[#00A3FF]/20 shadow-xl p-3.5">
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800/80">
        <h4 className="font-extrabold text-white text-xs tracking-wider">Live Trade Feed</h4>
        <span className="text-[10px] text-[#00A3FF] hover:underline cursor-pointer">View All</span>
      </div>

      <div className="space-y-2">
        {trades.map((t) => (
          <div key={t.id} className="flex items-center justify-between text-xs py-1 border-b border-slate-800/30">
            <div className="flex items-center space-x-2">
              <span className={`p-1 rounded ${t.isUp ? 'bg-[#00FF88]/15 text-[#00FF88]' : 'bg-[#FF4D4D]/15 text-[#FF4D4D]'}`}>
                {t.isUp ? <ArrowUp className="w-3 h-3 stroke-[3]" /> : <ArrowDown className="w-3 h-3 stroke-[3]" />}
              </span>
              <div>
                <span className="font-bold text-white">{t.pair}</span>
              </div>
            </div>

            <div className="text-right">
              <span className={`font-mono font-bold ${t.isUp ? 'text-[#00FF88]' : 'text-[#FF4D4D]'}`}>
                ${t.price.toLocaleString()}
              </span>
              <div className="text-[10px] text-slate-500 font-mono">
                {t.amount} • {t.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
