import React, { useState } from 'react';
import {
  Search,
  Bell,
  ShieldCheck,
  Plus,
  ArrowUpRight,
  Zap,
  LayoutDashboard,
  Wallet,
  ArrowUpDown,
  Coins,
  Users,
  Receipt,
  HelpCircle,
  Shield,
  LogOut,
  ChevronDown,
  Lock,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';
import { BlockExchangeLogo } from './BlockExchangeLogo';
import { usePlatform } from '../context/PlatformContext';
import { CustomerViewMode } from '../types';

interface NavigationProps {
  onOpenSearch?: () => void;
  toggleSidebar?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onOpenSearch,
  toggleSidebar
}) => {
  const {
    customerView,
    setCustomerView,
    platformMode,
    setPlatformMode,
    currentUser,
    setCurrentUser,
    allUsers,
    notifications,
    setNotificationsOpen,
    setDepositModalOpen,
    setWithdrawModalOpen,
    setTransferModalOpen,
    setAuthModalOpen,
    setAuthModalMode,
    portfolioUsdTotal
  } = usePlatform();

  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems: { id: CustomerViewMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'wallet', label: 'Wallet Center', icon: Wallet },
    { id: 'trading', label: 'Trading Center', icon: Zap },
    { id: 'earnings', label: 'Earnings & Rewards', icon: Coins },
    { id: 'referrals', label: 'Referrals', icon: Users },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'profile', label: 'Security & Profile', icon: Shield },
    { id: 'support', label: 'VIP Support', icon: HelpCircle }
  ];

  const handleNavClick = (viewId: CustomerViewMode) => {
    setCustomerView(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#050713]/95 backdrop-blur-md border-b border-[#141C3D] select-none">
      <div className="max-w-[1720px] mx-auto px-3 sm:px-5 h-16 flex items-center justify-between gap-3">
        {/* Left: Brand Logo & Mobile Menu Toggle */}
        <div className="flex items-center space-x-3">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 xl:hidden"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* BLOCKEXCHANGE Brand Logo */}
          <div
            onClick={() => handleNavClick('dashboard')}
            className="cursor-pointer group transition-transform hover:scale-[1.01]"
          >
            <BlockExchangeLogo size="md" showTagline={true} />
          </div>
        </div>

        {/* Center: Desktop Navigation Tabs */}
        <nav className="hidden xl:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = customerView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0075FF]/20 to-[#7928CA]/20 text-[#00E5FF] border border-[#0075FF]/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#0E1538]/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#00E5FF]' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Stack */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Command search shortcut */}
          <button
            onClick={onOpenSearch}
            className="hidden md:flex items-center space-x-2 px-2.5 py-1.5 rounded-xl bg-[#090D24] border border-[#18234D] hover:border-[#0075FF]/40 text-slate-400 hover:text-white text-xs cursor-pointer transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-[#0075FF]" />
            <span className="text-[11px]">Search Markets</span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#121A44] text-[10px] text-slate-400 font-mono">⌘K</kbd>
          </button>

          {/* Quick Action: Deposit USDT */}
          <button
            onClick={() => setDepositModalOpen(true)}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#0075FF] to-[#00C2FF] hover:brightness-110 text-white text-xs font-bold shadow-md shadow-[#0075FF]/25 cursor-pointer transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Deposit</span>
          </button>

          {/* Quick Action: Withdraw */}
          <button
            onClick={() => setWithdrawModalOpen(true)}
            className="hidden sm:flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-[#0E1538] hover:bg-[#141E4C] border border-[#1D2A5E] text-slate-200 hover:text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            <span>Withdraw</span>
          </button>

          {/* Quick Action: Transfer */}
          <button
            onClick={() => setTransferModalOpen(true)}
            className="hidden lg:flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-[#0E1538] hover:bg-[#141E4C] border border-[#1D2A5E] text-slate-200 hover:text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <span>Transfer</span>
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(true)}
              className="p-2 rounded-xl bg-[#090D24] border border-[#18234D] hover:border-[#0075FF]/40 text-slate-300 hover:text-white relative cursor-pointer transition-colors"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF4D4D] text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center space-x-2 p-1.5 pr-2.5 rounded-2xl bg-[#090D24] border border-[#1A244E] hover:border-[#0075FF]/40 transition-colors cursor-pointer"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.fullName}
                className="w-7 h-7 rounded-full object-cover border border-[#0075FF]/40"
              />
              <div className="hidden md:flex flex-col text-left leading-none">
                <span className="text-xs font-bold text-white flex items-center space-x-1">
                  <span>{currentUser.fullName}</span>
                  <ShieldCheck className="w-3 h-3 text-[#00FF88]" />
                </span>
                <span className="text-[10px] text-slate-400 font-mono mt-0.5">
                  ${portfolioUsdTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Dropdown Menu */}
            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-[#0A0E28] border border-[#1D2A5E] rounded-2xl shadow-2xl p-3 space-y-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="p-2 rounded-xl bg-[#060814] border border-[#141C3D]">
                  <div className="flex items-center space-x-2">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.fullName}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white truncate">{currentUser.fullName}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{currentUser.id}</div>
                    </div>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#00FF88]/20 text-[#00FF88]">
                      Tier 2
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <button
                    onClick={() => {
                      handleNavClick('profile');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Shield className="w-4 h-4 text-[#00A3FF]" />
                    <span>Security & Profile</span>
                  </button>

                  <button
                    onClick={() => {
                      handleNavClick('referrals');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Users className="w-4 h-4 text-[#FFD700]" />
                    <span>Referral Program (25% Kickback)</span>
                  </button>

                  <button
                    onClick={() => {
                      handleNavClick('support');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <HelpCircle className="w-4 h-4 text-purple-400" />
                    <span>24/7 VIP Help Desk</span>
                  </button>
                </div>

                {/* Switch Account Simulator */}
                <div className="pt-2 border-t border-[#161F42]">
                  <div className="text-[10px] font-bold uppercase text-slate-500 mb-1 px-1">
                    Switch Trader Profile
                  </div>
                  <div className="space-y-1">
                    {allUsers.map((u) => (
                      <button
                        key={u.id}
                        onClick={() => {
                          setCurrentUser(u);
                          setUserDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-1.5 rounded-lg text-xs transition-colors ${
                          u.id === currentUser.id
                            ? 'bg-[#0075FF]/20 text-white font-bold'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span className="truncate">{u.fullName}</span>
                        <span className="font-mono text-[10px] text-slate-500">{u.id}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#161F42] flex items-center justify-between">
                  <button
                    onClick={() => {
                      setAuthModalMode('login');
                      setAuthModalOpen(true);
                      setUserDropdownOpen(false);
                    }}
                    className="text-xs text-[#00A3FF] hover:underline"
                  >
                    Sign In / Register
                  </button>

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      setAuthModalMode('login');
                      setAuthModalOpen(true);
                    }}
                    className="flex items-center space-x-1 text-xs text-red-400 hover:text-red-300"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* SEPARATE ADMIN PANEL ENTRY BUTTON */}
          <div className="h-6 w-[1px] bg-[#1A244E]" />

          <button
            onClick={() => setPlatformMode('admin')}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#FFD700]/10 via-[#B47B09]/20 to-[#FFD700]/10 hover:from-[#FFD700]/20 hover:to-[#B47B09]/30 border border-[#FFD700]/40 text-[#FFD700] text-xs font-bold shadow-md shadow-[#FFD700]/10 cursor-pointer transition-all group"
            title="Switch to Secure Admin Control Panel"
          >
            <Lock className="w-3.5 h-3.5 text-[#FFD700] group-hover:scale-110 transition-transform" />
            <span className="font-mono uppercase tracking-wider text-[11px]">Admin Panel</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#060814] border-b border-[#1A244E] px-4 py-3 space-y-1 animate-in slide-in-from-top duration-200">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2 py-1">
            Platform Navigation
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = customerView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold transition-all text-left ${
                    isActive
                      ? 'bg-[#0075FF]/20 text-[#00E5FF] border border-[#0075FF]/40'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 text-slate-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#141C3D] flex items-center justify-between">
            <button
              onClick={() => {
                setPlatformMode('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2 rounded-xl bg-[#FFD700]/15 border border-[#FFD700]/40 text-[#FFD700] text-xs font-bold flex items-center justify-center space-x-2"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Switch to Secure Admin Control Panel</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
