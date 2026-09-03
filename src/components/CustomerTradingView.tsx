import React, { useState } from 'react';
import {
  Zap,
  TrendingUp,
  TrendingDown,
  Clock,
  Trash2,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Search,
  ArrowUpDown,
  Filter
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { TradingViewChart } from './TradingViewChart';
import { OrderBook } from './OrderBook';
import { LiveTradeFeed } from './LiveTradeFeed';
import { TradingTerminalWidget } from './TradingTerminalWidget';
import { OpenOrder } from '../types';

export const CustomerTradingView: React.FC = () => {
  const {
    pairs,
    selectedPair,
    setSelectedPair,
    openOrders,
    cancelOrder,
    currentUser,
    placeOrder,
    setDepositModalOpen
  } = usePlatform();

  const [activeTab, setActiveTab] = useState<'open' | 'history'>('open');
  const [marketSearchOpen, setMarketSearchOpen] = useState(false);
  const [marketSearch, setMarketSearch] = useState('');

  const userUsdt = currentUser.balances.USDT?.available || 0;
  const userBaseCrypto = currentUser.balances[selectedPair.baseAsset]?.available || 0;

  const handleOrderPlaced = (order: OpenOrder) => {
    placeOrder({
      pair: order.pair,
      type: order.type,
      side: order.side,
      price: order.price,
      amount: order.amount,
      total: order.total
    });
  };

  const filteredPairs = pairs.filter((p) =>
    p.symbol.toLowerCase().includes(marketSearch.toLowerCase()) ||
    p.name.toLowerCase().includes(marketSearch.toLowerCase())
  );

  return (
    <div className="space-y-4 max-w-[1720px] mx-auto pb-16">
      {/* Top Market Bar */}
      <div className="p-3.5 rounded-2xl bg-[#080C22] border border-[#16204E] flex flex-wrap items-center justify-between gap-3 select-none">
        {/* Pair selector dropdown */}
        <div className="relative">
          <button
            onClick={() => setMarketSearchOpen(!marketSearchOpen)}
            className="flex items-center space-x-3 px-3 py-1.5 rounded-xl bg-[#050714] border border-[#1B2758] hover:border-[#0075FF] transition-all cursor-pointer"
          >
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center font-bold text-white text-xs"
              style={{ backgroundColor: selectedPair.iconBg }}
            >
              {selectedPair.baseAsset.slice(0, 3)}
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white flex items-center space-x-1">
                <span>{selectedPair.symbol}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <div className="text-[10px] text-slate-400">{selectedPair.name}</div>
            </div>
          </button>

          {marketSearchOpen && (
            <div className="absolute left-0 mt-2 w-72 bg-[#090E26] border border-[#1D2A60] rounded-2xl shadow-2xl p-3 z-50 space-y-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={marketSearch}
                  onChange={(e) => setMarketSearch(e.target.value)}
                  placeholder="Search pairs..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#040612] border border-[#1A2552] text-xs text-white focus:outline-none focus:border-[#0075FF]"
                  autoFocus
                />
              </div>

              <div className="max-h-60 overflow-y-auto space-y-1 pr-1">
                {filteredPairs.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedPair(p);
                      setMarketSearchOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-colors ${
                      p.id === selectedPair.id
                        ? 'bg-[#0075FF]/20 text-white font-bold'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="font-bold">{p.symbol}</span>
                      <span className="text-[10px] text-slate-500 font-mono">${p.price}</span>
                    </div>
                    <span
                      className={`text-[10px] font-mono font-bold ${
                        p.change24h >= 0 ? 'text-[#00FF88]' : 'text-red-400'
                      }`}
                    >
                      {p.change24h >= 0 ? '+' : ''}{p.change24h}%
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Ticker Metrics */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs">
          <div>
            <div className="text-[10px] text-slate-400">Mark Price</div>
            <div className="text-sm font-mono font-black text-white">
              ${selectedPair.price.toLocaleString(undefined, { minimumFractionDigits: selectedPair.price < 1 ? 4 : 2 })}
            </div>
          </div>

          <div>
            <div className="text-[10px] text-slate-400">24H Change</div>
            <div
              className={`text-xs font-mono font-bold flex items-center space-x-0.5 ${
                selectedPair.change24h >= 0 ? 'text-[#00FF88]' : 'text-red-400'
              }`}
            >
              {selectedPair.change24h >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
              <span>{selectedPair.change24h >= 0 ? '+' : ''}{selectedPair.change24h}%</span>
            </div>
          </div>

          <div className="hidden sm:block">
            <div className="text-[10px] text-slate-400">24H High</div>
            <div className="text-xs font-mono text-slate-200">${selectedPair.high24h.toLocaleString()}</div>
          </div>

          <div className="hidden sm:block">
            <div className="text-[10px] text-slate-400">24H Low</div>
            <div className="text-xs font-mono text-slate-200">${selectedPair.low24h.toLocaleString()}</div>
          </div>

          <div className="hidden md:block">
            <div className="text-[10px] text-slate-400">24H Volume</div>
            <div className="text-xs font-mono text-slate-200">{selectedPair.volumeQuote}</div>
          </div>

          <div className="hidden lg:block">
            <div className="text-[10px] text-slate-400">Maker / Taker</div>
            <div className="text-xs font-mono text-[#00E5FF]">0.05% / 0.08%</div>
          </div>
        </div>
      </div>

      {/* Grid: Chart, OrderBook, and Order Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Interactive Candlestick Chart (7 cols) */}
        <div className="lg:col-span-7 bg-[#080C22] border border-[#16204E] rounded-3xl p-4 overflow-hidden">
          <TradingViewChart pair={selectedPair} />
        </div>

        {/* Middle: Order Book & Trades (2.5 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#080C22] border border-[#16204E] rounded-3xl p-3.5">
            <OrderBook pair={selectedPair} />
          </div>
          <div className="bg-[#080C22] border border-[#16204E] rounded-3xl p-3.5">
            <LiveTradeFeed pair={selectedPair} />
          </div>
        </div>

        {/* Right: Trading Terminal Widget (2.5 cols) */}
        <div className="lg:col-span-3 bg-[#080C22] border border-[#16204E] rounded-3xl p-4">
          <TradingTerminalWidget
            pair={selectedPair}
            userUsdtBalance={userUsdt}
            userCryptoBalance={userBaseCrypto}
            onOrderPlaced={handleOrderPlaced}
            openDepositModal={() => setDepositModalOpen(true)}
          />
        </div>
      </div>

      {/* Bottom: Open Orders & Execution History */}
      <div className="p-5 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
        <div className="flex items-center justify-between border-b border-[#141C3E] pb-3">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setActiveTab('open')}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'open'
                  ? 'bg-[#0075FF]/20 text-[#00E5FF] border border-[#0075FF]/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Open Orders ({openOrders.filter((o) => o.status === 'open').length})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-[#0075FF]/20 text-[#00E5FF] border border-[#0075FF]/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Order Execution History
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#121838] text-slate-400 font-semibold">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Market</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Side</th>
                <th className="pb-3 text-right">Price</th>
                <th className="pb-3 text-right">Amount</th>
                <th className="pb-3 text-right">Filled</th>
                <th className="pb-3 text-right">Total (USDT)</th>
                <th className="pb-3">Time</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101738]">
              {openOrders
                .filter((o) => (activeTab === 'open' ? o.status === 'open' : o.status !== 'open'))
                .map((ord) => (
                  <tr key={ord.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 font-mono text-slate-400">{ord.id}</td>
                    <td className="py-3 font-bold text-white">{ord.pair}</td>
                    <td className="py-3 uppercase text-[11px] text-slate-400">{ord.type}</td>
                    <td className="py-3">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${
                          ord.side === 'buy'
                            ? 'bg-[#00FF88]/20 text-[#00FF88]'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {ord.side}
                      </span>
                    </td>
                    <td className="py-3 text-right font-mono text-white">${ord.price.toFixed(2)}</td>
                    <td className="py-3 text-right font-mono text-white">{ord.amount}</td>
                    <td className="py-3 text-right font-mono text-slate-400">
                      {((ord.filled / ord.amount) * 100).toFixed(0)}%
                    </td>
                    <td className="py-3 text-right font-mono text-slate-200 font-bold">
                      ${ord.total.toFixed(2)}
                    </td>
                    <td className="py-3 text-slate-500 font-mono text-[11px]">{ord.time}</td>
                    <td className="py-3 text-right">
                      {ord.status === 'open' ? (
                        <button
                          onClick={() => cancelOrder(ord.id)}
                          className="px-2 py-1 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-400 text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500 uppercase">{ord.status}</span>
                      )}
                    </td>
                  </tr>
                ))}
              {openOrders.filter((o) => (activeTab === 'open' ? o.status === 'open' : o.status !== 'open'))
                .length === 0 && (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-slate-500">
                    No orders found in this view.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
