export interface CryptoPair {
  id: string;
  symbol: string;
  baseAsset: string;
  quoteAsset: string;
  name: string;
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  volumeQuote: string;
  marketCap: string;
  sparkline: number[];
  iconBg: string;
  iconColor: string;
  makerFee?: number;
  takerFee?: number;
  minOrderSize?: number;
  maxOrderSize?: number;
  status?: 'active' | 'maintenance' | 'disabled';
}

export interface CandleData {
  time: string;
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface OrderBookEntry {
  price: number;
  amount: number;
  total: number;
  depthPercent: number;
}

export interface RecentTrade {
  id: string;
  price: number;
  amount: number;
  time: string;
  type: 'buy' | 'sell';
}

export interface OpenOrder {
  id: string;
  pair: string;
  type: 'limit' | 'market' | 'stop' | 'stop-limit';
  side: 'buy' | 'sell';
  price: number;
  amount: number;
  filled: number;
  total: number;
  time: string;
  status: 'open' | 'filled' | 'cancelled' | 'partially_filled';
  fee?: number;
}

export type PlatformMode = 'customer' | 'admin';

export interface AssetBalance {
  available: number;
  locked: number;
}

export type UserBalances = Record<string, AssetBalance>;

export type CustomerViewMode =
  | 'dashboard'
  | 'wallet'
  | 'trading'
  | 'earnings'
  | 'referrals'
  | 'transactions'
  | 'profile'
  | 'support'
  | 'futures'
  | 'staking'
  | 'copytrading'
  | 'admin'
  // Keep compatibility with prior views
  | 'home'
  | 'overview'
  | 'statistics'
  | 'showcase';

// ViewMode can be CustomerViewMode
export type ViewMode = CustomerViewMode;

export interface DigitalProduct {
  id: string;
  title: string;
  price: number;
  category?: string;
  [key: string]: any;
}

export type AdminTab =
  | 'overview'
  | 'users'
  | 'deposits'
  | 'withdrawals'
  | 'balances'
  | 'trading'
  | 'rewards'
  | 'compliance'
  | 'reports';

export type AdminRole =
  | 'Super Admin'
  | 'Operations Admin'
  | 'Finance Admin'
  | 'Trading Admin'
  | 'Support Admin'
  | 'Compliance Admin'
  | 'Read-Only Admin';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  permissions: string[];
  lastLogin: string;
  ipAddress: string;
  avatar?: string;
  twoFactorEnabled: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string;
  username: string;
  email: string;
  mobile: string;
  country: string;
  referralCode: string;
  referredBy?: string;
  avatar: string;
  is2FAEnabled: boolean;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  kycLevel: 'unverified' | 'tier1' | 'tier2' | 'institutional';
  status: 'active' | 'suspended' | 'pending';
  createdAt: string;
  lastLoginAt: string;
  lastLoginIp: string;
  balances: Record<string, { available: number; locked: number }>;
  adminNotes?: string[];
}

export interface AuditLog {
  id: string;
  adminId: string;
  adminName: string;
  role: AdminRole;
  action: string;
  targetAccount: string;
  previousValue: string;
  newValue: string;
  ipAddress: string;
  timestamp: string;
  reason: string;
}

export interface DepositRecord {
  id: string;
  userId: string;
  userName: string;
  asset: string;
  network: string;
  amount: number;
  status: 'pending' | 'confirmed' | 'failed' | 'flagged';
  txHash: string;
  timestamp: string;
  depositAddress: string;
  confirmations?: string;
}

export interface WithdrawalRecord {
  id: string;
  userId: string;
  userName: string;
  asset: string;
  network: string;
  amount: number;
  fee: number;
  netAmount: number;
  destinationAddress: string;
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'completed' | 'cancelled';
  timestamp: string;
  txHash?: string;
  reviewNote?: string;
  reviewedBy?: string;
}

export interface EarningsReward {
  id: string;
  type: 'trading' | 'referral' | 'promotional' | 'staking';
  title: string;
  amount: number;
  asset: string;
  status: 'available' | 'pending' | 'claimed';
  date: string;
  expiryDate?: string;
  terms: string;
}

export interface ReferralData {
  referralCode: string;
  referralLink: string;
  totalInvited: number;
  activeTraders: number;
  commissionRatePercent: number;
  totalEarnedUsdt: number;
  pendingCommissionsUsdt: number;
  referralList: {
    id: string;
    username: string;
    joinedDate: string;
    tradingVolume: number;
    commissionEarned: number;
    status: 'active' | 'inactive';
  }[];
}

export interface SupportTicketMessage {
  id: string;
  sender: 'user' | 'agent' | 'admin';
  senderName: string;
  message: string;
  timestamp: string;
  attachment?: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  category: 'Deposit/Withdrawal' | 'Trading' | 'Account Security' | 'KYC' | 'Bug Report' | 'General';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  subject: string;
  status: 'open' | 'in_progress' | 'waiting' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
  messages: SupportTicketMessage[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'login' | 'deposit' | 'withdrawal' | 'trade' | 'reward' | 'referral' | 'security' | 'system';
  read: boolean;
  timestamp: string;
  link?: string;
}

export interface SecuritySession {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface WalletTransaction {
  id: string;
  type: 'deposit' | 'withdraw' | 'trade' | 'transfer' | 'reward';
  asset: string;
  pair?: string;
  amount: number;
  usdValue: number;
  fee?: number;
  time: string;
  status: 'completed' | 'pending' | 'failed' | 'cancelled';
  iconColor: string;
  txHash?: string;
  destination?: string;
  source?: string;
}

export interface CopyTrader {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  roi30d: number;
  winRate: number;
  totalProfit: string;
  copiers: number;
  maxCopiers: number;
  riskScore: number;
  aum: string;
  specialty: string;
  isVerified: boolean;
  chartData: number[];
}

export interface StakingPool {
  id: string;
  coin: string;
  name: string;
  iconColor: string;
  type: 'flexible' | 'locked' | 'savings';
  durationDays: number;
  apy: number;
  minStake: number;
  totalStaked: string;
  userStaked?: number;
}

export interface WalletAsset {
  symbol: string;
  name: string;
  balance: number;
  usdValue: number;
  available: number;
  inOrders: number;
  change24h: number;
  iconBg: string;
}

export interface KYCStatus {
  level: 'basic' | 'advanced' | 'institutional';
  status: 'verified' | 'pending' | 'unverified';
  documentType?: string;
  fullName: string;
  country: string;
  submittedDate: string;
}
