import { CryptoPair, CandleData, DigitalProduct, CopyTrader, StakingPool, WalletAsset } from '../types';

export const INITIAL_CRYPTO_PAIRS: CryptoPair[] = [
  {
    id: 'btc-usdt',
    symbol: 'BTC/USDT',
    baseAsset: 'BTC',
    quoteAsset: 'USDT',
    name: 'Bitcoin',
    price: 67284.59,
    change24h: 2.45,
    high24h: 68120.00,
    low24h: 65490.50,
    volume24h: 42890.35,
    volumeQuote: '$2.88B',
    marketCap: '$1.32T',
    sparkline: [65400, 65800, 65200, 66100, 66400, 66900, 67284.59],
    iconBg: 'bg-[#F7931A]/20 text-[#F7931A]',
    iconColor: '#F7931A'
  },
  {
    id: 'eth-usdt',
    symbol: 'ETH/USDT',
    baseAsset: 'ETH',
    quoteAsset: 'USDT',
    name: 'Ethereum',
    price: 3598.20,
    change24h: 1.23,
    high24h: 3645.00,
    low24h: 3510.00,
    volume24h: 184500.12,
    volumeQuote: '$664M',
    marketCap: '$434.2B',
    sparkline: [3520, 3540, 3510, 3560, 3580, 3570, 3598.20],
    iconBg: 'bg-[#627EEA]/20 text-[#627EEA]',
    iconColor: '#627EEA'
  },
  {
    id: 'sol-usdt',
    symbol: 'SOL/USDT',
    baseAsset: 'SOL',
    quoteAsset: 'USDT',
    name: 'Solana',
    price: 157.29,
    change24h: -0.75,
    high24h: 162.80,
    low24h: 154.20,
    volume24h: 892040.50,
    volumeQuote: '$140M',
    marketCap: '$76.8B',
    sparkline: [161, 160, 158, 159, 156, 155, 157.29],
    iconBg: 'bg-[#14F195]/20 text-[#14F195]',
    iconColor: '#14F195'
  },
  {
    id: 'bnb-usdt',
    symbol: 'BNB/USDT',
    baseAsset: 'BNB',
    quoteAsset: 'USDT',
    name: 'BNB',
    price: 595.68,
    change24h: 0.98,
    high24h: 602.40,
    low24h: 588.00,
    volume24h: 145020.80,
    volumeQuote: '$86.4M',
    marketCap: '$86.4B',
    sparkline: [589, 592, 590, 594, 593, 594, 595.68],
    iconBg: 'bg-[#F3BA2F]/20 text-[#F3BA2F]',
    iconColor: '#F3BA2F'
  },
  {
    id: 'xrp-usdt',
    symbol: 'XRP/USDT',
    baseAsset: 'XRP',
    quoteAsset: 'USDT',
    name: 'XRP',
    price: 0.6221,
    change24h: 1.45,
    high24h: 0.6350,
    low24h: 0.6080,
    volume24h: 55890200.0,
    volumeQuote: '$34.7M',
    marketCap: '$34.7B',
    sparkline: [0.61, 0.612, 0.618, 0.615, 0.620, 0.619, 0.6221],
    iconBg: 'bg-[#23292F]/40 text-[#00A3FF]',
    iconColor: '#00A3FF'
  },
  {
    id: 'ada-usdt',
    symbol: 'ADA/USDT',
    baseAsset: 'ADA',
    quoteAsset: 'USDT',
    name: 'Cardano',
    price: 0.4073,
    change24h: -1.12,
    high24h: 0.4180,
    low24h: 0.4020,
    volume24h: 35890100.0,
    volumeQuote: '$14.6M',
    marketCap: '$14.6B',
    sparkline: [0.415, 0.412, 0.410, 0.408, 0.405, 0.406, 0.4073],
    iconBg: 'bg-[#0033AD]/20 text-[#3B82F6]',
    iconColor: '#3B82F6'
  }
];

export const INITIAL_PRODUCTS: DigitalProduct[] = [
  {
    id: 'prod-netflix',
    slug: 'netflix-premium-4k-uhd',
    title: 'Netflix Premium',
    subtitle: '4K Ultra HD • 4 Screens • Private Profile',
    category: 'subscriptions',
    brand: 'Netflix',
    price: 4.99,
    originalPrice: 8.99,
    discountPercent: 44,
    rating: 4.9,
    reviewsCount: '12.4k',
    duration: '1 Month',
    deliveryTime: 'Instant (1-3 mins)',
    inStock: true,
    isBestSeller: true,
    features: ['4K Ultra HD Streaming', 'Offline Downloads Allowed', 'Private Pin-Protected Profile', 'All Devices Supported', 'Replacement Warranty'],
    description: 'Enjoy unlimited access to award-winning movies, TV shows, anime, and documentaries with genuine private activation.',
    bgColor: 'from-red-950/60 to-red-900/30',
    accentColor: '#E50914',
    badge: 'BESTSELLER'
  },
  {
    id: 'prod-disney',
    slug: 'disney-plus-premium',
    title: 'Disney+ Premium',
    subtitle: 'IMAX Enhanced • Dolby Atmos • Ad-Free',
    category: 'subscriptions',
    brand: 'Disney+',
    price: 3.99,
    originalPrice: 6.99,
    discountPercent: 43,
    rating: 4.8,
    reviewsCount: '9.3k',
    duration: '1 Month',
    deliveryTime: 'Instant (1-3 mins)',
    inStock: true,
    features: ['Disney, Pixar, Marvel, Star Wars & Nat Geo', '4K UHD + HDR10', '4 Concurrent Streams', 'Dolby Atmos Surround', 'Ad-Free Experience'],
    description: 'Stream the greatest stories from Disney, Pixar, Marvel, Star Wars, and National Geographic with no interruptions.',
    bgColor: 'from-blue-950/60 to-blue-900/30',
    accentColor: '#113CCF',
    badge: '43% OFF'
  },
  {
    id: 'prod-chatgpt',
    slug: 'chatgpt-plus-team',
    title: 'ChatGPT Plus',
    subtitle: 'GPT-4o • DALL·E 3 • Advanced Voice & Canvas',
    category: 'ai-tools',
    brand: 'ChatGPT',
    price: 19.99,
    originalPrice: 24.99,
    discountPercent: 20,
    rating: 4.9,
    reviewsCount: '18.7k',
    duration: '1 Month',
    deliveryTime: 'Instant (1-2 mins)',
    inStock: true,
    isPopular: true,
    features: ['Full GPT-4o & o1 Reasoning Access', 'Web Browsing & Code Interpreter', 'Custom GPTs & Memory', 'Priority Server Access', 'DALL·E 3 Image Generation'],
    description: 'Empower your daily workflows with cutting-edge conversational intelligence, vision analysis, and reasoning.',
    bgColor: 'from-emerald-950/60 to-teal-900/30',
    accentColor: '#10A37F',
    badge: 'POPULAR'
  },
  {
    id: 'prod-amazon',
    slug: 'amazon-prime-video',
    title: 'Amazon Prime',
    subtitle: 'Prime Video + Gaming + Free Twitch Sub',
    category: 'subscriptions',
    brand: 'Amazon',
    price: 2.99,
    originalPrice: 5.99,
    discountPercent: 50,
    rating: 4.8,
    reviewsCount: '11k',
    duration: '1 Month',
    deliveryTime: 'Instant (2 mins)',
    inStock: true,
    features: ['Full Prime Video Library', 'Free Prime Gaming Loot', 'High Bitrate 4K HDR', 'Subtitles in 30+ Languages', 'Instant Activation'],
    description: 'Watch global blockbusters, exclusive Amazon Originals, and collect free monthly gaming titles and in-game loot.',
    bgColor: 'from-sky-950/60 to-sky-900/30',
    accentColor: '#00A8E1',
    badge: '50% OFF'
  },
  {
    id: 'prod-spotify',
    slug: 'spotify-premium-individual',
    title: 'Spotify Premium',
    subtitle: 'Lossless Audio • Ad-Free • Unlimited Skips',
    category: 'subscriptions',
    brand: 'Spotify',
    price: 1.99,
    originalPrice: 3.99,
    discountPercent: 50,
    rating: 4.7,
    reviewsCount: '7.5k',
    duration: '1 Month',
    deliveryTime: 'Instant (1 min)',
    inStock: true,
    features: ['Ad-free Music Playback', 'Offline Song Downloads', '320kbps High Quality Audio', 'On-Demand Playback', 'Works on iOS/Android/PC/Console'],
    description: 'Unlock 100M+ songs and 5M+ podcasts without ads, with offline downloading and supreme audio fidelity.',
    bgColor: 'from-green-950/60 to-green-900/30',
    accentColor: '#1DB954',
    badge: '50% OFF'
  },
  {
    id: 'prod-canva',
    slug: 'canva-pro-license',
    title: 'Canva Pro',
    subtitle: 'Brand Kit • 100M+ Stock Assets • Magic Studio',
    category: 'ai-tools',
    brand: 'Canva',
    price: 9.99,
    originalPrice: 12.99,
    discountPercent: 23,
    rating: 4.9,
    reviewsCount: '7.8k',
    duration: '1 Month',
    deliveryTime: 'Instant (1 min)',
    inStock: true,
    features: ['1-Click Background Remover', 'Magic Switch & AI Resizer', '100M+ Photos, Videos & Audio', 'Unlimited Brand Kits & Fonts', '1TB Cloud Storage'],
    description: 'Create professional social media graphics, presentations, and videos with unlimited premium assets and AI tools.',
    bgColor: 'from-purple-950/60 to-indigo-900/30',
    accentColor: '#7D2AE8',
    badge: 'TRENDING'
  },
  {
    id: 'prod-midjourney',
    slug: 'midjourney-pro-plan',
    title: 'Midjourney Pro',
    subtitle: 'Stealth Mode • 30 Fast GPU Hours • Concurrent Jobs',
    category: 'ai-tools',
    brand: 'Midjourney',
    price: 24.99,
    originalPrice: 35.00,
    discountPercent: 28,
    rating: 4.9,
    reviewsCount: '6.4k',
    duration: '1 Month',
    deliveryTime: 'Instant (2 mins)',
    inStock: true,
    features: ['Stealth Generation Mode', '30 Hours Fast Generation / Month', 'Unlimited Relax Mode', '12 Concurrent Fast Jobs', 'Commercial Usage License'],
    description: 'The world premier generative AI art engine with private stealth generation mode and maximum speed priority.',
    bgColor: 'from-slate-950/60 to-blue-950/30',
    accentColor: '#00A3FF',
    badge: 'AI PRO'
  },
  {
    id: 'prod-adobe',
    slug: 'adobe-creative-cloud-all-apps',
    title: 'Adobe CC All Apps',
    subtitle: 'Photoshop • Illustrator • Premiere • After Effects',
    category: 'ai-tools',
    brand: 'Adobe',
    price: 79.99,
    originalPrice: 240.00,
    discountPercent: 67,
    rating: 4.9,
    reviewsCount: '14.2k',
    duration: '1 Year License',
    deliveryTime: 'Direct Email Invite (5 mins)',
    inStock: true,
    features: ['20+ Creative Desktop & Mobile Apps', 'Adobe Firefly Generative AI Credits', '100GB Cloud Storage', 'Adobe Fonts & Portfolio', 'Official Adobe Account Invite'],
    description: 'The ultimate design, video, and photography suite with genuine Adobe Cloud activation on your own email.',
    bgColor: 'from-rose-950/60 to-red-950/30',
    accentColor: '#FF0000',
    badge: '67% OFF'
  },
  {
    id: 'prod-steam',
    slug: 'steam-gift-card-50',
    title: 'Steam Wallet $50',
    subtitle: 'Global Digital Code • No Expiration',
    category: 'gift-cards',
    brand: 'Steam',
    price: 44.99,
    originalPrice: 50.00,
    discountPercent: 10,
    rating: 4.9,
    reviewsCount: '19.5k',
    duration: 'Lifetime Code',
    deliveryTime: 'Instant Key Reveal',
    inStock: true,
    features: ['Instant Digital Code', 'Redeemable on Steam Worldwide', 'Funds Never Expire', 'Works with all Steam Sales', '100% Guaranteed Genuine'],
    description: 'Top up your Steam account balance to purchase games, DLCs, software, and in-game items on the Steam store.',
    bgColor: 'from-blue-950/60 to-slate-900/40',
    accentColor: '#171A21',
    badge: 'DIGITAL KEY'
  },
  {
    id: 'prod-psplus',
    slug: 'playstation-plus-deluxe',
    title: 'PlayStation Plus',
    subtitle: '12 Months Deluxe • 400+ Games • Online Multiplayer',
    category: 'gift-cards',
    brand: 'PlayStation',
    price: 39.99,
    originalPrice: 79.99,
    discountPercent: 50,
    rating: 4.8,
    reviewsCount: '8.1k',
    duration: '12 Months',
    deliveryTime: 'Instant (3 mins)',
    inStock: true,
    features: ['Monthly Free Games', 'Hundreds of PS4 & PS5 Titles', 'Online Multiplayer Access', 'Cloud Save Storage', 'Exclusive Discounts'],
    description: 'Access the extensive game catalog, classic games catalogue, game trials, and online multiplayer gaming.',
    bgColor: 'from-blue-950/60 to-indigo-950/30',
    accentColor: '#003791',
    badge: '50% OFF'
  },
  {
    id: 'prod-ms365',
    slug: 'microsoft-365-family',
    title: 'Microsoft 365',
    subtitle: 'Word • Excel • PowerPoint • 1TB OneDrive',
    category: 'subscriptions',
    brand: 'Microsoft',
    price: 14.99,
    originalPrice: 29.99,
    discountPercent: 50,
    rating: 4.8,
    reviewsCount: '5.6k',
    duration: '1 Year',
    deliveryTime: 'Instant Activation',
    inStock: true,
    features: ['Premium Word, Excel & PowerPoint', '1TB Cloud OneDrive Storage', 'Advanced Security Protection', 'Works on PC, Mac, iPad, iPhone, Android', 'Always Latest Versions'],
    description: 'Unlock the world standard productivity apps with personal 1TB cloud storage and ransomware detection.',
    bgColor: 'from-sky-950/60 to-blue-900/30',
    accentColor: '#0078D4',
    badge: '1 YEAR'
  },
  {
    id: 'prod-ledger',
    slug: 'ledger-stax-hardware-wallet',
    title: 'Ledger Stax Wallet',
    subtitle: 'Curved E-Ink Touchscreen • Bluetooth • Secure Element',
    category: 'electronics',
    brand: 'Ledger',
    price: 269.00,
    originalPrice: 299.00,
    discountPercent: 10,
    rating: 4.9,
    reviewsCount: '3.2k',
    duration: 'Hardware Device',
    deliveryTime: 'Express Global Shipping',
    inStock: true,
    features: ['Curved E-Ink Touchscreen', 'Certified Secure Element (CC EAL6+)', 'Supports 5,000+ Coins & Tokens', 'Wireless Qi Charging & Bluetooth', 'Tamper-Evident Factory Sealed'],
    description: 'Institutional-grade security for your digital assets and NFTs with crystal clear curved touchscreen signing.',
    bgColor: 'from-slate-900/70 to-zinc-900/40',
    accentColor: '#00A3FF',
    badge: 'HARDWARE'
  }
];

export const INITIAL_COPY_TRADERS: CopyTrader[] = [
  {
    id: 'trader-1',
    name: 'SatoshiNinja',
    handle: '@satoshininja',
    avatar: '🥷',
    roi30d: 284.5,
    winRate: 89.2,
    totalProfit: '+$482,910',
    copiers: 1842,
    maxCopiers: 2000,
    riskScore: 3,
    aum: '$4.2M',
    specialty: 'BTC/ETH Momentum Breakout',
    isVerified: true,
    chartData: [100, 115, 128, 142, 190, 220, 284.5]
  },
  {
    id: 'trader-2',
    name: 'QuantumAlpha',
    handle: '@quantum_hedge',
    avatar: '⚡',
    roi30d: 194.2,
    winRate: 94.0,
    totalProfit: '+$612,400',
    copiers: 1980,
    maxCopiers: 2000,
    riskScore: 2,
    aum: '$8.5M',
    specialty: 'High-Frequency Arbitrage',
    isVerified: true,
    chartData: [100, 110, 122, 140, 160, 175, 194.2]
  },
  {
    id: 'trader-3',
    name: 'SolanaValkyrie',
    handle: '@sol_valkyrie',
    avatar: '🦅',
    roi30d: 342.8,
    winRate: 82.5,
    totalProfit: '+$320,150',
    copiers: 1420,
    maxCopiers: 1500,
    riskScore: 5,
    aum: '$2.8M',
    specialty: 'Altcoin Rotations & DeFi',
    isVerified: true,
    chartData: [100, 130, 120, 185, 230, 290, 342.8]
  },
  {
    id: 'trader-4',
    name: 'MacroTitan',
    handle: '@macrotitan',
    avatar: '👑',
    roi30d: 148.0,
    winRate: 91.8,
    totalProfit: '+$890,200',
    copiers: 2450,
    maxCopiers: 2500,
    riskScore: 1,
    aum: '$12.4M',
    specialty: 'Macro Trend Following',
    isVerified: true,
    chartData: [100, 108, 114, 122, 133, 140, 148.0]
  }
];

export const INITIAL_STAKING_POOLS: StakingPool[] = [
  {
    id: 'stake-sol',
    coin: 'SOL',
    name: 'Solana Super Validator',
    iconColor: '#14F195',
    type: 'locked',
    durationDays: 30,
    apy: 8.45,
    minStake: 0.5,
    totalStaked: '1,420,500 SOL'
  },
  {
    id: 'stake-eth',
    coin: 'ETH',
    name: 'Ethereum 2.0 Liquid Staking',
    iconColor: '#627EEA',
    type: 'flexible',
    durationDays: 0,
    apy: 4.85,
    minStake: 0.05,
    totalStaked: '48,200 ETH'
  },
  {
    id: 'stake-usdt',
    coin: 'USDT',
    name: 'Tether High-Yield Vault',
    iconColor: '#26A17B',
    type: 'locked',
    durationDays: 60,
    apy: 12.80,
    minStake: 100,
    totalStaked: '$42,500,000'
  },
  {
    id: 'stake-btc',
    coin: 'BTC',
    name: 'Babylon BTC Yield Engine',
    iconColor: '#F7931A',
    type: 'locked',
    durationDays: 90,
    apy: 6.20,
    minStake: 0.005,
    totalStaked: '840 BTC'
  },
  {
    id: 'stake-bnb',
    coin: 'BNB',
    name: 'BNB Chain Launchpool Vault',
    iconColor: '#F3BA2F',
    type: 'flexible',
    durationDays: 0,
    apy: 9.10,
    minStake: 0.2,
    totalStaked: '92,400 BNB'
  }
];

export const INITIAL_WALLET_ASSETS: WalletAsset[] = [
  {
    symbol: 'USDT',
    name: 'Tether USD',
    balance: 245892.40,
    usdValue: 245892.40,
    available: 215892.40,
    inOrders: 30000.00,
    change24h: 0.02,
    iconBg: 'bg-emerald-500/20 text-emerald-400'
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    balance: 45.2891,
    usdValue: 3047240.50,
    available: 42.1000,
    inOrders: 3.1891,
    change24h: 2.45,
    iconBg: 'bg-amber-500/20 text-amber-400'
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    balance: 320.4500,
    usdValue: 1153055.20,
    available: 300.0000,
    inOrders: 20.4500,
    change24h: 1.23,
    iconBg: 'bg-indigo-500/20 text-indigo-400'
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    balance: 1850.0000,
    usdValue: 290986.50,
    available: 1650.0000,
    inOrders: 200.0000,
    change24h: -0.75,
    iconBg: 'bg-teal-500/20 text-teal-400'
  },
  {
    symbol: 'BNB',
    name: 'Binance Coin',
    balance: 420.0000,
    usdValue: 250185.60,
    available: 420.0000,
    inOrders: 0.0000,
    change24h: 0.98,
    iconBg: 'bg-yellow-500/20 text-yellow-400'
  }
];

// Generates high precision synthetic candles for TradingView chart
export function generateCandleSeries(basePrice: number, count: number = 40): CandleData[] {
  const candles: CandleData[] = [];
  let currentPrice = basePrice * 0.94;
  const now = Date.now();
  const stepMs = 60 * 60 * 1000; // 1h step

  for (let i = count; i >= 0; i--) {
    const timestamp = now - i * stepMs;
    const date = new Date(timestamp);
    const timeStr = `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    
    // Add realistic market trend and volatility
    const volatility = currentPrice * 0.008;
    const delta = (Math.random() - 0.47) * volatility;
    const open = currentPrice;
    const close = open + delta;
    const high = Math.max(open, close) + Math.random() * volatility * 0.6;
    const low = Math.min(open, close) - Math.random() * volatility * 0.6;
    const volume = Math.floor(Math.random() * 450 + 120);

    candles.push({
      time: timeStr,
      timestamp,
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume
    });

    currentPrice = close;
  }

  // Ensure last candle matches basePrice
  if (candles.length > 0) {
    const last = candles[candles.length - 1];
    last.close = basePrice;
    last.high = Math.max(last.high, basePrice);
    last.low = Math.min(last.low, basePrice);
  }

  return candles;
}

export const initialCryptoPairs = INITIAL_CRYPTO_PAIRS;
export const initialDigitalProducts = INITIAL_PRODUCTS;
export const initialCopyTraders = INITIAL_COPY_TRADERS;
export const initialStakingPools = INITIAL_STAKING_POOLS;
export const initialUserWallet = INITIAL_WALLET_ASSETS;
