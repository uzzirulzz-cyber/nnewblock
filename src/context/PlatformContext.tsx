import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  AdminUser,
  AdminRole,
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
  PlatformMode,
  CustomerViewMode,
  AdminTab
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_ADMIN_USERS,
  INITIAL_AUDIT_LOGS,
  INITIAL_DEPOSITS,
  INITIAL_WITHDRAWALS,
  INITIAL_REWARDS,
  INITIAL_TICKETS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SESSIONS
} from '../data/platformStore';
import { INITIAL_CRYPTO_PAIRS } from '../data/mockData';
import confetti from 'canvas-confetti';

interface PlatformContextType {
  // Platform navigation & mode
  platformMode: PlatformMode;
  setPlatformMode: (mode: PlatformMode) => void;
  customerView: CustomerViewMode;
  setCustomerView: (view: CustomerViewMode) => void;
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;

  // Auth & Session
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  allUsers: UserProfile[];
  setAllUsers: React.Dispatch<React.SetStateAction<UserProfile[]>>;
  currentAdmin: AdminUser | null;
  isAdminAuthenticated: boolean;
  loginAdmin: (email: string, pass: string, role?: AdminRole) => boolean;
  logoutAdmin: () => void;
  switchAdminRole: (role: AdminRole) => void;

  // Modals & Drawers
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  authModalMode: 'login' | 'signup' | 'forgot' | '2fa' | 'otp';
  setAuthModalMode: (mode: 'login' | 'signup' | 'forgot' | '2fa' | 'otp') => void;
  depositModalOpen: boolean;
  setDepositModalOpen: (open: boolean) => void;
  withdrawModalOpen: boolean;
  setWithdrawModalOpen: (open: boolean) => void;
  transferModalOpen: boolean;
  setTransferModalOpen: (open: boolean) => void;
  notificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;

  // Markets & Trading
  pairs: CryptoPair[];
  setPairs: React.Dispatch<React.SetStateAction<CryptoPair[]>>;
  selectedPair: CryptoPair;
  setSelectedPair: (pair: CryptoPair) => void;
  openOrders: OpenOrder[];
  placeOrder: (order: Omit<OpenOrder, 'id' | 'time' | 'status' | 'filled'>) => boolean;
  cancelOrder: (orderId: string) => void;

  // Custodial Ledger & Queues
  deposits: DepositRecord[];
  withdrawals: WithdrawalRecord[];
  submitDeposit: (asset: string, network: string, amount: number, txHash?: string) => void;
  submitWithdrawal: (asset: string, network: string, destination: string, amount: number) => boolean;
  
  // Admin Operations
  approveWithdrawal: (id: string, note?: string) => void;
  rejectWithdrawal: (id: string, reason: string) => void;
  confirmDeposit: (id: string) => void;
  flagDeposit: (id: string, reason: string) => void;
  adjustUserBalance: (userId: string, asset: string, amount: number, isCredit: boolean, reason: string) => void;
  updateUserStatus: (userId: string, status: 'active' | 'suspended') => void;
  addAdminNote: (userId: string, note: string) => void;
  updatePairSettings: (pairId: string, updates: Partial<CryptoPair>) => void;
  addCustomPair: (newPair: CryptoPair) => void;

  // Earnings & Rewards
  rewards: EarningsReward[];
  claimReward: (id: string) => void;

  // Referral Program
  referralData: ReferralData;

  // Support Tickets
  tickets: SupportTicket[];
  activeTicketId: string | null;
  setActiveTicketId: (id: string | null) => void;
  createTicket: (category: SupportTicket['category'], priority: SupportTicket['priority'], subject: string, message: string) => void;
  sendTicketMessage: (ticketId: string, message: string, sender?: 'user' | 'admin') => void;

  // Compliance & Audit
  auditLogs: AuditLog[];
  addAuditLog: (action: string, targetAccount: string, previousValue: string, newValue: string, reason: string) => void;

  // Notifications
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  pushNotification: (title: string, message: string, type?: NotificationItem['type']) => void;

  // Sessions
  sessions: SecuritySession[];
  terminateSession: (sessionId: string) => void;
  logoutAllSessions: () => void;

  // Computed Portfolio & Balances
  portfolioUsdTotal: number;
  availableUsdtTotal: number;
}

const PlatformContext = createContext<PlatformContextType | undefined>(undefined);

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [platformMode, setPlatformMode] = useState<PlatformMode>('customer');
  const [customerView, setCustomerView] = useState<CustomerViewMode>('dashboard');
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');

  // Modals
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | 'forgot' | '2fa' | 'otp'>('login');
  const [depositModalOpen, setDepositModalOpen] = useState(false);
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Users & Admin State
  const [allUsers, setAllUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('bx_all_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<UserProfile>(() => allUsers[0]);

  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem('bx_admin_user');
    return saved ? JSON.parse(saved) : INITIAL_ADMIN_USERS[0];
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('bx_admin_auth') === 'true';
  });

  // Pairs & Selected Market
  const [pairs, setPairs] = useState<CryptoPair[]>(() => {
    const saved = localStorage.getItem('bx_pairs');
    return saved ? JSON.parse(saved) : INITIAL_CRYPTO_PAIRS;
  });
  const [selectedPair, setSelectedPair] = useState<CryptoPair>(pairs[0]);

  // Open Orders
  const [openOrders, setOpenOrders] = useState<OpenOrder[]>(() => {
    const saved = localStorage.getItem('bx_open_orders');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'ORD-99120',
            pair: 'BTC/USDT',
            type: 'limit',
            side: 'buy',
            price: 66500.00,
            amount: 0.05,
            filled: 0.015,
            total: 3325.00,
            time: '12:30:15',
            status: 'open',
            fee: 2.66
          },
          {
            id: 'ORD-99121',
            pair: 'ETH/USDT',
            type: 'limit',
            side: 'sell',
            price: 3680.00,
            amount: 0.5,
            filled: 0.00,
            total: 1840.00,
            time: '11:15:02',
            status: 'open',
            fee: 1.47
          }
        ];
  });

  // Ledger: Deposits, Withdrawals, Audit Logs, Rewards, Tickets
  const [deposits, setDeposits] = useState<DepositRecord[]>(() => {
    const saved = localStorage.getItem('bx_deposits');
    return saved ? JSON.parse(saved) : INITIAL_DEPOSITS;
  });

  const [withdrawals, setWithdrawals] = useState<WithdrawalRecord[]>(() => {
    const saved = localStorage.getItem('bx_withdrawals');
    return saved ? JSON.parse(saved) : INITIAL_WITHDRAWALS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('bx_audit_logs');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [rewards, setRewards] = useState<EarningsReward[]>(() => {
    const saved = localStorage.getItem('bx_rewards');
    return saved ? JSON.parse(saved) : INITIAL_REWARDS;
  });

  const [tickets, setTickets] = useState<SupportTicket[]>(() => {
    const saved = localStorage.getItem('bx_tickets');
    return saved ? JSON.parse(saved) : INITIAL_TICKETS;
  });
  const [activeTicketId, setActiveTicketId] = useState<string | null>(tickets[0]?.id || null);

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('bx_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [sessions, setSessions] = useState<SecuritySession[]>(INITIAL_SESSIONS);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('bx_all_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem('bx_deposits', JSON.stringify(deposits));
  }, [deposits]);

  useEffect(() => {
    localStorage.setItem('bx_withdrawals', JSON.stringify(withdrawals));
  }, [withdrawals]);

  useEffect(() => {
    localStorage.setItem('bx_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem('bx_rewards', JSON.stringify(rewards));
  }, [rewards]);

  useEffect(() => {
    localStorage.setItem('bx_tickets', JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem('bx_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('bx_open_orders', JSON.stringify(openOrders));
  }, [openOrders]);

  // Live market price fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setPairs((prev) =>
        prev.map((p) => {
          const deltaPct = (Math.random() - 0.49) * 0.25;
          const newPrice = +(p.price * (1 + deltaPct / 100)).toFixed(p.price < 1 ? 4 : 2);
          const newChange = +(p.change24h + deltaPct * 0.4).toFixed(2);
          return {
            ...p,
            price: newPrice,
            change24h: newChange,
            high24h: Math.max(p.high24h, newPrice),
            low24h: Math.min(p.low24h, newPrice)
          };
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Synchronize selectedPair
  useEffect(() => {
    const updated = pairs.find((p) => p.id === selectedPair.id);
    if (updated) setSelectedPair(updated);
  }, [pairs, selectedPair.id]);

  // Calculate live portfolio USD total for currentUser
  const portfolioUsdTotal = React.useMemo(() => {
    let total = 0;
    const priceMap: Record<string, number> = {
      USDT: 1.0,
      BTC: pairs.find((p) => p.baseAsset === 'BTC')?.price || 67000,
      ETH: pairs.find((p) => p.baseAsset === 'ETH')?.price || 3550,
      SOL: pairs.find((p) => p.baseAsset === 'SOL')?.price || 155,
      BNB: pairs.find((p) => p.baseAsset === 'BNB')?.price || 590,
      XRP: pairs.find((p) => p.baseAsset === 'XRP')?.price || 0.62
    };

    (Object.entries(currentUser.balances) as [string, { available: number; locked: number }][]).forEach(([asset, bal]) => {
      const price = priceMap[asset] || 1.0;
      total += (bal.available + bal.locked) * price;
    });

    return +total.toFixed(2);
  }, [currentUser.balances, pairs]);

  const availableUsdtTotal = currentUser.balances.USDT?.available || 0;

  // Helper to append immutable audit log
  const addAuditLog = (
    action: string,
    targetAccount: string,
    previousValue: string,
    newValue: string,
    reason: string
  ) => {
    const newLog: AuditLog = {
      id: `LOG-${Math.floor(10000 + Math.random() * 90000)}`,
      adminId: currentAdmin?.id || 'ADM-001',
      adminName: currentAdmin?.name || 'Alexander Sterling',
      role: currentAdmin?.role || 'Super Admin',
      action,
      targetAccount,
      previousValue,
      newValue,
      ipAddress: currentAdmin?.ipAddress || '10.240.0.1',
      timestamp: new Date().toISOString(),
      reason
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Helper to push in-app notification
  const pushNotification = (title: string, message: string, type: NotificationItem['type'] = 'system') => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      read: false,
      timestamp: 'Just now'
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Customer Deposit creation
  const submitDeposit = (asset: string, network: string, amount: number, txHash?: string) => {
    const hash = txHash || `0x${Math.random().toString(16).substring(2, 42)}`;
    const newDep: DepositRecord = {
      id: `DEP-${Math.floor(100000 + Math.random() * 900000)}`,
      userId: currentUser.id,
      userName: currentUser.fullName,
      asset,
      network,
      amount,
      status: 'pending',
      txHash: hash,
      timestamp: new Date().toISOString(),
      depositAddress: `BX${asset}${currentUser.id.replace('-', '')}vault`,
      confirmations: '1/3'
    };

    setDeposits((prev) => [newDep, ...prev]);
    pushNotification(
      'Deposit Initiated',
      `Deposit of ${amount} ${asset} via ${network} registered. Confirming on blockchain...`,
      'deposit'
    );
  };

  // Customer Withdrawal submission
  const submitWithdrawal = (
    asset: string,
    network: string,
    destination: string,
    amount: number
  ): boolean => {
    const currentBal = currentUser.balances[asset];
    if (!currentBal || currentBal.available < amount) {
      return false;
    }

    const fee = asset === 'USDT' ? 1.0 : asset === 'BTC' ? 0.0004 : 0.005;
    const netAmount = Math.max(0, amount - fee);

    // Lock funds in user balance
    setAllUsers((prev) =>
      prev.map((u) => {
        if (u.id === currentUser.id) {
          const userBal = u.balances[asset] || { available: 0, locked: 0 };
          return {
            ...u,
            balances: {
              ...u.balances,
              [asset]: {
                available: +(userBal.available - amount).toFixed(6),
                locked: +(userBal.locked + amount).toFixed(6)
              }
            }
          };
        }
        return u;
      })
    );

    // Update currentUser balance
    setCurrentUser((prev) => {
      const userBal = prev.balances[asset] || { available: 0, locked: 0 };
      return {
        ...prev,
        balances: {
          ...prev.balances,
          [asset]: {
            available: +(userBal.available - amount).toFixed(6),
            locked: +(userBal.locked + amount).toFixed(6)
          }
        }
      };
    });

    const newWithdrawal: WithdrawalRecord = {
      id: `WTH-${Math.floor(10000 + Math.random() * 90000)}`,
      userId: currentUser.id,
      userName: currentUser.fullName,
      asset,
      network,
      amount,
      fee,
      netAmount,
      destinationAddress: destination,
      status: 'pending',
      timestamp: new Date().toISOString(),
      reviewNote: 'Submitted to automated compliance engine'
    };

    setWithdrawals((prev) => [newWithdrawal, ...prev]);
    pushNotification(
      'Withdrawal Request Submitted',
      `Withdrawal of ${amount} ${asset} submitted. Pending compliance approval.`,
      'withdrawal'
    );
    return true;
  };

  // Admin approves withdrawal
  const approveWithdrawal = (id: string, note?: string) => {
    const record = withdrawals.find((w) => w.id === id);
    if (!record) return;

    // Release locked balance
    setAllUsers((prev) =>
      prev.map((u) => {
        if (u.id === record.userId) {
          const bal = u.balances[record.asset] || { available: 0, locked: 0 };
          return {
            ...u,
            balances: {
              ...u.balances,
              [record.asset]: {
                ...bal,
                locked: Math.max(0, +(bal.locked - record.amount).toFixed(6))
              }
            }
          };
        }
        return u;
      })
    );

    if (currentUser.id === record.userId) {
      setCurrentUser((prev) => {
        const bal = prev.balances[record.asset] || { available: 0, locked: 0 };
        return {
          ...prev,
          balances: {
            ...prev.balances,
            [record.asset]: {
              ...bal,
              locked: Math.max(0, +(bal.locked - record.amount).toFixed(6))
            }
          }
        };
      });
    }

    const txHash = `0x${Math.random().toString(16).substring(2, 42)}`;
    setWithdrawals((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              status: 'approved',
              txHash,
              reviewedBy: `${currentAdmin?.id} (${currentAdmin?.name})`,
              reviewNote: note || 'Approved by administrator'
            }
          : w
      )
    );

    addAuditLog(
      'WITHDRAWAL_APPROVAL',
      `${record.userId} (${record.userName})`,
      `Status: ${record.status} (${record.amount} ${record.asset})`,
      `Status: APPROVED (TxHash: ${txHash.slice(0, 10)}...)`,
      note || 'Compliance verification complete'
    );

    confetti({ particleCount: 30, spread: 50 });
  };

  // Admin rejects withdrawal
  const rejectWithdrawal = (id: string, reason: string) => {
    const record = withdrawals.find((w) => w.id === id);
    if (!record) return;

    // Return locked funds back to available
    setAllUsers((prev) =>
      prev.map((u) => {
        if (u.id === record.userId) {
          const bal = u.balances[record.asset] || { available: 0, locked: 0 };
          return {
            ...u,
            balances: {
              ...u.balances,
              [record.asset]: {
                available: +(bal.available + record.amount).toFixed(6),
                locked: Math.max(0, +(bal.locked - record.amount).toFixed(6))
              }
            }
          };
        }
        return u;
      })
    );

    if (currentUser.id === record.userId) {
      setCurrentUser((prev) => {
        const bal = prev.balances[record.asset] || { available: 0, locked: 0 };
        return {
          ...prev,
          balances: {
            ...prev.balances,
            [record.asset]: {
              available: +(bal.available + record.amount).toFixed(6),
              locked: Math.max(0, +(bal.locked - record.amount).toFixed(6))
            }
          }
        };
      });
    }

    setWithdrawals((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              status: 'rejected',
              reviewedBy: `${currentAdmin?.id} (${currentAdmin?.name})`,
              reviewNote: reason
            }
          : w
      )
    );

    addAuditLog(
      'WITHDRAWAL_REJECTED',
      `${record.userId} (${record.userName})`,
      `Status: ${record.status} (${record.amount} ${record.asset})`,
      'Status: REJECTED (Funds unlocked)',
      reason
    );
  };

  // Admin confirms deposit
  const confirmDeposit = (id: string) => {
    const record = deposits.find((d) => d.id === id);
    if (!record) return;

    // Credit user's available balance
    setAllUsers((prev) =>
      prev.map((u) => {
        if (u.id === record.userId) {
          const bal = u.balances[record.asset] || { available: 0, locked: 0 };
          return {
            ...u,
            balances: {
              ...u.balances,
              [record.asset]: {
                ...bal,
                available: +(bal.available + record.amount).toFixed(6)
              }
            }
          };
        }
        return u;
      })
    );

    if (currentUser.id === record.userId) {
      setCurrentUser((prev) => {
        const bal = prev.balances[record.asset] || { available: 0, locked: 0 };
        return {
          ...prev,
          balances: {
            ...prev.balances,
            [record.asset]: {
              ...bal,
              available: +(bal.available + record.amount).toFixed(6)
            }
          }
        };
      });
    }

    setDeposits((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'confirmed', confirmations: '24/24' } : d))
    );

    addAuditLog(
      'DEPOSIT_CONFIRMED',
      `${record.userId} (${record.userName})`,
      `Deposit ${record.id} status: ${record.status}`,
      `Deposit confirmed: +${record.amount} ${record.asset} credited`,
      'Manual on-chain mempool clearance validated'
    );
  };

  // Admin flags deposit
  const flagDeposit = (id: string, reason: string) => {
    setDeposits((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'flagged' } : d))
    );
    const dep = deposits.find((d) => d.id === id);
    addAuditLog(
      'DEPOSIT_FLAGGED',
      dep ? `${dep.userId} (${dep.userName})` : id,
      'Status: PENDING',
      'Status: FLAGGED',
      reason
    );
  };

  // Admin Manual Balance Adjustment
  const adjustUserBalance = (
    userId: string,
    asset: string,
    amount: number,
    isCredit: boolean,
    reason: string
  ) => {
    const targetUser = allUsers.find((u) => u.id === userId);
    if (!targetUser) return;

    const prevBal = targetUser.balances[asset]?.available || 0;
    const newBal = isCredit ? +(prevBal + amount).toFixed(6) : Math.max(0, +(prevBal - amount).toFixed(6));

    setAllUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const bal = u.balances[asset] || { available: 0, locked: 0 };
          return {
            ...u,
            balances: {
              ...u.balances,
              [asset]: {
                ...bal,
                available: newBal
              }
            }
          };
        }
        return u;
      })
    );

    if (currentUser.id === userId) {
      setCurrentUser((prev) => {
        const bal = prev.balances[asset] || { available: 0, locked: 0 };
        return {
          ...prev,
          balances: {
            ...prev.balances,
            [asset]: {
              ...bal,
              available: newBal
            }
          }
        };
      });
    }

    addAuditLog(
      'MANUAL_BALANCE_ADJUSTMENT',
      `${targetUser.id} (${targetUser.fullName})`,
      `${asset}: ${prevBal}`,
      `${asset}: ${newBal} (${isCredit ? '+' : '-'}${amount} ${asset})`,
      reason
    );
  };

  // Admin update user status (active / suspended)
  const updateUserStatus = (userId: string, status: 'active' | 'suspended') => {
    const targetUser = allUsers.find((u) => u.id === userId);
    if (!targetUser) return;

    setAllUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status } : u))
    );

    if (currentUser.id === userId) {
      setCurrentUser((prev) => ({ ...prev, status }));
    }

    addAuditLog(
      status === 'suspended' ? 'ACCOUNT_SUSPENSION' : 'ACCOUNT_RESTORED',
      `${targetUser.id} (${targetUser.fullName})`,
      `Status: ${targetUser.status}`,
      `Status: ${status}`,
      'Administrative policy enforcement'
    );
  };

  const addAdminNote = (userId: string, note: string) => {
    setAllUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          return {
            ...u,
            adminNotes: [note, ...(u.adminNotes || [])]
          };
        }
        return u;
      })
    );
    addAuditLog('ADMIN_NOTE_ADDED', userId, 'Notes count updated', 'New note appended', note);
  };

  // Admin Trading pair management
  const updatePairSettings = (pairId: string, updates: Partial<CryptoPair>) => {
    setPairs((prev) =>
      prev.map((p) => (p.id === pairId ? { ...p, ...updates } : p))
    );
    addAuditLog(
      'TRADING_CONFIG_UPDATE',
      `Pair: ${pairId}`,
      'Configuration parameters',
      JSON.stringify(updates),
      'Admin parameter update'
    );
  };

  const addCustomPair = (newPair: CryptoPair) => {
    setPairs((prev) => [newPair, ...prev]);
    addAuditLog(
      'NEW_TRADING_PAIR_LISTED',
      newPair.symbol,
      'Not Listed',
      `Listed with base: ${newPair.baseAsset}, quote: ${newPair.quoteAsset}`,
      'Governance listing approval'
    );
  };

  // Place Order
  const placeOrder = (orderData: Omit<OpenOrder, 'id' | 'time' | 'status' | 'filled'>): boolean => {
    const requiredUsdt = orderData.side === 'buy' ? orderData.total : 0;
    if (orderData.side === 'buy' && currentUser.balances.USDT.available < requiredUsdt) {
      return false;
    }

    const orderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: OpenOrder = {
      ...orderData,
      id: orderId,
      time: new Date().toLocaleTimeString(),
      status: 'open',
      filled: 0,
      fee: +(orderData.total * 0.0008).toFixed(4)
    };

    // If buy, lock the USDT
    if (orderData.side === 'buy') {
      setCurrentUser((prev) => ({
        ...prev,
        balances: {
          ...prev.balances,
          USDT: {
            available: +(prev.balances.USDT.available - orderData.total).toFixed(2),
            locked: +(prev.balances.USDT.locked + orderData.total).toFixed(2)
          }
        }
      }));
    }

    setOpenOrders((prev) => [newOrder, ...prev]);
    pushNotification(
      'Order Placed',
      `${orderData.side.toUpperCase()} ${orderData.amount} ${orderData.pair} placed successfully at $${orderData.price}`,
      'trade'
    );
    return true;
  };

  // Cancel Order
  const cancelOrder = (orderId: string) => {
    const order = openOrders.find((o) => o.id === orderId);
    if (!order) return;

    if (order.side === 'buy') {
      const remainingTotal = (order.amount - order.filled) * order.price;
      setCurrentUser((prev) => ({
        ...prev,
        balances: {
          ...prev.balances,
          USDT: {
            available: +(prev.balances.USDT.available + remainingTotal).toFixed(2),
            locked: Math.max(0, +(prev.balances.USDT.locked - remainingTotal).toFixed(2))
          }
        }
      }));
    }

    setOpenOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'cancelled' } : o))
    );
    pushNotification('Order Cancelled', `Order ${orderId} has been cancelled and funds unlocked.`, 'trade');
  };

  // Claim Reward
  const claimReward = (id: string) => {
    const reward = rewards.find((r) => r.id === id);
    if (!reward || reward.status !== 'available') return;

    setRewards((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'claimed' } : r))
    );

    // Credit user's USDT balance
    setCurrentUser((prev) => ({
      ...prev,
      balances: {
        ...prev.balances,
        USDT: {
          ...prev.balances.USDT,
          available: +(prev.balances.USDT.available + reward.amount).toFixed(2)
        }
      }
    }));

    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    pushNotification(
      'Reward Claimed',
      `+$${reward.amount} ${reward.asset} credited to your available balance!`,
      'reward'
    );
  };

  // Referral Data calculation
  const referralData: ReferralData = {
    referralCode: currentUser.referralCode,
    referralLink: `https://blockexchange.buzz/register?ref=${currentUser.referralCode}`,
    totalInvited: 18,
    activeTraders: 12,
    commissionRatePercent: 25,
    totalEarnedUsdt: 894.40,
    pendingCommissionsUsdt: 142.30,
    referralList: [
      { id: 'ref-1', username: 'crypto_knight', joinedDate: '2026-08-10', tradingVolume: 48200, commissionEarned: 120.50, status: 'active' },
      { id: 'ref-2', username: 'satoshigirl', joinedDate: '2026-08-14', tradingVolume: 89400, commissionEarned: 223.50, status: 'active' },
      { id: 'ref-3', username: 'london_whale', joinedDate: '2026-08-20', tradingVolume: 184000, commissionEarned: 460.00, status: 'active' },
      { id: 'ref-4', username: 'apex_trader99', joinedDate: '2026-09-01', tradingVolume: 36200, commissionEarned: 90.40, status: 'active' }
    ]
  };

  // Support tickets
  const createTicket = (
    category: SupportTicket['category'],
    priority: SupportTicket['priority'],
    subject: string,
    message: string
  ) => {
    const newId = `TCK-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTicket: SupportTicket = {
      id: newId,
      userId: currentUser.id,
      userName: currentUser.fullName,
      userEmail: currentUser.email,
      category,
      priority,
      subject,
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'user',
          senderName: currentUser.fullName,
          message,
          timestamp: new Date().toISOString()
        }
      ]
    };

    setTickets((prev) => [newTicket, ...prev]);
    setActiveTicketId(newId);
    pushNotification('Support Ticket Created', `Ticket ${newId} submitted. A VIP specialist will reply within 5 minutes.`, 'system');
  };

  const sendTicketMessage = (ticketId: string, message: string, sender: 'user' | 'admin' = 'user') => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === ticketId) {
          const newMsg = {
            id: `msg-${Date.now()}`,
            sender,
            senderName: sender === 'user' ? currentUser.fullName : currentAdmin?.name || 'BLOCKEXCHANGE Support',
            message,
            timestamp: new Date().toISOString()
          };
          return {
            ...t,
            updatedAt: new Date().toISOString(),
            status: sender === 'admin' ? 'waiting' : 'in_progress',
            messages: [...t.messages, newMsg]
          };
        }
        return t;
      })
    );
  };

  // Admin authentication handlers
  const loginAdmin = (email: string, pass: string, role: AdminRole = 'Super Admin'): boolean => {
    // Check credentials (admin@blockexchange.buzz or any admin email)
    if (email && pass.length >= 6) {
      const admin = INITIAL_ADMIN_USERS.find((a) => a.email.toLowerCase() === email.toLowerCase()) || {
        id: 'ADM-001',
        name: 'Alexander Sterling',
        email: email,
        role: role,
        permissions: ['all'],
        lastLogin: new Date().toISOString(),
        ipAddress: '127.0.0.1 (Secure Console)',
        twoFactorEnabled: true
      };

      setCurrentAdmin(admin);
      setIsAdminAuthenticated(true);
      localStorage.setItem('bx_admin_auth', 'true');
      localStorage.setItem('bx_admin_user', JSON.stringify(admin));
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    localStorage.removeItem('bx_admin_auth');
    setPlatformMode('customer');
  };

  const switchAdminRole = (role: AdminRole) => {
    if (currentAdmin) {
      const updated = { ...currentAdmin, role };
      setCurrentAdmin(updated);
      localStorage.setItem('bx_admin_user', JSON.stringify(updated));
    }
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Sessions
  const terminateSession = (sessionId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    pushNotification('Security Session Terminated', 'Remote session was successfully terminated.', 'security');
  };

  const logoutAllSessions = () => {
    setSessions((prev) => prev.filter((s) => s.isCurrent));
    pushNotification('All Remote Sessions Logged Out', 'All active sessions on other devices have been invalidated.', 'security');
  };

  return (
    <PlatformContext.Provider
      value={{
        platformMode,
        setPlatformMode,
        customerView,
        setCustomerView,
        adminTab,
        setAdminTab,
        currentUser,
        setCurrentUser,
        allUsers,
        setAllUsers,
        currentAdmin,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        switchAdminRole,
        authModalOpen,
        setAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        depositModalOpen,
        setDepositModalOpen,
        withdrawModalOpen,
        setWithdrawModalOpen,
        transferModalOpen,
        setTransferModalOpen,
        notificationsOpen,
        setNotificationsOpen,
        pairs,
        setPairs,
        selectedPair,
        setSelectedPair,
        openOrders,
        placeOrder,
        cancelOrder,
        deposits,
        withdrawals,
        submitDeposit,
        submitWithdrawal,
        approveWithdrawal,
        rejectWithdrawal,
        confirmDeposit,
        flagDeposit,
        adjustUserBalance,
        updateUserStatus,
        addAdminNote,
        updatePairSettings,
        addCustomPair,
        rewards,
        claimReward,
        referralData,
        tickets,
        activeTicketId,
        setActiveTicketId,
        createTicket,
        sendTicketMessage,
        auditLogs,
        addAuditLog,
        notifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        pushNotification,
        sessions,
        terminateSession,
        logoutAllSessions,
        portfolioUsdTotal,
        availableUsdtTotal
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export const usePlatform = () => {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error('usePlatform must be used within a PlatformProvider');
  }
  return context;
};
