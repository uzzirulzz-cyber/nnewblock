import React, { useState } from 'react';
import {
  Shield,
  Lock,
  Key,
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  LogOut,
  Globe,
  Mail,
  User,
  Phone,
  QrCode,
  Copy,
  Check,
  Plus
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const CustomerSecurityView: React.FC = () => {
  const { currentUser, setCurrentUser, sessions, terminateSession, logoutAllSessions, pushNotification } = usePlatform();

  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'sessions' | 'api'>('profile');

  // Change password states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMsg, setPasswordMsg] = useState('');

  // 2FA state
  const [is2FA, setIs2FA] = useState(currentUser.is2FAEnabled);
  const [copiedKey, setCopiedKey] = useState(false);

  // API Key creation
  const [apiKeys, setApiKeys] = useState<{ id: string; name: string; key: string; ip: string; created: string }[]>([
    {
      id: 'key-1',
      name: 'High-Frequency Market Maker Bot',
      key: 'bx_live_992145a8f01b7829',
      ip: '198.51.100.42/32',
      created: '2026-08-12'
    }
  ]);
  const [newKeyName, setNewKeyName] = useState('');
  const [newKeyIp, setNewKeyIp] = useState('');

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setPasswordMsg('Password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg('New passwords do not match.');
      return;
    }
    setPasswordMsg('Password changed successfully!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    pushNotification('Security Update', 'Your password has been updated successfully.', 'security');
    setTimeout(() => setPasswordMsg(''), 3000);
  };

  const handleToggle2FA = () => {
    const nextState = !is2FA;
    setIs2FA(nextState);
    setCurrentUser({ ...currentUser, is2FAEnabled: nextState });
    pushNotification(
      nextState ? '2FA Enabled' : '2FA Disabled',
      `Two-Factor Authentication has been ${nextState ? 'enabled' : 'disabled'}.`,
      'security'
    );
  };

  const handleAddApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName) return;
    const newEntry = {
      id: `key-${Date.now()}`,
      name: newKeyName,
      key: `bx_live_${Math.random().toString(16).substring(2, 18)}`,
      ip: newKeyIp || 'Any IP (Unrestricted)',
      created: new Date().toISOString().split('T')[0]
    };
    setApiKeys([...apiKeys, newEntry]);
    setNewKeyName('');
    setNewKeyIp('');
    pushNotification('API Key Created', `New API key "${newEntry.name}" generated.`, 'security');
  };

  return (
    <div className="space-y-6 max-w-[1720px] mx-auto pb-16">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#080C24] via-[#0F1742] to-[#080C24] border border-[#1A2556] shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Security & Account Center</h1>
          <p className="text-xs text-slate-400">Institutional identity verification, hardware 2FA, and device session control</p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#00FF88]/20 text-[#00FF88] border border-[#00FF88]/40 flex items-center space-x-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>KYC Tier 2 Verified ($500K Daily)</span>
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-1 p-1.5 rounded-2xl bg-[#080C22] border border-[#16204E] w-fit overflow-x-auto">
        {(['profile', 'security', 'sessions', 'api'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all whitespace-nowrap cursor-pointer ${
              activeTab === tab
                ? 'bg-[#0075FF] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab === 'profile' && 'Profile & Identity'}
            {tab === 'security' && 'Password & 2FA'}
            {tab === 'sessions' && `Active Sessions (${sessions.length})`}
            {tab === 'api' && 'API Keys & Whitelist'}
          </button>
        ))}
      </div>

      {/* TAB 1: PROFILE & IDENTITY */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-4 flex flex-col items-center text-center">
            <img
              src={currentUser.avatar}
              alt={currentUser.fullName}
              className="w-24 h-24 rounded-3xl object-cover border-2 border-[#0075FF]"
            />
            <div>
              <h3 className="text-lg font-bold text-white">{currentUser.fullName}</h3>
              <p className="text-xs text-slate-400 font-mono">@{currentUser.username}</p>
            </div>
            <div className="w-full pt-3 border-t border-[#141C3D] text-left space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Account ID:</span>
                <span className="font-mono text-white font-bold">{currentUser.id}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Account Status:</span>
                <span className="text-[#00FF88] font-bold uppercase">{currentUser.status}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Registration Date:</span>
                <span className="text-slate-300">{new Date(currentUser.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-5">
            <h3 className="text-base font-bold text-white">Institutional Identity Profile</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#050714] border border-[#141C3E] space-y-1">
                <span className="text-slate-500 font-semibold">Full Legal Name</span>
                <div className="text-white font-bold">{currentUser.fullName}</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#050714] border border-[#141C3E] space-y-1">
                <span className="text-slate-500 font-semibold">Email Address</span>
                <div className="text-white font-bold flex items-center space-x-1.5">
                  <span>{currentUser.email}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF88]" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#050714] border border-[#141C3E] space-y-1">
                <span className="text-slate-500 font-semibold">Mobile Phone</span>
                <div className="text-white font-bold flex items-center space-x-1.5">
                  <span>{currentUser.mobile}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF88]" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#050714] border border-[#141C3E] space-y-1">
                <span className="text-slate-500 font-semibold">Country / Jurisdiction</span>
                <div className="text-white font-bold">{currentUser.country}</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0B1438] border border-[#1C2C6A] flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-sm font-bold text-white flex items-center space-x-2">
                  <span>Tier 2 Enhanced Verification Active</span>
                  <CheckCircle2 className="w-4 h-4 text-[#00FF88]" />
                </div>
                <p className="text-xs text-slate-300">
                  Government ID & Proof of Address verified. $500,000 daily withdrawal quota enabled.
                </p>
              </div>
              <button className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-white transition-colors cursor-pointer">
                View Certificate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PASSWORD & 2FA */}
      {activeTab === 'security' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Two-Factor Authentication Box */}
          <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Smartphone className="w-5 h-5 text-[#00E5FF]" />
                <h3 className="text-base font-bold text-white">Google Authenticator (2FA)</h3>
              </div>
              <button
                onClick={handleToggle2FA}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  is2FA
                    ? 'bg-[#00FF88]/20 text-[#00FF88] border border-[#00FF88]/40'
                    : 'bg-red-500/20 text-red-400 border border-red-500/40'
                }`}
              >
                {is2FA ? 'Enabled (Active)' : 'Disabled'}
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Require a time-based 6-digit one-time passcode (TOTP) from your mobile authenticator for all logins, password changes, and cryptocurrency withdrawals.
            </p>

            <div className="p-4 rounded-2xl bg-[#050714] border border-[#141C3E] space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Backup Secret Key:</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText('JBSWY3DPEHPK3PXP');
                    setCopiedKey(true);
                    setTimeout(() => setCopiedKey(false), 2000);
                  }}
                  className="text-[#00A3FF] hover:underline flex items-center space-x-1"
                >
                  {copiedKey ? <Check className="w-3 h-3 text-[#00FF88]" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey ? 'Copied' : 'Copy Key'}</span>
                </button>
              </div>
              <div className="p-2.5 rounded-xl bg-[#02040C] border border-[#1A2552] font-mono text-center text-xs text-[#00E5FF] tracking-wider font-bold">
                JBSW Y3DP EHPK 3PXP
              </div>
            </div>
          </div>

          {/* Change Password Form */}
          <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-4">
            <div className="flex items-center space-x-2">
              <Lock className="w-5 h-5 text-[#FFD700]" />
              <h3 className="text-base font-bold text-white">Change Security Password</h3>
            </div>

            {passwordMsg && (
              <div className="p-3 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/30 text-xs text-[#00FF88] flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{passwordMsg}</span>
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#050714] border border-[#1A2552] text-xs text-white focus:outline-none focus:border-[#0075FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#050714] border border-[#1A2552] text-xs text-white focus:outline-none focus:border-[#0075FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#050714] border border-[#1A2552] text-xs text-white focus:outline-none focus:border-[#0075FF]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#0075FF] hover:bg-[#0064DD] text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
              >
                Update Password
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: ACTIVE SESSIONS */}
      {activeTab === 'sessions' && (
        <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white">Active Device Sessions</h3>
              <p className="text-xs text-slate-400">Manage all authenticated devices currently accessing your BLOCKEXCHANGE sub-accounts</p>
            </div>

            <button
              onClick={logoutAllSessions}
              className="px-4 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-400 font-bold text-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout All Other Devices</span>
            </button>
          </div>

          <div className="space-y-3">
            {sessions.map((ses) => (
              <div
                key={ses.id}
                className="p-4 rounded-2xl bg-[#050714] border border-[#141C3E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-white">{ses.device}</span>
                    {ses.isCurrent && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-[#00FF88]/20 text-[#00FF88]">
                        THIS DEVICE
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {ses.browser} • IP: <span className="font-mono text-slate-300">{ses.ip}</span> ({ses.location})
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-xs">
                  <span className="text-slate-500">{ses.lastActive}</span>
                  {!ses.isCurrent && (
                    <button
                      onClick={() => terminateSession(ses.id)}
                      className="px-3 py-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-[11px] transition-colors cursor-pointer"
                    >
                      Terminate
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: API KEYS */}
      {activeTab === 'api' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-4">
            <h3 className="text-base font-bold text-white">Generate High-Frequency Trading API Key</h3>
            <form onSubmit={handleAddApiKey} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Key Description</label>
                <input
                  type="text"
                  required
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  placeholder="e.g. Arbitrage Engine"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#050714] border border-[#1A2552] text-xs text-white focus:outline-none focus:border-[#0075FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">IP Whitelist (Optional)</label>
                <input
                  type="text"
                  value={newKeyIp}
                  onChange={(e) => setNewKeyIp(e.target.value)}
                  placeholder="e.g. 198.51.100.0/24"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#050714] border border-[#1A2552] text-xs font-mono text-white focus:outline-none focus:border-[#0075FF]"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#0075FF] hover:bg-[#0060DF] text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Generate Key</span>
                </button>
              </div>
            </form>
          </div>

          <div className="p-6 rounded-3xl bg-[#080C22] border border-[#182350] space-y-3">
            <h4 className="text-sm font-bold text-white">Active API Keys</h4>
            {apiKeys.map((k) => (
              <div
                key={k.id}
                className="p-4 rounded-2xl bg-[#050714] border border-[#141C3E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="text-xs font-bold text-white">{k.name}</div>
                  <div className="text-xs font-mono text-[#00E5FF]">{k.key}</div>
                  <div className="text-[10px] text-slate-400">Whitelisted IP: {k.ip} • Created: {k.created}</div>
                </div>
                <button
                  onClick={() => {
                    setApiKeys(apiKeys.filter((item) => item.id !== k.id));
                    pushNotification('API Key Revoked', `Key ${k.name} was revoked.`, 'security');
                  }}
                  className="px-3 py-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-bold cursor-pointer"
                >
                  Revoke Key
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
