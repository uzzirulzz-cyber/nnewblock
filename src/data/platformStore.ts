import { useState, useEffect } from 'react';
import {
  UserProfile,
  AdminUser,
  AuditLog,
  DepositRecord,
  WithdrawalRecord,
  CryptoPair,
  OpenOrder,
  EarningsReward,
  ReferralData,
  SupportTicket,
  NotificationItem,
  SecuritySession,
  WalletTransaction
} from '../types';
import { INITIAL_CRYPTO_PAIRS } from './mockData';

// Initial Mock Users
export const INITIAL_USERS: UserProfile[] = [
  {
    id: 'BX-932145',
    fullName: 'Xaviora Medley',
    username: 'xaviora_bx',
    email: 'xaviora.medley@blockexchange.buzz',
    mobile: '+1 (555) 382-9014',
    country: 'United States',
    referralCode: 'BX-MEDLEY99',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    is2FAEnabled: true,
    isEmailVerified: true,
    isMobileVerified: true,
    kycLevel: 'tier2',
    status: 'active',
    createdAt: '2025-11-14T08:22:00Z',
    lastLoginAt: '2026-09-03T13:45:00Z',
    lastLoginIp: '198.51.100.42 (New York, US)',
    balances: {
      USDT: { available: 4820.00, locked: 350.00 },
      BTC: { available: 0.12450, locked: 0.01500 },
      ETH: { available: 1.4820, locked: 0.1000 },
      SOL: { available: 18.50, locked: 0.00 },
      BNB: { available: 4.20, locked: 0.00 },
      XRP: { available: 1420.00, locked: 0.00 }
    },
    adminNotes: ['Institutional VIP Tier 4 assigned', 'High-frequency algorithmic trader whitelist']
  },
  {
    id: 'BX-774120',
    fullName: 'Elena Rostova',
    username: 'elena_quant',
    email: 'elena.rostova@cyberhedge.io',
    mobile: '+44 20 7946 0912',
    country: 'United Kingdom',
    referralCode: 'BX-QUANTUM',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    is2FAEnabled: true,
    isEmailVerified: true,
    isMobileVerified: true,
    kycLevel: 'tier2',
    status: 'active',
    createdAt: '2025-12-01T14:10:00Z',
    lastLoginAt: '2026-09-03T11:20:00Z',
    lastLoginIp: '82.165.197.1 (London, UK)',
    balances: {
      USDT: { available: 154200.00, locked: 25000.00 },
      BTC: { available: 3.4500, locked: 0.5000 },
      ETH: { available: 24.1000, locked: 3.0000 },
      SOL: { available: 120.00, locked: 0.00 },
      BNB: { available: 35.00, locked: 0.00 },
      XRP: { available: 8500.00, locked: 0.00 }
    },
    adminNotes: ['Market maker liquidity partner', 'Zero taker fee rebate active']
  },
  {
    id: 'BX-102934',
    fullName: 'Marcus Vance',
    username: 'marcus_v',
    email: 'marcus.vance@apexcapital.org',
    mobile: '+65 6789 0123',
    country: 'Singapore',
    referralCode: 'BX-APEXSING',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    is2FAEnabled: false,
    isEmailVerified: true,
    isMobileVerified: true,
    kycLevel: 'tier1',
    status: 'active',
    createdAt: '2026-01-19T09:15:00Z',
    lastLoginAt: '2026-09-02T19:04:00Z',
    lastLoginIp: '118.200.24.8 (Singapore)',
    balances: {
      USDT: { available: 8940.50, locked: 0.00 },
      BTC: { available: 0.0450, locked: 0.00 },
      ETH: { available: 0.8500, locked: 0.00 },
      SOL: { available: 5.20, locked: 0.00 },
      BNB: { available: 1.10, locked: 0.00 },
      XRP: { available: 340.00, locked: 0.00 }
    }
  },
  {
    id: 'BX-663819',
    fullName: 'Dmitri Volkov',
    username: 'dmitri_v',
    email: 'dmitri.volkov@aurora-assets.ch',
    mobile: '+41 22 730 5111',
    country: 'Switzerland',
    referralCode: 'BX-ZURICH',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    is2FAEnabled: true,
    isEmailVerified: true,
    isMobileVerified: true,
    kycLevel: 'institutional',
    status: 'suspended',
    createdAt: '2026-02-05T12:00:00Z',
    lastLoginAt: '2026-08-30T10:14:00Z',
    lastLoginIp: '194.230.145.2 (Zurich, CH)',
    balances: {
      USDT: { available: 0.00, locked: 42000.00 },
      BTC: { available: 0.00, locked: 1.2500 },
      ETH: { available: 0.00, locked: 8.0000 },
      SOL: { available: 0.00, locked: 0.00 },
      BNB: { available: 0.00, locked: 0.00 },
      XRP: { available: 0.00, locked: 0.00 }
    },
    adminNotes: ['Compliance flag: Pending source-of-funds documentation for OTC deposit']
  }
];

// Initial Admin Users
export const INITIAL_ADMIN_USERS: AdminUser[] = [
  {
    id: 'ADM-001',
    name: 'Alexander Sterling',
    email: 'admin@blockexchange.buzz',
    role: 'Super Admin',
    permissions: ['all', 'users.write', 'wallets.adjust', 'withdrawals.approve', 'trading.config', 'audit.view', 'compliance.enforce'],
    lastLogin: '2026-09-03T13:58:00Z',
    ipAddress: '127.0.0.1 (Authorized Secure Gateway)',
    twoFactorEnabled: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'ADM-002',
    name: 'Sarah Jenkins',
    email: 'compliance@blockexchange.buzz',
    role: 'Compliance Admin',
    permissions: ['users.read', 'compliance.enforce', 'audit.view', 'reports.export'],
    lastLogin: '2026-09-03T10:15:00Z',
    ipAddress: '192.0.2.14',
    twoFactorEnabled: true
  },
  {
    id: 'ADM-003',
    name: 'David Zhao',
    email: 'finance@blockexchange.buzz',
    role: 'Finance Admin',
    permissions: ['wallets.adjust', 'withdrawals.approve', 'deposits.verify', 'reports.export'],
    lastLogin: '2026-09-03T12:30:00Z',
    ipAddress: '198.51.100.99',
    twoFactorEnabled: true
  }
];

// Initial Audit Logs (Append-Only)
export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'LOG-94821',
    adminId: 'ADM-001',
    adminName: 'Alexander Sterling',
    role: 'Super Admin',
    action: 'WITHDRAWAL_APPROVAL',
    targetAccount: 'BX-774120 (Elena Rostova)',
    previousValue: 'Status: PENDING ($45,000 USDT)',
    newValue: 'Status: COMPLETED (TxHash: 0x9f8b...31e)',
    ipAddress: '10.240.0.1',
    timestamp: '2026-09-03T12:44:21Z',
    reason: 'Verified multi-signature institutional threshold & AML clean certificate'
  },
  {
    id: 'LOG-94820',
    adminId: 'ADM-002',
    adminName: 'Sarah Jenkins',
    role: 'Compliance Admin',
    action: 'ACCOUNT_SUSPENSION',
    targetAccount: 'BX-663819 (Dmitri Volkov)',
    previousValue: 'Status: ACTIVE',
    newValue: 'Status: SUSPENDED',
    ipAddress: '10.240.0.8',
    timestamp: '2026-09-02T16:12:05Z',
    reason: 'Requested proof of wealth verification following $42K transfer from flagged mixer'
  },
  {
    id: 'LOG-94819',
    adminId: 'ADM-001',
    adminName: 'Alexander Sterling',
    role: 'Super Admin',
    action: 'TRADING_FEE_UPDATE',
    targetAccount: 'Pair: BTC/USDT',
    previousValue: 'Maker: 0.08%, Taker: 0.10%',
    newValue: 'Maker: 0.05%, Taker: 0.08%',
    ipAddress: '10.240.0.1',
    timestamp: '2026-09-01T09:00:00Z',
    reason: 'Promotional September High-Volume Trading Campaign activation'
  },
  {
    id: 'LOG-94818',
    adminId: 'ADM-003',
    adminName: 'David Zhao',
    role: 'Finance Admin',
    action: 'MANUAL_BALANCE_ADJUSTMENT',
    targetAccount: 'BX-932145 (Xaviora Medley)',
    previousValue: 'USDT: $3,820.00',
    newValue: 'USDT: $4,820.00 (+1,000.00 USDT)',
    ipAddress: '10.240.0.14',
    timestamp: '2026-08-31T14:30:00Z',
    reason: 'VIP institutional rebate bonus credited per Q3 rewards program'
  }
];

// Initial Deposit Records
export const INITIAL_DEPOSITS: DepositRecord[] = [
  {
    id: 'DEP-884910',
    userId: 'BX-932145',
    userName: 'Xaviora Medley',
    asset: 'USDT',
    network: 'TRC20 (Tron)',
    amount: 1500.00,
    status: 'confirmed',
    txHash: '0x88c9f201948ba918237e1b9948cd882103f192b4',
    timestamp: '2026-09-03T11:15:20Z',
    depositAddress: 'TJY82vNmP3xKLqR9W14bM37tUxYpQz2xV7',
    confirmations: '24/24'
  },
  {
    id: 'DEP-884911',
    userId: 'BX-932145',
    userName: 'Xaviora Medley',
    asset: 'BTC',
    network: 'Bitcoin Native',
    amount: 0.05,
    status: 'pending',
    txHash: '3a18ef9b1049281a9420b98214fa88921e49182a',
    timestamp: '2026-09-03T13:30:10Z',
    depositAddress: 'bc1qbx932145medleycustodyvault99281',
    confirmations: '2/3'
  },
  {
    id: 'DEP-884912',
    userId: 'BX-774120',
    userName: 'Elena Rostova',
    asset: 'USDT',
    network: 'ERC20 (Ethereum)',
    amount: 50000.00,
    status: 'confirmed',
    txHash: '0x3918fb42019ab881023910ffea891049281a8842',
    timestamp: '2026-09-02T18:40:00Z',
    depositAddress: '0x71C..9B24',
    confirmations: '64/64'
  },
  {
    id: 'DEP-884913',
    userId: 'BX-102934',
    userName: 'Marcus Vance',
    asset: 'SOL',
    network: 'Solana',
    amount: 12.50,
    status: 'confirmed',
    txHash: '5K928J...bxsol',
    timestamp: '2026-09-01T14:10:00Z',
    depositAddress: 'BXSoL938217..Vance',
    confirmations: '32/32'
  }
];

// Initial Withdrawal Records
export const INITIAL_WITHDRAWALS: WithdrawalRecord[] = [
  {
    id: 'WTH-77301',
    userId: 'BX-932145',
    userName: 'Xaviora Medley',
    asset: 'USDT',
    network: 'TRC20 (Tron)',
    amount: 350.00,
    fee: 1.00,
    netAmount: 349.00,
    destinationAddress: 'TPLv829Nmx77Qp14YbMm99VxZTR',
    status: 'pending',
    timestamp: '2026-09-03T13:40:00Z',
    reviewNote: 'Awaiting finance administrator review'
  },
  {
    id: 'WTH-77302',
    userId: 'BX-774120',
    userName: 'Elena Rostova',
    asset: 'USDT',
    network: 'ERC20 (Ethereum)',
    amount: 25000.00,
    fee: 12.00,
    netAmount: 24988.00,
    destinationAddress: '0x992B1048fB8810A38910aF920b',
    status: 'under_review',
    timestamp: '2026-09-03T12:10:00Z',
    reviewNote: 'Institutional compliance clearance passed; ready for signoff'
  },
  {
    id: 'WTH-77303',
    userId: 'BX-932145',
    userName: 'Xaviora Medley',
    asset: 'BTC',
    network: 'Bitcoin Native',
    amount: 0.02,
    fee: 0.0004,
    netAmount: 0.0196,
    destinationAddress: 'bc1q99281a89vnc772810x992',
    status: 'completed',
    timestamp: '2026-09-01T10:20:00Z',
    txHash: '9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b',
    reviewedBy: 'ADM-003 (David Zhao)'
  }
];

// Initial Rewards
export const INITIAL_REWARDS: EarningsReward[] = [
  {
    id: 'RWD-01',
    type: 'trading',
    title: 'Spot Maker Fee Rebate (August)',
    amount: 84.50,
    asset: 'USDT',
    status: 'available',
    date: '2026-09-01',
    terms: 'Earned from 0.02% maker volume bonus across BTC/USDT & ETH/USDT.'
  },
  {
    id: 'RWD-02',
    type: 'referral',
    title: 'Referral Commission Tier 2',
    amount: 142.30,
    asset: 'USDT',
    status: 'available',
    date: '2026-09-02',
    terms: '25% commission kickback on active referrals trading volume.'
  },
  {
    id: 'RWD-03',
    type: 'staking',
    title: 'USDT High-Yield Vault Payout',
    amount: 45.20,
    asset: 'USDT',
    status: 'claimed',
    date: '2026-08-28',
    terms: 'Bi-weekly flexible yield reward paid to custodial wallet.'
  },
  {
    id: 'RWD-04',
    type: 'promotional',
    title: 'Institutional VIP Tier 4 Welcome Incentive',
    amount: 250.00,
    asset: 'USDT',
    status: 'claimed',
    date: '2026-08-15',
    terms: 'Complimentary balance voucher credited upon 2FA & Tier 2 verification.'
  }
];

// Initial Support Tickets
export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'TCK-4819',
    userId: 'BX-932145',
    userName: 'Xaviora Medley',
    userEmail: 'xaviora.medley@blockexchange.buzz',
    category: 'Deposit/Withdrawal',
    priority: 'high',
    subject: 'Confirmation status for incoming BTC deposit',
    status: 'in_progress',
    createdAt: '2026-09-03T13:35:00Z',
    updatedAt: '2026-09-03T13:42:00Z',
    messages: [
      {
        id: 'msg-1',
        sender: 'user',
        senderName: 'Xaviora Medley',
        message: 'Hello, I submitted an on-chain deposit of 0.05 BTC 20 minutes ago. It shows 2/3 confirmations on mempool. How quickly will it credit my spot trading vault?',
        timestamp: '2026-09-03T13:35:00Z'
      },
      {
        id: 'msg-2',
        sender: 'agent',
        senderName: 'Senior Desk Agent (Liam)',
        message: 'Hello Xaviora, our automated node validates 3 confirmations for Bitcoin native deposits. As soon as the 3rd block is mined (estimated 4-8 minutes), your balance will unlock instantly with zero fees.',
        timestamp: '2026-09-03T13:42:00Z'
      }
    ]
  },
  {
    id: 'TCK-4810',
    userId: 'BX-932145',
    userName: 'Xaviora Medley',
    userEmail: 'xaviora.medley@blockexchange.buzz',
    category: 'Trading',
    priority: 'medium',
    subject: 'Sub-account API key IP whitelist question',
    status: 'resolved',
    createdAt: '2026-08-25T11:00:00Z',
    updatedAt: '2026-08-25T11:30:00Z',
    messages: [
      {
        id: 'msg-1',
        sender: 'user',
        senderName: 'Xaviora Medley',
        message: 'Can I bind multiple CIDR ranges to my WebSocket order placement key?',
        timestamp: '2026-08-25T11:00:00Z'
      },
      {
        id: 'msg-2',
        sender: 'admin',
        senderName: 'Trading Ops (David)',
        message: 'Yes! In your Profile > Security > API Keys panel, comma-separate your CIDRs (e.g. 198.51.100.0/24, 203.0.113.0/24).',
        timestamp: '2026-08-25T11:30:00Z'
      }
    ]
  }
];

// Initial Notifications
export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Withdrawal Request Submitted',
    message: 'Your withdrawal of 350.00 USDT to TPLv829... is pending security review.',
    type: 'withdrawal',
    read: false,
    timestamp: '15 mins ago'
  },
  {
    id: 'notif-2',
    title: 'BTC Deposit Detected',
    message: 'Incoming transaction of 0.05 BTC detected on Bitcoin blockchain (2/3 confirmations).',
    type: 'deposit',
    read: false,
    timestamp: '25 mins ago'
  },
  {
    id: 'notif-3',
    title: 'Security Login from New IP',
    message: 'Successful login verified from 198.51.100.42 (New York, US) using 2FA.',
    type: 'login',
    read: true,
    timestamp: '2 hours ago'
  },
  {
    id: 'notif-4',
    title: 'Referral Commission Credited',
    message: 'You received +$14.80 USDT from a referral trade in ETH/USDT.',
    type: 'referral',
    read: true,
    timestamp: 'Yesterday'
  },
  {
    id: 'notif-5',
    title: 'Institutional Zero Maker Fee Activated',
    message: 'Your VIP Tier 4 zero-fee maker status has been renewed for September.',
    type: 'system',
    read: true,
    timestamp: '2 days ago'
  }
];

// Active sessions for the customer
export const INITIAL_SESSIONS: SecuritySession[] = [
  {
    id: 'ses-1',
    device: 'Apple MacBook Pro 16" (macOS 15.2)',
    browser: 'Chrome 128.0 (Encrypted Session)',
    ip: '198.51.100.42',
    location: 'New York, United States',
    lastActive: 'Active right now',
    isCurrent: true
  },
  {
    id: 'ses-2',
    device: 'Apple iPhone 16 Pro (iOS 18.2)',
    browser: 'BlockExchange Mobile App v4.2',
    ip: '172.56.21.90',
    location: 'New York, United States',
    lastActive: '3 hours ago',
    isCurrent: false
  },
  {
    id: 'ses-3',
    device: 'Workstation Desktop (Linux Ubuntu)',
    browser: 'Firefox Developer Edition',
    ip: '198.51.100.18',
    location: 'Jersey City, United States',
    lastActive: '4 days ago',
    isCurrent: false
  }
];
