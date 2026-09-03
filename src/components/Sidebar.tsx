import React from 'react';
import {
  Home,
  LineChart,
  BarChart3,
  Smartphone,
  Zap,
  Layers,
  Users,
  Percent,
  Coins,
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowUpDown,
  Receipt,
  UserCheck,
  Award,
  HelpCircle,
  Shield,
  FileText,
  Settings,
  Crown,
  Sparkles,
  X,
  LayoutDashboard
} from 'lucide-react';
import { ViewMode } from '../types';

export type SidebarTab =
  | 'home'
  | 'overview'
  | 'statistics'
  | 'showcase'
  | 'trading-terminal'
  | 'spot-trading'
  | 'futures-trading'
  | 'copy-trading'
  | 'staking'
  | 'wallet-management'
  | 'deposits'
  | 'withdrawals'
  | 'internal-transfer'
  | 'transactions'
  | 'p2p-escrow'
  | 'kyc-verification'
  | 'admin'
  | 'support-center'
  | 'security-center'
  | 'settings';

export interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  activeView?: ViewMode;
  onViewChange?: (view: ViewMode) => void;
  activeTab?: SidebarTab;
  setActiveTab?: (tab: SidebarTab) => void;
  openDepositModal?: () => void;
  onOpenDeposit?: () => void;
  openWithdrawModal?: () => void;
  onOpenWithdraw?: () => void;
  onOpenTransfer?: () => void;
  openKYCModal?: () => void;
  onOpenKYC?: () => void;
  onUpgradeVIP?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen = false,
  onClose,
  activeView = 'home',
  onViewChange,
  activeTab,
  setActiveTab,
  openDepositModal,
  onOpenDeposit,
  openWithdrawModal,
  onOpenWithdraw,
  onOpenTransfer,
  openKYCModal,
  onOpenKYC,
  onUpgradeVIP = () => alert('VIP Upgrade: Fast-tracking institutional tiered access!'),
}) => {
  const handleDeposit = onOpenDeposit || openDepositModal;
  const handleWithdraw = onOpenWithdraw || openWithdrawModal;
  const handleKYC = onOpenKYC || openKYCModal;

  const menuItems: {
    id: SidebarTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    targetView?: ViewMode;
    badge?: string;
    badgeColor?: string;
    onClick?: () => void;
  }[] = [
    // Core Mobile Fintech Screens from User Reference
    { id: 'home', label: 'Wallet Home', icon: Home, targetView: 'home', badge: 'Active', badgeColor: 'bg-[#0075FF]/20 text-[#00A3FF]' },
    { id: 'overview', label: 'Performance Overview', icon: LineChart, targetView: 'overview' },
    { id: 'statistics', label: 'Trading Statistics', icon: BarChart3, targetView: 'statistics' },
    { id: 'showcase', label: 'Triple App Mockup', icon: Smartphone, targetView: 'showcase', badge: '3-in-1', badgeColor: 'bg-purple-500/20 text-purple-400' },
    
    // Pro Exchange Trading Suite
    { id: 'trading-terminal', label: 'Trading Terminal', icon: Zap, targetView: 'trading' },
    { id: 'futures-trading', label: 'Futures 125x', icon: Layers, targetView: 'futures' },
    { id: 'copy-trading', label: 'Copy Trading', icon: Users, badge: 'Alpha', badgeColor: 'bg-cyan-500/20 text-cyan-400', targetView: 'copytrading' },
    { id: 'staking', label: 'Staking & Earn Vault', icon: Percent, targetView: 'staking' },

    // Financials & Custodial Wallets
    { id: 'wallet-management', label: 'Custodial Vault', icon: Wallet, targetView: 'wallet' },
    { id: 'deposits', label: 'Deposit USDT/Crypto', icon: ArrowDownLeft, onClick: handleDeposit },
    { id: 'withdrawals', label: 'Instant Withdrawal', icon: ArrowUpRight, onClick: handleWithdraw },
    { id: 'internal-transfer', label: 'Internal Transfer', icon: ArrowUpDown, onClick: onOpenTransfer },
    { id: 'p2p-escrow', label: 'P2P Escrow Exchange', icon: Coins, targetView: 'overview' },

    // Security & Admin
    { id: 'admin', label: 'Admin Command', icon: LayoutDashboard, targetView: 'admin' },
    { id: 'kyc-verification', label: 'Identity Verification', icon: UserCheck, onClick: handleKYC },
    { id: 'security-center', label: 'Security & Keys', icon: Shield, onClick: handleKYC },
    { id: 'support-center', label: 'VIP 24/7 Desk', icon: HelpCircle, badge: 'Online', badgeColor: 'bg-[#00FF88]/20 text-[#00FF88]', onClick: () => alert('VIP Trader Desk connected. Response time: < 30s.') },
    { id: 'settings', label: 'Platform Settings', icon: Settings },
  ];

  const handleItemClick = (item: typeof menuItems[0]) => {
    if (item.onClick) {
      item.onClick();
    } else if (item.targetView && onViewChange) {
      onViewChange(item.targetView);
    } else if (setActiveTab) {
      setActiveTab(item.id);
    }
    if (onClose) onClose();
  };

  const sidebarContent = (
    <div className="w-64 border-r border-[#1A244E] bg-[#060814] flex flex-col shrink-0 h-[calc(100vh-4rem)] sticky top-16 select-none overflow-hidden">
      {/* Mobile close bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-[#1A244E] md:hidden bg-[#0A0E24]">
        <span className="text-xs font-bold text-white">Menu Navigation</span>
        <button
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Menu items list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1 no-scrollbar">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 py-1">
          Fintech Navigation
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeView === item.targetView ||
            (activeTab && activeTab === item.id);

          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer group ${
                isActive
                  ? 'bg-gradient-to-r from-[#0075FF]/20 to-[#7928CA]/20 border border-[#0075FF]/40 text-white font-bold shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-[#0E1538]/70'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <div
                  className={`p-1.5 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#0075FF] text-white shadow-sm shadow-[#0075FF]/50'
                      : 'bg-[#0E1538] text-slate-400 group-hover:text-white border border-[#1A244E]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[9px] font-extrabold uppercase font-mono ${
                    item.badgeColor || 'bg-blue-500/20 text-blue-400'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* VIP Institutional Card at bottom */}
      <div className="p-3 border-t border-[#1A244E] bg-[#0A0E24]">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-[#0F173D] to-[#080C1E] border border-[#1E2B5C] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#00E5FF] uppercase tracking-wider flex items-center gap-1">
              <Crown className="w-3.5 h-3.5" />
              VIP Tier 4
            </span>
            <span className="text-[9px] text-[#00FF88] font-mono font-bold">0% Maker Fee</span>
          </div>
          <p className="text-[10px] text-slate-400">
            Dedicated account manager, institutional OTC execution & instant API feeds.
          </p>
          <button
            onClick={onUpgradeVIP}
            className="w-full py-1.5 rounded-xl bg-gradient-to-r from-[#0075FF] to-[#7928CA] hover:brightness-110 text-white text-[11px] font-bold shadow-md shadow-[#0075FF]/20 transition-all cursor-pointer"
          >
            Manage VIP Benefits
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <div className="hidden md:block">{sidebarContent}</div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden bg-black/80 backdrop-blur-md">
          <div className="w-64 max-w-[85vw] h-full shadow-2xl animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
          <div className="flex-1" onClick={onClose} />
        </div>
      )}
    </>
  );
};
