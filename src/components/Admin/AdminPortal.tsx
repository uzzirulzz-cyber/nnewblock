import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  ArrowDownLeft,
  ArrowUpRight,
  Scale,
  Zap,
  Gift,
  ShieldCheck,
  FileText,
  Lock,
  LogOut,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Download,
  Plus,
  Edit,
  ExternalLink,
  ChevronDown,
  Terminal,
  Activity,
  DollarSign
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { AdminTab, AdminRole, CryptoPair } from '../../types';
import { BlockExchangeLogo } from '../BlockExchangeLogo';

export const AdminPortal: React.FC = () => {
  const {
    adminTab,
    setAdminTab,
    currentAdmin,
    logoutAdmin,
    switchAdminRole,
    setPlatformMode,
    allUsers,
    updateUserStatus,
    addAdminNote,
    deposits,
    confirmDeposit,
    flagDeposit,
    withdrawals,
    approveWithdrawal,
    rejectWithdrawal,
    adjustUserBalance,
    pairs,
    updatePairSettings,
    addCustomPair,
    rewards,
    auditLogs,
    pushNotification
  } = usePlatform();

  // Sub-states for Admin Modals & Forms
  const [selectedUserForNotes, setSelectedUserForNotes] = useState<string | null>(null);
  const [adminNoteInput, setAdminNoteInput] = useState('');

  // Balance adjustment states
  const [adjUserId, setAdjUserId] = useState(allUsers[0]?.id || '');
  const [adjAsset, setAdjAsset] = useState('USDT');
  const [adjAmount, setAdjAmount] = useState('500');
  const [adjIsCredit, setAdjIsCredit] = useState(true);
  const [adjReason, setAdjReason] = useState('VIP high-volume promotional credit');

  // Withdrawal action states
  const [reviewWithdrawalId, setReviewWithdrawalId] = useState<string | null>(null);
  const [withdrawalAction, setWithdrawalAction] = useState<'approve' | 'reject' | null>(null);
  const [reviewNote, setReviewNote] = useState('');

  // New pair creation state
  const [showNewPairModal, setShowNewPairModal] = useState(false);
  const [newPairSymbol, setNewPairSymbol] = useState('ADA/USDT');
  const [newPairBase, setNewPairBase] = useState('ADA');
  const [newPairPrice, setNewPairPrice] = useState('0.45');

  // Users search
  const [userSearch, setUserSearch] = useState('');
  const [auditSearch, setAuditSearch] = useState('');

  const adminRoles: AdminRole[] = [
    'Super Admin',
    'Finance Admin',
    'Compliance Admin',
    'Trading Admin',
    'Operations Admin',
    'Support Admin',
    'Read-Only Admin'
  ];

  const pendingWithdrawalsCount = withdrawals.filter((w) => w.status === 'pending' || w.status === 'under_review').length;
  const pendingDepositsCount = deposits.filter((d) => d.status === 'pending').length;

  const handleExecuteAdjustment = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(adjAmount);
    if (!num || num <= 0 || !adjUserId) return;

    adjustUserBalance(adjUserId, adjAsset, num, adjIsCredit, adjReason);
    pushNotification('Balance Adjusted', `${adjIsCredit ? '+' : '-'}${num} ${adjAsset} applied to ${adjUserId}.`, 'security');
    setAdjAmount('');
  };

  const handleWithdrawalReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewWithdrawalId || !withdrawalAction) return;

    if (withdrawalAction === 'approve') {
      approveWithdrawal(reviewWithdrawalId, reviewNote || 'Approved via Super Admin multi-sig signoff');
      pushNotification('Withdrawal Approved', `Withdrawal ${reviewWithdrawalId} marked approved.`, 'withdrawal');
    } else {
      rejectWithdrawal(reviewWithdrawalId, reviewNote || 'Rejected due to compliance inquiry');
      pushNotification('Withdrawal Rejected', `Withdrawal ${reviewWithdrawalId} rejected; funds returned.`, 'withdrawal');
    }

    setReviewWithdrawalId(null);
    setWithdrawalAction(null);
    setReviewNote('');
  };

  const handleAddNewPairSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(newPairPrice) || 1.0;
    const newPair: CryptoPair = {
      id: newPairSymbol.toLowerCase().replace('/', '-'),
      symbol: newPairSymbol.toUpperCase(),
      baseAsset: newPairBase.toUpperCase(),
      quoteAsset: 'USDT',
      name: `${newPairBase.toUpperCase()} Protocol`,
      price: p,
      change24h: 1.5,
      high24h: p * 1.05,
      low24h: p * 0.95,
      volume24h: 150000,
      volumeQuote: '$1.2M',
      marketCap: '$2.5B',
      sparkline: [p * 0.96, p * 0.98, p, p * 1.02, p],
      iconBg: '#0075FF',
      iconColor: '#FFFFFF',
      status: 'active'
    };
    addCustomPair(newPair);
    setShowNewPairModal(false);
    pushNotification('Market Listed', `${newPair.symbol} has been listed on the spot exchange.`, 'system');
  };

  const exportAuditCSV = () => {
    const headers = ['Log ID', 'Admin ID', 'Admin Name', 'Role', 'Action', 'Target Account', 'Previous Value', 'New Value', 'IP Address', 'Timestamp', 'Reason'];
    const rows = auditLogs.map((l) => [
      l.id,
      l.adminId,
      `"${l.adminName}"`,
      l.role,
      l.action,
      `"${l.targetAccount}"`,
      `"${l.previousValue}"`,
      `"${l.newValue}"`,
      l.ipAddress,
      l.timestamp,
      `"${l.reason}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `blockexchange_audit_trail_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredUsers = allUsers.filter((u) => {
    const q = userSearch.toLowerCase();
    return u.id.toLowerCase().includes(q) || u.fullName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  const filteredAudit = auditLogs.filter((l) => {
    const q = auditSearch.toLowerCase();
    return l.id.toLowerCase().includes(q) || l.action.toLowerCase().includes(q) || l.targetAccount.toLowerCase().includes(q) || l.adminName.toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-[#03050E] text-slate-100 flex flex-col select-none">
      {/* Top Security Header */}
      <header className="sticky top-0 z-40 bg-[#060918]/95 backdrop-blur-md border-b border-[#141E45] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <BlockExchangeLogo size="sm" showTagline={false} />
          <div className="h-5 w-[1px] bg-[#1A2552]" />
          <div className="flex items-center space-x-2">
            <span className="text-xs font-black tracking-wider text-[#FFD700] uppercase">
              Admin Portal
            </span>
            <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-red-500/20 text-red-400 border border-red-500/40">
              CLUSTER PROD-01
            </span>
          </div>
        </div>

        {/* Admin Profile & Role Selector */}
        <div className="flex items-center space-x-3">
          {/* Role switcher for rapid RBAC testing */}
          <div className="hidden md:flex items-center space-x-1.5 text-xs text-slate-400 bg-[#040612] px-3 py-1.5 rounded-xl border border-[#16204E]">
            <span className="text-[11px]">Role:</span>
            <select
              value={currentAdmin?.role || 'Super Admin'}
              onChange={(e) => switchAdminRole(e.target.value as AdminRole)}
              className="bg-transparent text-white font-bold text-xs focus:outline-none cursor-pointer"
            >
              {adminRoles.map((r) => (
                <option key={r} value={r} className="bg-[#090E26] text-white">
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-[#FFD700]/20 border border-[#FFD700] flex items-center justify-center text-[#FFD700] font-bold text-xs">
              {currentAdmin?.name.slice(0, 2).toUpperCase() || 'SA'}
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <div className="text-xs font-bold text-white">{currentAdmin?.name}</div>
              <div className="text-[10px] text-slate-400 font-mono">{currentAdmin?.id}</div>
            </div>
          </div>

          <div className="h-5 w-[1px] bg-[#1A2552]" />

          {/* Exit to Customer Platform */}
          <button
            onClick={() => setPlatformMode('customer')}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 hover:text-white text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit to Customer App</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row max-w-[1720px] w-full mx-auto p-4 sm:p-6 gap-6">
        {/* Enterprise Sidebar */}
        <aside className="w-full md:w-64 shrink-0 space-y-1 bg-[#060A1D] border border-[#141E45] rounded-3xl p-3 h-fit">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3 py-2">
            Control Center
          </div>

          {[
            { id: 'overview' as const, label: 'Executive Overview', icon: LayoutDashboard },
            { id: 'users' as const, label: 'User Management', icon: Users, badge: allUsers.length },
            { id: 'deposits' as const, label: 'Deposit Queue', icon: ArrowDownLeft, badge: pendingDepositsCount },
            { id: 'withdrawals' as const, label: 'Withdrawal Approvals', icon: ArrowUpRight, badge: pendingWithdrawalsCount, badgeColor: 'bg-red-500' },
            { id: 'balances' as const, label: 'Balance Adjustments', icon: Scale },
            { id: 'trading' as const, label: 'Trading Admin', icon: Zap },
            { id: 'rewards' as const, label: 'Rewards & Campaigns', icon: Gift },
            { id: 'compliance' as const, label: 'Compliance & Audit', icon: ShieldCheck, badge: auditLogs.length },
            { id: 'reports' as const, label: 'Reports & Export', icon: FileText }
          ].map((item) => {
            const Icon = item.icon;
            const isActive = adminTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setAdminTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FFD700]/20 to-[#B47B09]/20 text-[#FFD700] border border-[#FFD700]/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#FFD700]' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono text-white ${
                      item.badgeColor || 'bg-[#0075FF]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Dynamic Admin Workspace */}
        <main className="flex-1 min-w-0 space-y-6">
          {/* ================================================================
              TAB 1: EXECUTIVE OVERVIEW
             ================================================================ */}
          {adminTab === 'overview' && (
            <div className="space-y-6">
              {/* Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-2">
                  <div className="text-xs text-slate-400 font-semibold">Registered Traders</div>
                  <div className="text-3xl font-black font-mono text-white">{allUsers.length} Users</div>
                  <div className="text-xs text-[#00FF88] flex items-center space-x-1">
                    <span>{allUsers.filter((u) => u.status === 'active').length} Active</span>
                    <span>•</span>
                    <span className="text-red-400">{allUsers.filter((u) => u.status === 'suspended').length} Suspended</span>
                  </div>
                </div>

                <div className="p-5 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-2">
                  <div className="text-xs text-slate-400 font-semibold">Pending Withdrawals</div>
                  <div className="text-3xl font-black font-mono text-red-400">
                    {pendingWithdrawalsCount} Requests
                  </div>
                  <button
                    onClick={() => setAdminTab('withdrawals')}
                    className="text-xs text-[#00A3FF] hover:underline"
                  >
                    Review Queue & Sign Off →
                  </button>
                </div>

                <div className="p-5 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-2">
                  <div className="text-xs text-slate-400 font-semibold">24H Platform Volume</div>
                  <div className="text-3xl font-black font-mono text-white">$124.8M</div>
                  <div className="text-xs text-[#00FF88]">+$62,400 Trading Fees Collected</div>
                </div>

                <div className="p-5 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-2">
                  <div className="text-xs text-slate-400 font-semibold">Security Health</div>
                  <div className="text-3xl font-black font-mono text-[#00FF88]">SECURE</div>
                  <div className="text-xs text-slate-400">AML Automated Scoring Active</div>
                </div>
              </div>

              {/* Quick Actions Deck */}
              <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
                <h3 className="text-base font-bold text-white">Super Admin Command Center</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => setAdminTab('withdrawals')}
                    className="p-4 rounded-2xl bg-[#050714] border border-[#1A2552] hover:border-[#0075FF] text-left transition-all cursor-pointer group"
                  >
                    <ArrowUpRight className="w-5 h-5 text-red-400 mb-2" />
                    <div className="text-xs font-bold text-white group-hover:text-[#00E5FF]">
                      Process Withdrawals ({pendingWithdrawalsCount})
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">Multi-sig validation & payout dispatch</div>
                  </button>

                  <button
                    onClick={() => setAdminTab('balances')}
                    className="p-4 rounded-2xl bg-[#050714] border border-[#1A2552] hover:border-[#0075FF] text-left transition-all cursor-pointer group"
                  >
                    <Scale className="w-5 h-5 text-[#FFD700] mb-2" />
                    <div className="text-xs font-bold text-white group-hover:text-[#FFD700]">
                      Manual Ledger Adjustment
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">Credit/debit customer vaults with audit logging</div>
                  </button>

                  <button
                    onClick={() => setAdminTab('compliance')}
                    className="p-4 rounded-2xl bg-[#050714] border border-[#1A2552] hover:border-[#0075FF] text-left transition-all cursor-pointer group"
                  >
                    <ShieldCheck className="w-5 h-5 text-[#00FF88] mb-2" />
                    <div className="text-xs font-bold text-white group-hover:text-[#00FF88]">
                      Audit Trail ({auditLogs.length} Records)
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">Immutable administrative chronological log</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 2: USER MANAGEMENT
             ================================================================ */}
          {adminTab === 'users' && (
            <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white">Registered Customer Accounts</h3>
                  <p className="text-xs text-slate-400">Search users, audit balances, and enforce account suspension</p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search name, email, ID..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#040612] border border-[#18234D] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#141C3E] text-slate-400 font-semibold">
                      <th className="pb-3">User</th>
                      <th className="pb-3">Country</th>
                      <th className="pb-3">KYC Tier</th>
                      <th className="pb-3 text-right">USDT Available</th>
                      <th className="pb-3 text-right">BTC Available</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101738]">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5">
                          <div className="flex items-center space-x-2.5">
                            <img
                              src={user.avatar}
                              alt={user.fullName}
                              className="w-8 h-8 rounded-full object-cover border border-[#1A2552]"
                            />
                            <div>
                              <div className="font-bold text-white">{user.fullName}</div>
                              <div className="text-[10px] text-slate-400 font-mono">
                                {user.id} • {user.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 text-slate-300">{user.country}</td>
                        <td className="py-3.5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-[#0075FF]/20 text-[#00E5FF]">
                            {user.kycLevel}
                          </span>
                        </td>
                        <td className="py-3.5 text-right font-mono text-white font-bold">
                          ${user.balances.USDT?.available.toLocaleString(undefined, { minimumFractionDigits: 2 }) || '0.00'}
                        </td>
                        <td className="py-3.5 text-right font-mono text-slate-300">
                          {user.balances.BTC?.available || '0.00'} BTC
                        </td>
                        <td className="py-3.5">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                              user.status === 'active'
                                ? 'bg-[#00FF88]/20 text-[#00FF88]'
                                : 'bg-red-500/20 text-red-400'
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right space-x-1.5">
                          {user.status === 'active' ? (
                            <button
                              onClick={() => updateUserStatus(user.id, 'suspended')}
                              className="px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-400 font-bold text-[11px] transition-colors cursor-pointer"
                            >
                              Suspend
                            </button>
                          ) : (
                            <button
                              onClick={() => updateUserStatus(user.id, 'active')}
                              className="px-2.5 py-1 rounded-lg bg-[#00FF88]/15 hover:bg-[#00FF88]/25 text-[#00FF88] font-bold text-[11px] transition-colors cursor-pointer"
                            >
                              Restore
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setAdjUserId(user.id);
                              setAdminTab('balances');
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#FFD700]/15 hover:bg-[#FFD700]/25 text-[#FFD700] font-bold text-[11px] transition-colors cursor-pointer"
                          >
                            Adjust Bal
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 3: DEPOSIT VERIFICATION QUEUE
             ================================================================ */}
          {adminTab === 'deposits' && (
            <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Custodial Inbound Deposits</h3>
                  <p className="text-xs text-slate-400">Validate on-chain confirmations and credit balances</p>
                </div>
                <span className="text-xs font-mono text-slate-400">{deposits.length} Records</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#141C3E] text-slate-400 font-semibold">
                      <th className="pb-3">Deposit ID</th>
                      <th className="pb-3">User</th>
                      <th className="pb-3">Asset</th>
                      <th className="pb-3">Network</th>
                      <th className="pb-3 text-right">Amount</th>
                      <th className="pb-3">Confirmations</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Verification Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101738]">
                    {deposits.map((dep) => (
                      <tr key={dep.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5 font-mono text-slate-400 font-bold">{dep.id}</td>
                        <td className="py-3.5">
                          <div className="font-bold text-white">{dep.userName}</div>
                          <div className="text-[10px] text-slate-500 font-mono">{dep.userId}</div>
                        </td>
                        <td className="py-3.5 font-bold text-white">{dep.asset}</td>
                        <td className="py-3.5 text-slate-400">{dep.network}</td>
                        <td className="py-3.5 text-right font-mono text-[#00FF88] font-bold">
                          +{dep.amount} {dep.asset}
                        </td>
                        <td className="py-3.5 font-mono text-slate-400">{dep.confirmations || '24/24'}</td>
                        <td className="py-3.5">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              dep.status === 'confirmed'
                                ? 'bg-[#00FF88]/20 text-[#00FF88]'
                                : dep.status === 'flagged'
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {dep.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3.5 text-right space-x-1.5">
                          {dep.status === 'pending' && (
                            <>
                              <button
                                onClick={() => confirmDeposit(dep.id)}
                                className="px-3 py-1 rounded-lg bg-[#00FF88]/15 hover:bg-[#00FF88]/25 text-[#00FF88] font-bold text-[11px] transition-colors cursor-pointer"
                              >
                                Confirm & Credit
                              </button>
                              <button
                                onClick={() => flagDeposit(dep.id, 'Flagged by compliance')}
                                className="px-3 py-1 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-400 font-bold text-[11px] transition-colors cursor-pointer"
                              >
                                Flag
                              </button>
                            </>
                          )}
                          {dep.status === 'confirmed' && (
                            <span className="text-slate-500 font-mono text-[11px]">Credited</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 4: WITHDRAWAL APPROVAL QUEUE
             ================================================================ */}
          {adminTab === 'withdrawals' && (
            <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Withdrawal Approval Queue</h3>
                  <p className="text-xs text-slate-400">Enforce multi-signature signoffs and verify destination addresses</p>
                </div>
                <span className="text-xs font-mono text-red-400 font-bold">
                  {pendingWithdrawalsCount} Pending Review
                </span>
              </div>

              {/* Review Modal Form (if opened) */}
              {reviewWithdrawalId && withdrawalAction && (
                <div className="p-4 rounded-2xl bg-[#060818] border border-[#0075FF] space-y-3 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase">
                      Confirm {withdrawalAction.toUpperCase()} for Withdrawal {reviewWithdrawalId}
                    </span>
                    <button
                      onClick={() => {
                        setReviewWithdrawalId(null);
                        setWithdrawalAction(null);
                      }}
                      className="text-slate-400 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleWithdrawalReviewSubmit} className="space-y-3">
                    <input
                      type="text"
                      required
                      value={reviewNote}
                      onChange={(e) => setReviewNote(e.target.value)}
                      placeholder="Enter administrator compliance note / justification..."
                      className="w-full px-3 py-2 rounded-xl bg-[#03050F] border border-[#192452] text-xs text-white focus:outline-none focus:border-[#0075FF]"
                    />
                    <div className="flex justify-end space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          setReviewWithdrawalId(null);
                          setWithdrawalAction(null);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-white/5 text-xs text-slate-300"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className={`px-4 py-1.5 rounded-xl text-xs font-bold text-white ${
                          withdrawalAction === 'approve'
                            ? 'bg-[#00FF88] text-black font-extrabold'
                            : 'bg-red-500'
                        }`}
                      >
                        Confirm {withdrawalAction === 'approve' ? 'Approval' : 'Rejection'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#141C3E] text-slate-400 font-semibold">
                      <th className="pb-3">Withdrawal ID</th>
                      <th className="pb-3">User</th>
                      <th className="pb-3">Asset</th>
                      <th className="pb-3">Network</th>
                      <th className="pb-3 text-right">Amount</th>
                      <th className="pb-3">Destination</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Signoff Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101738]">
                    {withdrawals.map((wth) => (
                      <tr key={wth.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5 font-mono text-slate-400 font-bold">{wth.id}</td>
                        <td className="py-3.5">
                          <div className="font-bold text-white">{wth.userName}</div>
                          <div className="text-[10px] text-slate-500 font-mono">{wth.userId}</div>
                        </td>
                        <td className="py-3.5 font-bold text-white">{wth.asset}</td>
                        <td className="py-3.5 text-slate-400">{wth.network}</td>
                        <td className="py-3.5 text-right font-mono text-red-400 font-bold">
                          -{wth.amount} {wth.asset}
                        </td>
                        <td className="py-3.5 font-mono text-slate-400 max-w-[120px] truncate">
                          {wth.destinationAddress}
                        </td>
                        <td className="py-3.5">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              wth.status === 'approved' || wth.status === 'completed'
                                ? 'bg-[#00FF88]/20 text-[#00FF88]'
                                : wth.status === 'rejected'
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {wth.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3.5 text-right space-x-1.5">
                          {wth.status === 'pending' || wth.status === 'under_review' ? (
                            <>
                              <button
                                onClick={() => {
                                  setReviewWithdrawalId(wth.id);
                                  setWithdrawalAction('approve');
                                }}
                                className="px-3 py-1 rounded-lg bg-[#00FF88]/15 hover:bg-[#00FF88]/25 text-[#00FF88] font-bold text-[11px] transition-colors cursor-pointer"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => {
                                  setReviewWithdrawalId(wth.id);
                                  setWithdrawalAction('reject');
                                }}
                                className="px-3 py-1 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-400 font-bold text-[11px] transition-colors cursor-pointer"
                              >
                                Reject
                              </button>
                            </>
                          ) : (
                            <span className="text-slate-500 font-mono text-[11px]">Finalized</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 5: MANUAL BALANCE ADJUSTMENT
             ================================================================ */}
          {adminTab === 'balances' && (
            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white">Manual Balance Adjustment Tool</h3>
                  <p className="text-xs text-slate-400">Credit or debit customer custodial balances with mandatory compliance audit logging</p>
                </div>

                <form onSubmit={handleExecuteAdjustment} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Target Account</label>
                    <select
                      value={adjUserId}
                      onChange={(e) => setAdjUserId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#040612] border border-[#18234D] text-xs text-white focus:outline-none focus:border-[#FFD700]"
                    >
                      {allUsers.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.fullName} ({u.id})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Asset</label>
                    <select
                      value={adjAsset}
                      onChange={(e) => setAdjAsset(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#040612] border border-[#18234D] text-xs text-white focus:outline-none focus:border-[#FFD700]"
                    >
                      {['USDT', 'BTC', 'ETH', 'SOL', 'BNB', 'XRP'].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Direction</label>
                    <div className="grid grid-cols-2 gap-1">
                      <button
                        type="button"
                        onClick={() => setAdjIsCredit(true)}
                        className={`py-2 rounded-lg text-xs font-bold transition-all ${
                          adjIsCredit ? 'bg-[#00FF88] text-black font-extrabold' : 'bg-[#040612] text-slate-400'
                        }`}
                      >
                        + Credit
                      </button>
                      <button
                        type="button"
                        onClick={() => setAdjIsCredit(false)}
                        className={`py-2 rounded-lg text-xs font-bold transition-all ${
                          !adjIsCredit ? 'bg-red-500 text-white font-extrabold' : 'bg-[#040612] text-slate-400'
                        }`}
                      >
                        - Debit
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Amount</label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={adjAmount}
                      onChange={(e) => setAdjAmount(e.target.value)}
                      placeholder="500"
                      className="w-full px-3 py-2 rounded-xl bg-[#040612] border border-[#18234D] text-xs font-mono text-white focus:outline-none focus:border-[#FFD700]"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-5">
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Compliance Reason & Note</label>
                    <input
                      type="text"
                      required
                      value={adjReason}
                      onChange={(e) => setAdjReason(e.target.value)}
                      placeholder="e.g. VIP rewards settlement or dispute correction"
                      className="w-full px-3 py-2 rounded-xl bg-[#040612] border border-[#18234D] text-xs text-white focus:outline-none focus:border-[#FFD700]"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-5 pt-1">
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#E5A800] hover:brightness-110 text-black font-black text-xs shadow-lg shadow-[#FFD700]/20 transition-all cursor-pointer"
                    >
                      Execute Ledger Adjustment & Create Audit Record
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 6: TRADING ADMINISTRATION
             ================================================================ */}
          {adminTab === 'trading' && (
            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-white">Spot Trading Markets Administration</h3>
                    <p className="text-xs text-slate-400">Configure market status, maker/taker fees, and list new crypto pairs</p>
                  </div>
                  <button
                    onClick={() => setShowNewPairModal(true)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0075FF] to-[#00C2FF] hover:brightness-110 text-white font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>List New Trading Pair</span>
                  </button>
                </div>

                {/* New Pair Modal */}
                {showNewPairModal && (
                  <div className="p-4 rounded-2xl bg-[#050714] border border-[#0075FF] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">List New Spot Trading Pair</span>
                      <button onClick={() => setShowNewPairModal(false)} className="text-slate-400 hover:text-white">✕</button>
                    </div>
                    <form onSubmit={handleAddNewPairSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Symbol (e.g. ADA/USDT)</label>
                        <input
                          type="text"
                          required
                          value={newPairSymbol}
                          onChange={(e) => setNewPairSymbol(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-[#080C22] border border-[#18234D] text-xs font-mono text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Base Asset (e.g. ADA)</label>
                        <input
                          type="text"
                          required
                          value={newPairBase}
                          onChange={(e) => setNewPairBase(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-[#080C22] border border-[#18234D] text-xs font-mono text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Initial Price ($)</label>
                        <input
                          type="number"
                          step="any"
                          required
                          value={newPairPrice}
                          onChange={(e) => setNewPairPrice(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-[#080C22] border border-[#18234D] text-xs font-mono text-white"
                        />
                      </div>
                      <div className="flex items-end">
                        <button
                          type="submit"
                          className="w-full py-2 rounded-lg bg-[#0075FF] text-white font-bold text-xs"
                        >
                          Confirm Listing
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#141C3E] text-slate-400 font-semibold">
                        <th className="pb-3">Market Symbol</th>
                        <th className="pb-3 text-right">Price</th>
                        <th className="pb-3 text-right">Maker Fee</th>
                        <th className="pb-3 text-right">Taker Fee</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 text-right">Toggle State</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#101738]">
                      {pairs.map((pair) => (
                        <tr key={pair.id} className="hover:bg-white/[0.02] transition-colors">
                          <td className="py-3.5 font-bold text-white">{pair.symbol}</td>
                          <td className="py-3.5 text-right font-mono text-white">${pair.price}</td>
                          <td className="py-3.5 text-right font-mono text-slate-300">0.05%</td>
                          <td className="py-3.5 text-right font-mono text-slate-300">0.08%</td>
                          <td className="py-3.5">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                                pair.status !== 'maintenance' && pair.status !== 'disabled'
                                  ? 'bg-[#00FF88]/20 text-[#00FF88]'
                                  : 'bg-amber-500/20 text-amber-400'
                              }`}
                            >
                              {pair.status || 'ACTIVE'}
                            </span>
                          </td>
                          <td className="py-3.5 text-right space-x-1.5">
                            <button
                              onClick={() =>
                                updatePairSettings(pair.id, {
                                  status: pair.status === 'maintenance' ? 'active' : 'maintenance'
                                })
                              }
                              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-[11px] transition-colors cursor-pointer"
                            >
                              {pair.status === 'maintenance' ? 'Resume Market' : 'Set Maintenance'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 7: REWARDS & CAMPAIGNS
             ================================================================ */}
          {adminTab === 'rewards' && (
            <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Rewards, Rebates & Affiliate Settings</h3>
                  <p className="text-xs text-slate-400">Institutional VIP cashback schedules and promotional referral tiers</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#050714] border border-[#141C3E] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Tier 2 Affiliate Commission</span>
                    <span className="text-xs font-mono font-bold text-[#00FF88]">25.0%</span>
                  </div>
                  <p className="text-xs text-slate-400">Standard commission kickback paid on spot trading taker fees.</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#050714] border border-[#141C3E] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Maker Fee Volume Rebate</span>
                    <span className="text-xs font-mono font-bold text-[#FFD700]">0.02%</span>
                  </div>
                  <p className="text-xs text-slate-400">Paid to institutional high-frequency market maker accounts monthly.</p>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 8: COMPLIANCE & AUDIT LOGS
             ================================================================ */}
          {adminTab === 'compliance' && (
            <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white">Cryptographic Administrative Audit Trail</h3>
                  <p className="text-xs text-slate-400">Immutable chronological append-only records of all supervisor actions</p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={exportAuditCSV}
                    className="px-3.5 py-1.5 rounded-xl bg-[#FFD700]/15 hover:bg-[#FFD700]/25 text-[#FFD700] border border-[#FFD700]/40 text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Audit Log (CSV)</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#141C3E] text-slate-400 font-semibold">
                      <th className="pb-3">Log ID</th>
                      <th className="pb-3">Admin</th>
                      <th className="pb-3">Action</th>
                      <th className="pb-3">Target</th>
                      <th className="pb-3">Previous State</th>
                      <th className="pb-3">New State</th>
                      <th className="pb-3">Timestamp</th>
                      <th className="pb-3">Reason</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101738]">
                    {filteredAudit.map((log) => (
                      <tr key={log.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3 font-mono text-slate-400 font-bold">{log.id}</td>
                        <td className="py-3">
                          <span className="font-bold text-white">{log.adminName}</span>
                          <div className="text-[10px] text-slate-400">{log.role}</div>
                        </td>
                        <td className="py-3 font-mono text-[#00E5FF] font-bold">{log.action}</td>
                        <td className="py-3 text-slate-300 max-w-[120px] truncate">{log.targetAccount}</td>
                        <td className="py-3 text-slate-400 max-w-[120px] truncate">{log.previousValue}</td>
                        <td className="py-3 font-semibold text-[#00FF88] max-w-[140px] truncate">
                          {log.newValue}
                        </td>
                        <td className="py-3 text-slate-500 font-mono text-[10px]">
                          {new Date(log.timestamp).toLocaleString()}
                        </td>
                        <td className="py-3 text-slate-400 max-w-[140px] truncate">{log.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 9: REPORTS & EXPORT
             ================================================================ */}
          {adminTab === 'reports' && (
            <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
              <div>
                <h3 className="text-base font-bold text-white">System Reports & Financial Data Export</h3>
                <p className="text-xs text-slate-400">Generate real-time verifiable CSV ledgers for regulatory compliance</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-[#050714] border border-[#141C3E] space-y-3">
                  <h4 className="text-xs font-bold text-white">Registered Users Roster</h4>
                  <p className="text-[11px] text-slate-400">Includes KYC status, emails, registration dates, and balances.</p>
                  <button
                    onClick={() => {
                      const headers = ['User ID', 'Full Name', 'Email', 'Country', 'Status'];
                      const rows = allUsers.map((u) => [u.id, `"${u.fullName}"`, u.email, u.country, u.status]);
                      const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
                      const a = document.createElement('a');
                      a.href = encodeURI(csv);
                      a.download = `blockexchange_users_${Date.now()}.csv`;
                      a.click();
                    }}
                    className="w-full py-2 rounded-xl bg-[#0075FF]/20 hover:bg-[#0075FF]/30 text-[#00E5FF] text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Users CSV</span>
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-[#050714] border border-[#141C3E] space-y-3">
                  <h4 className="text-xs font-bold text-white">Audit & Compliance Trail</h4>
                  <p className="text-[11px] text-slate-400">Complete record of every supervisor action with IP & timestamps.</p>
                  <button
                    onClick={exportAuditCSV}
                    className="w-full py-2 rounded-xl bg-[#FFD700]/20 hover:bg-[#FFD700]/30 text-[#FFD700] text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Audit Log CSV</span>
                  </button>
                </div>

                <div className="p-5 rounded-2xl bg-[#050714] border border-[#141C3E] space-y-3">
                  <h4 className="text-xs font-bold text-white">Deposits & Withdrawals Ledger</h4>
                  <p className="text-[11px] text-slate-400">Combined custodial flow for monthly financial reconciliation.</p>
                  <button
                    onClick={() => {
                      const headers = ['ID', 'Type', 'User', 'Asset', 'Amount', 'Status'];
                      const rows = [
                        ...deposits.map((d) => [d.id, 'DEPOSIT', `"${d.userName}"`, d.asset, d.amount, d.status]),
                        ...withdrawals.map((w) => [w.id, 'WITHDRAWAL', `"${w.userName}"`, w.asset, w.amount, w.status])
                      ];
                      const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
                      const a = document.createElement('a');
                      a.href = encodeURI(csv);
                      a.download = `blockexchange_flows_${Date.now()}.csv`;
                      a.click();
                    }}
                    className="w-full py-2 rounded-xl bg-[#00FF88]/20 hover:bg-[#00FF88]/30 text-[#00FF88] text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Flows CSV</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
