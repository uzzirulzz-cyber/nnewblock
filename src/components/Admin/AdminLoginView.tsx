import React, { useState } from 'react';
import {
  ShieldAlert,
  Lock,
  Mail,
  Key,
  ShieldCheck,
  ArrowRight,
  AlertTriangle,
  Fingerprint,
  Terminal,
  ArrowLeft
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { AdminRole } from '../../types';
import { BlockExchangeLogo } from '../BlockExchangeLogo';

export const AdminLoginView: React.FC = () => {
  const { loginAdmin, setPlatformMode, pushNotification } = usePlatform();

  const [email, setEmail] = useState('admin@blockexchange.buzz');
  const [password, setPassword] = useState('AdminSecurity2026!');
  const [role, setRole] = useState<AdminRole>('Super Admin');
  const [otp, setOtp] = useState('992810');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const ok = loginAdmin(email, password, role);
      if (ok) {
        pushNotification(
          'Admin Session Initialized',
          `Authenticated as ${role} via secure hardware token.`,
          'security'
        );
      } else {
        setErrorMsg('Invalid administrative credentials or insufficient authorization.');
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#03050C] flex items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Background Matrix/Grid glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#0075FF_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-md w-full bg-gradient-to-b from-[#090E22] to-[#040612] border border-[#1E2B5A] rounded-3xl p-7 sm:p-8 shadow-2xl shadow-black space-y-6">
        {/* Back to customer platform */}
        <button
          onClick={() => setPlatformMode('customer')}
          className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Customer Platform</span>
        </button>

        {/* Brand header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <BlockExchangeLogo size="md" showTagline={false} />
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/30 text-[#FFD700] text-[10px] font-mono uppercase font-bold">
            <Fingerprint className="w-3.5 h-3.5" />
            <span>Encrypted Administration Gateway</span>
          </div>
          <h2 className="text-xl font-black text-white tracking-tight">
            Security Control Panel
          </h2>
          <p className="text-xs text-slate-400 max-w-xs">
            Restricted access for authorized personnel only. All access attempts are cryptographically signed and logged.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Admin Email / UPN
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#070A1A] border border-[#1A2552] text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-[#FFD700]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Role Authority Level
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as AdminRole)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#070A1A] border border-[#1A2552] text-xs text-white focus:outline-none focus:border-[#FFD700]"
            >
              <option>Super Admin</option>
              <option>Finance Admin</option>
              <option>Compliance Admin</option>
              <option>Trading Admin</option>
              <option>Operations Admin</option>
              <option>Support Admin</option>
              <option>Read-Only Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Passphrase
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#070A1A] border border-[#1A2552] text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-[#FFD700]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Hardware Token / 2FA Code
              </label>
              <span className="text-[10px] text-[#00FF88] font-mono">YubiKey / TOTP</span>
            </div>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#070A1A] border border-[#1A2552] text-xs font-mono text-[#00FF88] tracking-widest focus:outline-none focus:border-[#00FF88]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] via-[#E5A800] to-[#B47B09] hover:brightness-110 text-black font-extrabold text-xs shadow-lg shadow-[#FFD700]/20 transition-all cursor-pointer flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Verify Credentials & Enter Console</span>
              </>
            )}
          </button>
        </form>

        <div className="p-3 rounded-xl bg-[#02040C] border border-[#131B3E] flex items-center space-x-2 text-[10px] text-slate-500 font-mono">
          <Terminal className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
          <span>Cluster: node-us-east-01 • TLS 1.3 • AES-256 HSM</span>
        </div>
      </div>
    </div>
  );
};
