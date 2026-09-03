import React, { useState } from 'react';
import { Layers, ShieldAlert, Calculator, TrendingUp, TrendingDown, Info, Zap } from 'lucide-react';
import { CryptoPair } from '../types';
import confetti from 'canvas-confetti';

interface FuturesTradingViewProps {
  pair: CryptoPair;
  userUsdtBalance: number;
}

export const FuturesTradingView: React.FC<FuturesTradingViewProps> = ({
  pair,
  userUsdtBalance,
}) => {
  const [leverage, setLeverage] = useState<number>(20);
  const [marginMode, setMarginMode] = useState<'cross' | 'isolated'>('cross');
  const [side, setSide] = useState<'long' | 'short'>('long');
  const [sizeInput, setSizeInput] = useState<string>('500');
  const [positions, setPositions] = useState([
    {
      id: 'pos-1',
      symbol: 'BTCUSDT Perpetual',
      side: 'LONG',
      size: '1.200 BTC',
      entryPrice: '$66,800.00',
      markPrice: `$${pair.price.toLocaleString()}`,
      liqPrice: '$63,450.00',
      margin: '$4,008.00 (Cross 20x)',
      pnl: '+$581.50 (+14.5%)',
      isProfit: true,
    }
  ]);

  const parsedSize = parseFloat(sizeInput) || 0;
  const positionValue = parsedSize * leverage;
  const estimatedLiquidation =
    side === 'long'
      ? pair.price * (1 - 1 / leverage + 0.005)
      : pair.price * (1 + 1 / leverage - 0.005);

  const handleOpenPosition = () => {
    if (parsedSize <= 0) return;
    const newPos = {
      id: `pos-${Date.now()}`,
      symbol: `${pair.baseAsset}USDT Perpetual`,
      side: side === 'long' ? 'LONG' : 'SHORT',
      size: `${(positionValue / pair.price).toFixed(3)} ${pair.baseAsset}`,
      entryPrice: `$${pair.price.toLocaleString()}`,
      markPrice: `$${pair.price.toLocaleString()}`,
      liqPrice: `$${estimatedLiquidation.toFixed(2)}`,
      margin: `$${parsedSize.toFixed(2)} (${marginMode.toUpperCase()} ${leverage}x)`,
      pnl: '$0.00 (0.00%)',
      isProfit: true,
    };

    setPositions([newPos, ...positions]);
    confetti({ particleCount: 30, spread: 60 });
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto select-none">
      {/* Top Banner with Leverage and Funding Stats */}
      <div className="flex flex-wrap items-center justify-between p-4 rounded-2xl bg-[#081221] border border-[#00A3FF]/25 shadow-xl gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-black font-extrabold flex items-center justify-center text-lg shadow-md">
            ₿
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-black text-white">{pair.baseAsset}USDT Perpetual</span>
              <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold border border-amber-500/30">
                Futures
              </span>
            </div>
            <div className="flex items-center space-x-3 text-xs font-mono text-slate-400">
              <span>Mark: <strong className="text-white">${pair.price.toLocaleString()}</strong></span>
              <span>Index: <strong className="text-slate-200">${(pair.price - 4.5).toLocaleString()}</strong></span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-6 text-xs font-mono">
          <div>
            <div className="text-slate-400 text-[10px]">Funding Rate / Countdown</div>
            <div className="text-[#00FF88] font-bold">0.0100% / in 02:34:10</div>
          </div>
          <div>
            <div className="text-slate-400 text-[10px]">24h Volume</div>
            <div className="text-white font-bold">$12,489,520,100</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 cols: Leverage & Calculator & Positions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Leverage & Margin Controls */}
          <div className="p-5 rounded-2xl bg-[#081221] border border-slate-800/80 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white flex items-center space-x-2">
                <Layers className="w-4 h-4 text-[#00A3FF]" />
                <span>Margin Mode & Leverage Control</span>
              </h3>
              <div className="flex items-center space-x-1 p-1 rounded-xl bg-[#060E1C] border border-slate-800 text-xs font-bold">
                <button
                  onClick={() => setMarginMode('cross')}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    marginMode === 'cross' ? 'bg-[#00A3FF] text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Cross Margin
                </button>
                <button
                  onClick={() => setMarginMode('isolated')}
                  className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    marginMode === 'isolated' ? 'bg-[#00A3FF] text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Isolated
                </button>
              </div>
            </div>

            {/* Slider with multiplier badges */}
            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-slate-400">Leverage Multiplier:</span>
                <span className="text-[#FFB800] font-mono text-base">{leverage}x</span>
              </div>
              <input
                type="range"
                min="1"
                max="125"
                value={leverage}
                onChange={(e) => setLeverage(parseInt(e.target.value))}
                className="w-full h-2 bg-[#0B172B] rounded-lg appearance-none cursor-pointer accent-[#FFB800]"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                {[1, 5, 10, 20, 50, 75, 100, 125].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setLeverage(lvl)}
                    className="hover:text-white cursor-pointer"
                  >
                    {lvl}x
                  </button>
                ))}
              </div>
            </div>

            {/* Liquidation estimation notice */}
            <div className="p-3 rounded-xl bg-[#060E1C] border border-amber-500/20 text-xs flex items-center justify-between text-slate-300">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Est. Liquidation Price:</span>
              </div>
              <span className="font-mono font-bold text-amber-400">
                ${estimatedLiquidation.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Open Positions Table */}
          <div className="p-5 rounded-2xl bg-[#081221] border border-slate-800/80 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
              <h3 className="text-sm font-black text-white">Active Perpetual Positions ({positions.length})</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="text-[10px] text-slate-400 uppercase font-sans border-b border-slate-800/40 pb-2">
                  <tr>
                    <th className="py-2">Contract</th>
                    <th className="py-2">Size</th>
                    <th className="py-2">Entry Price</th>
                    <th className="py-2">Mark Price</th>
                    <th className="py-2">Liq. Price</th>
                    <th className="py-2">Margin</th>
                    <th className="py-2 text-right">PNL (ROE%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {positions.map((p) => (
                    <tr key={p.id} className="hover:bg-white/5">
                      <td className="py-3 font-sans">
                        <span className="font-bold text-white block">{p.symbol}</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          p.side === 'LONG' ? 'bg-[#00FF88]/15 text-[#00FF88]' : 'bg-[#FF4D4D]/15 text-[#FF4D4D]'
                        }`}>
                          {p.side}
                        </span>
                      </td>
                      <td className="py-3 text-slate-200">{p.size}</td>
                      <td className="py-3 text-slate-300">{p.entryPrice}</td>
                      <td className="py-3 text-slate-300">{p.markPrice}</td>
                      <td className="py-3 text-amber-400 font-bold">{p.liqPrice}</td>
                      <td className="py-3 text-slate-400">{p.margin}</td>
                      <td className="py-3 text-right font-bold text-[#00FF88]">{p.pnl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right col: Futures Execution Box */}
        <div className="rounded-2xl bg-[#081221] border border-[#00A3FF]/25 shadow-xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <h3 className="text-sm font-black text-white">Order Placement</h3>
            <span className="text-xs text-[#00A3FF] font-mono font-bold">125x Max</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setSide('long')}
              className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                side === 'long'
                  ? 'bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-black shadow-lg shadow-[#00FF88]/20'
                  : 'bg-[#0B172B] text-slate-400 hover:text-white'
              }`}
            >
              Open Long
            </button>
            <button
              onClick={() => setSide('short')}
              className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                side === 'short'
                  ? 'bg-gradient-to-r from-[#FF4D4D] to-[#E63939] text-white shadow-lg shadow-[#FF4D4D]/20'
                  : 'bg-[#0B172B] text-slate-400 hover:text-white'
              }`}
            >
              Open Short
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Margin Amount (USDT)</label>
              <div className="relative">
                <input
                  type="number"
                  value={sizeInput}
                  onChange={(e) => setSizeInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B172B] border border-slate-700 text-white font-mono text-xs focus:outline-none focus:border-[#00A3FF]"
                  placeholder="USDT Margin"
                />
                <span className="absolute right-3 top-2 text-xs text-slate-400 font-mono">USDT</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#060E1C] border border-slate-800 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Total Position Value:</span>
                <span className="text-white font-bold">${positionValue.toLocaleString()} USDT</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Contract Quantity:</span>
                <span className="text-slate-200">{(positionValue / pair.price).toFixed(4)} {pair.baseAsset}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Available Margin:</span>
                <span className="text-[#00FF88]">${userUsdtBalance.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handleOpenPosition}
              className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-lg cursor-pointer ${
                side === 'long'
                  ? 'bg-gradient-to-r from-[#00FF88] to-[#00CC6A] text-black shadow-[#00FF88]/20 hover:brightness-110'
                  : 'bg-gradient-to-r from-[#FF4D4D] to-[#E63939] text-white shadow-[#FF4D4D]/25 hover:brightness-110'
              }`}
            >
              {side === 'long' ? `Confirm Open Long (${leverage}x)` : `Confirm Open Short (${leverage}x)`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
