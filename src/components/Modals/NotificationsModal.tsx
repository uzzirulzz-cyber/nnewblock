import React, { useState } from 'react';
import {
  X,
  Bell,
  CheckCheck,
  ArrowDownLeft,
  ArrowUpRight,
  ShieldCheck,
  Gift,
  Coins,
  Radio,
  Check
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export const NotificationsModal: React.FC = () => {
  const {
    notificationsOpen,
    setNotificationsOpen,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead
  } = usePlatform();

  const [activeFilter, setActiveFilter] = useState<'all' | 'unread' | 'security' | 'financial'>('all');

  if (!notificationsOpen) return null;

  const filteredNotifications = notifications.filter((n) => {
    if (activeFilter === 'unread') return !n.read;
    if (activeFilter === 'security') return n.type === 'security' || n.type === 'login';
    if (activeFilter === 'financial') return n.type === 'deposit' || n.type === 'withdrawal' || n.type === 'reward';
    return true;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownLeft className="w-4 h-4 text-[#00FF88]" />;
      case 'withdrawal':
        return <ArrowUpRight className="w-4 h-4 text-[#FF4D4D]" />;
      case 'reward':
      case 'referral':
        return <Gift className="w-4 h-4 text-[#FFD700]" />;
      case 'trade':
        return <Coins className="w-4 h-4 text-[#00E5FF]" />;
      case 'security':
      case 'login':
        return <ShieldCheck className="w-4 h-4 text-[#7928CA]" />;
      default:
        return <Radio className="w-4 h-4 text-[#0075FF]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end select-none">
      <div
        className="w-full max-w-md h-full bg-[#070A1E] border-l border-[#192452] shadow-2xl flex flex-col animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-5 border-b border-[#141C3E] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-[#0075FF]/20 text-[#00E5FF]">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Notifications & Alerts</h3>
              <p className="text-[11px] text-slate-400">Live platform status & account activity</p>
            </div>
          </div>
          <button
            onClick={() => setNotificationsOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="px-5 py-3 border-b border-[#121838] flex items-center justify-between gap-2">
          <div className="flex items-center space-x-1">
            {(['all', 'unread', 'financial', 'security'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-all ${
                  activeFilter === filter
                    ? 'bg-[#0075FF] text-white'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <button
            onClick={markAllNotificationsAsRead}
            className="flex items-center space-x-1 text-xs text-[#00A3FF] hover:underline"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Mark all read</span>
          </button>
        </div>

        {/* List of notifications */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {filteredNotifications.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center text-slate-500 space-y-2">
              <Bell className="w-8 h-8 opacity-30" />
              <p className="text-xs">No notifications in this filter</p>
            </div>
          ) : (
            filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => markNotificationAsRead(notif.id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  notif.read
                    ? 'bg-[#090D24]/60 border-[#141C3E] opacity-75'
                    : 'bg-[#0D1436] border-[#0075FF]/40 shadow-sm'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-xl bg-[#060817] border border-[#16204A] shrink-0 mt-0.5">
                    {getIcon(notif.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-xs font-bold text-white truncate">{notif.title}</h4>
                      <span className="text-[10px] text-slate-400 shrink-0">{notif.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{notif.message}</p>
                  </div>
                  {!notif.read && (
                    <div className="w-2 h-2 rounded-full bg-[#0075FF] shrink-0 mt-2" />
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
