import React, { useState, useEffect } from 'react';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { Navigation } from './components/Navigation';

// Customer Views
import { CustomerDashboardView } from './components/CustomerDashboardView';
import { CustomerWalletView } from './components/CustomerWalletView';
import { CustomerTradingView } from './components/CustomerTradingView';
import { CustomerEarningsView } from './components/CustomerEarningsView';
import { CustomerReferralsView } from './components/CustomerReferralsView';
import { CustomerTransactionsView } from './components/CustomerTransactionsView';
import { CustomerSecurityView } from './components/CustomerSecurityView';
import { CustomerSupportView } from './components/CustomerSupportView';

// Admin Views (Completely Separate Experience)
import { AdminLoginView } from './components/Admin/AdminLoginView';
import { AdminPortal } from './components/Admin/AdminPortal';

// Modals
import { DepositModal } from './components/Modals/DepositModal';
import { WithdrawModal } from './components/Modals/WithdrawModal';
import { TransferModal } from './components/Modals/TransferModal';
import { NotificationsModal } from './components/Modals/NotificationsModal';
import { AuthModal } from './components/Modals/AuthModal';
import { GlobalSearchModal } from './components/Modals/GlobalSearchModal';
import { KYCModal } from './components/Modals/KYCModal';

import { Bell, CheckCircle2, AlertTriangle, ShieldCheck, X } from 'lucide-react';

const AppContent: React.FC = () => {
  const {
    platformMode,
    adminAuth,
    customerView,
    setCustomerView,
    pairs,
    setSelectedPair,
    authModalOpen,
    setAuthModalOpen,
    authModalMode,
    notifications,
    setNotificationsOpen
  } = usePlatform();

  const [searchOpen, setSearchOpen] = useState(false);
  const [kycOpen, setKycOpen] = useState(false);
  const [latestToast, setLatestToast] = useState<{ id: string; title: string; message: string; type: string } | null>(null);

  // Keyboard shortcut Ctrl+K / Cmd+K for command search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Listen for newly added notifications to trigger toast
  useEffect(() => {
    if (notifications.length > 0) {
      const top = notifications[0];
      const timeDiff = Date.now() - new Date(top.timestamp).getTime();
      if (timeDiff < 2500) {
        setLatestToast({
          id: top.id,
          title: top.title,
          message: top.message,
          type: top.type
        });
        const timer = setTimeout(() => setLatestToast(null), 4000);
        return () => clearTimeout(timer);
      }
    }
  }, [notifications]);

  // =========================================================================
  // EXPERIENCE 1: SECURE ADMIN CONTROL PANEL (COMPLETELY SEPARATE ROUTE GROUP)
  // =========================================================================
  if (platformMode === 'admin') {
    if (!adminAuth.isAuthenticated) {
      return <AdminLoginView />;
    }
    return <AdminPortal />;
  }

  // =========================================================================
  // EXPERIENCE 2: CUSTOMER / TRADER PLATFORM
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#040612] text-slate-100 font-sans flex flex-col selection:bg-[#0075FF] selection:text-white">
      {/* Top Customer Navigation Bar */}
      <Navigation onOpenSearch={() => setSearchOpen(true)} />

      {/* Main Customer Dynamic View Container */}
      <main className="flex-1 w-full px-3 sm:px-6 pt-5 min-w-0">
        {customerView === 'dashboard' && <CustomerDashboardView />}
        {customerView === 'wallet' && <CustomerWalletView />}
        {customerView === 'trading' && <CustomerTradingView />}
        {customerView === 'earnings' && <CustomerEarningsView />}
        {customerView === 'referrals' && <CustomerReferralsView />}
        {customerView === 'transactions' && <CustomerTransactionsView />}
        {customerView === 'profile' && <CustomerSecurityView />}
        {customerView === 'support' && <CustomerSupportView />}
      </main>

      {/* Live Toast Alert */}
      {latestToast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#0A0F2C]/95 backdrop-blur-md border border-[#0075FF]/60 rounded-2xl p-4 shadow-2xl shadow-black flex items-start space-x-3 animate-in slide-in-from-bottom-5 duration-200">
          <div className="p-2 rounded-xl bg-[#0075FF]/20 text-[#00E5FF] shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-white">{latestToast.title}</div>
            <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">{latestToast.message}</div>
          </div>
          <button
            onClick={() => setLatestToast(null)}
            className="text-slate-400 hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Global Modals */}
      <DepositModal />
      <WithdrawModal />
      <TransferModal />
      <NotificationsModal />
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
      />
      <GlobalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        pairs={pairs}
        onSelectPair={(p) => {
          setSelectedPair(p);
          setCustomerView('trading');
        }}
        onNavigate={(v) => {
          if (v === 'dashboard' || v === 'wallet' || v === 'trading' || v === 'earnings' || v === 'referrals' || v === 'transactions' || v === 'profile' || v === 'support') {
            setCustomerView(v as any);
          }
        }}
      />
      <KYCModal isOpen={kycOpen} onClose={() => setKycOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <PlatformProvider>
      <AppContent />
    </PlatformProvider>
  );
}
