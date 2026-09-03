import React, { useState, useMemo } from 'react';
import { 
  BarChart2, 
  Sliders, 
  Maximize2, 
  Camera, 
  Activity, 
  Sparkles,
  TrendingUp,
  RefreshCw
} from 'lucide-react';
import { CryptoPair, CandleData } from '../types';

export interface TradingViewChartProps {
  pair: CryptoPair;
  candles?: CandleData[];
  onRefresh?: () => void;
}

export const TradingViewChart: React.FC<TradingViewChartProps> = ({ pair, candles, onRefresh }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'1m' | '5m' | '15m' | '1H' | '4H' | '1D'>('1H');
  const [showIndicators, setShowIndicators] = useState(true);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  // Timeframe pills
  const timeframes: Array<'1m' | '5m' | '15m' | '1H' | '4H' | '1D'> = ['1m', '5m', '15m', '1H', '4H', '1D'];

  // Resolve safe candles list with realistic fallback if not provided
  const chartCandles: CandleData[] = useMemo(() => {
    if (candles && candles.length > 0) return candles;

    const count = 30;
    const base = pair.price;
    const volatility = base * 0.007;
    const list: CandleData[] = [];
    let current = base * (1 - ((pair.change24h || 1) / 100) * 0.7);
    const now = Date.now();
    const interval = 3600000;

    for (let i = 0; i < count; i++) {
      const isUp = (Math.sin(i * 0.7) + (pair.change24h >= 0 ? 0.2 : -0.2) + (Math.random() - 0.48)) > 0;
      const delta = (Math.random() * volatility) * (isUp ? 1 : -0.9);
      const open = current;
      const close = i === count - 1 ? base : current + delta;
      const high = Math.max(open, close) + Math.random() * (volatility * 0.4);
      const low = Math.min(open, close) - Math.random() * (volatility * 0.4);
      const volume = Math.floor(Math.random() * 120 + 25);
      const candleTimestamp = now - (count - i) * interval;
      const time = new Date(candleTimestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      list.push({ time, timestamp: candleTimestamp, open, high, low, close, volume });
      current = close;
    }
    return list;
  }, [candles, pair.price, pair.change24h]);

  // Calculations for chart scaling
  const chartMetrics = useMemo(() => {
    if (!chartCandles || chartCandles.length === 0) return null;

    let minPrice = Infinity;
    let maxPrice = -Infinity;
    let maxVolume = 0;

    chartCandles.forEach((c) => {
      if (c.low < minPrice) minPrice = c.low;
      if (c.high > maxPrice) maxPrice = c.high;
      if (c.volume > maxVolume) maxVolume = c.volume;
    });

    const padding = (maxPrice - minPrice) * 0.08 || 1;
    minPrice = Math.max(0, minPrice - padding);
    maxPrice = maxPrice + padding;

    return { minPrice, maxPrice, maxVolume };
  }, [chartCandles]);

  const activeCandle = hoverIndex !== null && chartCandles[hoverIndex] ? chartCandles[hoverIndex] : chartCandles[chartCandles.length - 1];

  // Calculate Simple Moving Averages for realistic TradingView feel
  const ma7Points = useMemo(() => {
    if (!chartCandles.length) return [];
    return chartCandles.map((_, idx) => {
      const start = Math.max(0, idx - 6);
      const subset = chartCandles.slice(start, idx + 1);
      const avg = subset.reduce((acc, c) => acc + c.close, 0) / subset.length;
      return avg;
    });
  }, [chartCandles]);

  const ma25Points = useMemo(() => {
    if (!chartCandles.length) return [];
    return chartCandles.map((_, idx) => {
      const start = Math.max(0, idx - 24);
      const subset = chartCandles.slice(start, idx + 1);
      const avg = subset.reduce((acc, c) => acc + c.close, 0) / subset.length;
      return avg;
    });
  }, [chartCandles]);

  // Coordinate conversion helper
  const svgWidth = 720;
  const svgHeight = 360;
  const priceAreaHeight = 270;
  const volumeAreaHeight = 70;
  const candleCount = chartCandles.length;
  const stepX = svgWidth / Math.max(1, candleCount);

  const getY = (price: number) => {
    if (!chartMetrics) return 0;
    const { minPrice, maxPrice } = chartMetrics;
    return priceAreaHeight - ((price - minPrice) / (maxPrice - minPrice)) * priceAreaHeight;
  };

  const getVolY = (volume: number) => {
    if (!chartMetrics) return svgHeight;
    const { maxVolume } = chartMetrics;
    const h = (volume / (maxVolume || 1)) * volumeAreaHeight;
    return svgHeight - h;
  };

  return (
    <div className="rounded-2xl bg-[#081221] border border-[#00A3FF]/20 shadow-xl overflow-hidden flex flex-col">
      {/* Top Chart Header matching screenshot */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-[#060E1C] gap-3">
        {/* Pair identification & live price */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-black font-extrabold flex items-center justify-center text-sm shadow-md">
            ₿
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-white text-base font-sans">{pair.symbol}</span>
              <span className="text-xs text-slate-400 font-normal">{pair.name}</span>
            </div>
            <div className="flex items-center space-x-2 font-mono">
              <span className="text-lg font-bold text-white">
                ${pair.price.toLocaleString(undefined, { minimumFractionDigits: pair.price < 1 ? 4 : 2 })}
              </span>
              <span className={`text-xs font-semibold ${pair.change24h >= 0 ? 'text-[#00FF88]' : 'text-[#FF4D4D]'}`}>
                {pair.change24h >= 0 ? `+${pair.change24h}%` : `${pair.change24h}%`}
              </span>
            </div>
          </div>
        </div>

        {/* Timeframe selector tabs */}
        <div className="flex items-center space-x-1 p-0.5 rounded-lg bg-[#0B172B] border border-slate-800">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setSelectedTimeframe(tf)}
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-all cursor-pointer ${
                selectedTimeframe === tf
                  ? 'bg-[#00A3FF] text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

        {/* Indicator tools & actions */}
        <div className="flex items-center space-x-1.5 text-slate-400">
          <button
            onClick={() => setShowIndicators(!showIndicators)}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              showIndicators ? 'border-[#00A3FF]/40 text-[#00A3FF] bg-[#00A3FF]/10' : 'border-slate-800 hover:text-white'
            }`}
            title="Toggle Moving Averages (MA7, MA25)"
          >
            <Activity className="w-4 h-4" />
          </button>
          <button
            onClick={onRefresh}
            className="p-1.5 rounded-lg border border-slate-800 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
            title="Refresh Market Data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => alert('Chart captured in PNG')}
            className="p-1.5 rounded-lg border border-slate-800 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
            title="Screenshot Chart"
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* OHLCV Crosshair Info Bar */}
      {activeCandle && (
        <div className="flex flex-wrap items-center px-4 py-1.5 bg-[#050B18]/70 border-b border-slate-800/40 text-[11px] font-mono text-slate-400 space-x-3 gap-y-1">
          <span>Time: <span className="text-slate-200">{activeCandle.time}</span></span>
          <span>O: <span className="text-white">${activeCandle.open.toFixed(2)}</span></span>
          <span>H: <span className="text-[#00FF88]">${activeCandle.high.toFixed(2)}</span></span>
          <span>L: <span className="text-[#FF4D4D]">${activeCandle.low.toFixed(2)}</span></span>
          <span>C: <span className="text-white">${activeCandle.close.toFixed(2)}</span></span>
          <span>Vol: <span className="text-amber-400">{activeCandle.volume} BTC</span></span>

          {showIndicators && (
            <div className="hidden sm:flex items-center space-x-2 pl-3 border-l border-slate-800">
              <span className="text-[#FFB800]">MA(7): ${ma7Points[ma7Points.length - 1]?.toFixed(2)}</span>
              <span className="text-[#00A3FF]">MA(25): ${ma25Points[ma25Points.length - 1]?.toFixed(2)}</span>
            </div>
          )}
        </div>
      )}

      {/* Candlestick & Volume Chart Canvas Area */}
      <div className="relative w-full h-[360px] bg-[#07101E] select-none cyber-grid">
        {chartMetrics && (
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            preserveAspectRatio="none"
            className="w-full h-full cursor-crosshair"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const relativeX = e.clientX - rect.left;
              const idx = Math.floor((relativeX / rect.width) * candleCount);
              if (idx >= 0 && idx < candleCount) {
                setHoverIndex(idx);
              }
            }}
            onMouseLeave={() => setHoverIndex(null)}
          >
            <defs>
              <linearGradient id="volGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00FF88" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#00FF88" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="volRed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF4D4D" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#FF4D4D" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid lines */}
            {[0.2, 0.4, 0.6, 0.8].map((fraction) => {
              const y = priceAreaHeight * fraction;
              const price = chartMetrics.maxPrice - (chartMetrics.maxPrice - chartMetrics.minPrice) * fraction;
              return (
                <g key={fraction}>
                  <line
                    x1="0"
                    y1={y}
                    x2={svgWidth}
                    y2={y}
                    stroke="rgba(255, 255, 255, 0.06)"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={svgWidth - 6}
                    y={y - 4}
                    textAnchor="end"
                    fill="rgba(148, 163, 184, 0.6)"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    ${price.toFixed(0)}
                  </text>
                </g>
              );
            })}

            {/* Volume divider line */}
            <line
              x1="0"
              y1={priceAreaHeight + 10}
              x2={svgWidth}
              y2={priceAreaHeight + 10}
              stroke="rgba(0, 163, 255, 0.15)"
            />

            {/* Volume bars */}
            {chartCandles.map((c, i) => {
              const x = i * stepX + stepX * 0.15;
              const width = Math.max(2, stepX * 0.7);
              const y = getVolY(c.volume);
              const isUp = c.close >= c.open;
              return (
                <rect
                  key={`vol-${i}`}
                  x={x}
                  y={y}
                  width={width}
                  height={svgHeight - y}
                  fill={isUp ? 'url(#volGreen)' : 'url(#volRed)'}
                  rx="1"
                />
              );
            })}

            {/* Candlesticks (Wicks & Bodies) */}
            {chartCandles.map((c, i) => {
              const xCenter = i * stepX + stepX * 0.5;
              const xBar = i * stepX + stepX * 0.15;
              const width = Math.max(3, stepX * 0.7);
              const isUp = c.close >= c.open;
              const highY = getY(c.high);
              const lowY = getY(c.low);
              const openY = getY(c.open);
              const closeY = getY(c.close);
              const topY = Math.min(openY, closeY);
              const barHeight = Math.max(2, Math.abs(closeY - openY));
              const color = isUp ? '#00FF88' : '#FF4D4D';

              return (
                <g key={`candle-${i}`}>
                  {/* Upper & Lower Wick */}
                  <line
                    x1={xCenter}
                    y1={highY}
                    x2={xCenter}
                    y2={lowY}
                    stroke={color}
                    strokeWidth="1.2"
                  />
                  {/* Candle Body */}
                  <rect
                    x={xBar}
                    y={topY}
                    width={width}
                    height={barHeight}
                    fill={color}
                    rx="1"
                  />
                </g>
              );
            })}

            {/* Indicator Line MA7 (Yellow) */}
            {showIndicators && ma7Points.length > 1 && (
              <polyline
                fill="none"
                stroke="#FFB800"
                strokeWidth="1.5"
                points={ma7Points
                  .map((val, idx) => `${idx * stepX + stepX * 0.5},${getY(val)}`)
                  .join(' ')}
              />
            )}

            {/* Indicator Line MA25 (Cyan) */}
            {showIndicators && ma25Points.length > 1 && (
              <polyline
                fill="none"
                stroke="#00A3FF"
                strokeWidth="1.5"
                points={ma25Points
                  .map((val, idx) => `${idx * stepX + stepX * 0.5},${getY(val)}`)
                  .join(' ')}
              />
            )}

            {/* Live Price Horizontal Pulsing Line */}
            {(() => {
              const currentY = getY(pair.price);
              return (
                <g>
                  <line
                    x1="0"
                    y1={currentY}
                    x2={svgWidth}
                    y2={currentY}
                    stroke="#00FF88"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    className="live-pulse"
                  />
                  <rect
                    x={svgWidth - 68}
                    y={currentY - 10}
                    width="65"
                    height="20"
                    fill="#00FF88"
                    rx="4"
                  />
                  <text
                    x={svgWidth - 36}
                    y={currentY + 4}
                    fill="#000000"
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    ${pair.price.toFixed(0)}
                  </text>
                </g>
              );
            })()}

            {/* Hover Crosshair */}
            {hoverIndex !== null && (
              <g>
                <line
                  x1={hoverIndex * stepX + stepX * 0.5}
                  y1="0"
                  x2={hoverIndex * stepX + stepX * 0.5}
                  y2={svgHeight}
                  stroke="rgba(255, 255, 255, 0.4)"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
              </g>
            )}
          </svg>
        )}
      </div>

      {/* Chart Footer Timestamps */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#060E1C] border-t border-slate-800 text-[11px] font-mono text-slate-400">
        <span>12:00</span>
        <span>18:00</span>
        <span className="text-[#00A3FF] font-bold">Today</span>
        <span>06:00</span>
        <span>12:00</span>
      </div>
    </div>
  );
};
