import React, { useState } from 'react';
import {
  Users,
  Copy,
  Check,
  Share2,
  TrendingUp,
  Award,
  Sparkles,
  ExternalLink,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const CustomerReferralsView: React.FC = () => {
  const { referralData, currentUser, pushNotification } = usePlatform();
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralData.referralCode);
    setCopiedCode(true);
    pushNotification('Referral Code Copied', 'Referral code copied to clipboard.', 'system');
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralData.referralLink);
    setCopiedLink(true);
    pushNotification('Referral Link Copied', 'Invitation link copied to clipboard.', 'system');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const tiers = [
    { tier: 'Tier 1 (Explorer)', rate: '15%', volumeReq: '$0 - $100K', active: false },
    { tier: 'Tier 2 (Pro Trader)', rate: '25%', volumeReq: '$100K - $500K', active: true },
    { tier: 'Tier 3 (Institutional)', rate: '35%', volumeReq: '$500K - $2M', active: false },
    { tier: 'VIP Market Partner', rate: '45%', volumeReq: '$2M+', active: false }
  ];

  return (
    <div className="space-y-6 max-w-[1720px] mx-auto pb-16">
      {/* Hero Banner */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-[#0A0F30] via-[#121B4A] to-[#0A0F30] border border-[#1E2B66] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-[#FFD700] uppercase tracking-wider flex items-center space-x-1">
              <Award className="w-3.5 h-3.5" />
              <span>BLOCKEXCHANGE Affiliate Network</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Earn 25% Perpetual Trading Commission
          </h1>
          <p className="text-xs text-slate-300 max-w-xl">
            Invite colleagues, friends, or institutional traders. Earn instant cryptocurrency payouts every single time they trade on BLOCKEXCHANGE with zero caps.
          </p>
        </div>

        {/* Quick Link Card */}
        <div className="p-4 rounded-2xl bg-[#060818] border border-[#192452] space-y-3 w-full md:w-auto">
          <div className="flex items-center justify-between gap-4">
            <div className="text-left">
              <div className="text-[10px] text-slate-400">Your Referral Code</div>
              <div className="font-mono text-base font-black text-[#FFD700]">
                {referralData.referralCode}
              </div>
            </div>
            <button
              onClick={handleCopyCode}
              className="px-3 py-1.5 rounded-xl bg-[#0075FF]/20 hover:bg-[#0075FF]/30 text-[#00E5FF] text-xs font-bold flex items-center space-x-1 transition-colors cursor-pointer"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <button
            onClick={handleCopyLink}
            className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#0075FF] to-[#00C2FF] hover:brightness-110 text-white text-xs font-bold shadow-md shadow-[#0075FF]/20 flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copied!' : 'Copy Invitation Link'}</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-2">
          <div className="text-xs text-slate-400 font-semibold">Total Friends Invited</div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-white">
            {referralData.totalInvited}
          </div>
          <div className="text-xs text-[#00FF88] flex items-center space-x-1">
            <Users className="w-3.5 h-3.5" />
            <span>12 actively trading</span>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-2">
          <div className="text-xs text-slate-400 font-semibold">Current Commission Rate</div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-[#00E5FF]">
            {referralData.commissionRatePercent}%
          </div>
          <div className="text-xs text-slate-400">Tier 2 Pro Affiliate Status</div>
        </div>

        <div className="p-5 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-2">
          <div className="text-xs text-slate-400 font-semibold">Total Commission Paid</div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-[#FFD700]">
            ${referralData.totalEarnedUsdt.toFixed(2)}
          </div>
          <div className="text-xs text-slate-400">Settled directly in USDT</div>
        </div>

        <div className="p-5 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-2">
          <div className="text-xs text-slate-400 font-semibold">Pending Accruals</div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-white">
            ${referralData.pendingCommissionsUsdt.toFixed(2)}
          </div>
          <div className="text-xs text-[#00FF88]">Auto-credits this Sunday</div>
        </div>
      </div>

      {/* Tier Roadmap */}
      <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
        <div>
          <h3 className="text-base font-bold text-white">Affiliate Tier Progression</h3>
          <p className="text-xs text-slate-400">Unlock higher perpetual percentages as your network's volume expands</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {tiers.map((t) => (
            <div
              key={t.tier}
              className={`p-4 rounded-2xl border transition-all ${
                t.active
                  ? 'bg-[#0075FF]/15 border-[#0075FF] shadow-lg shadow-[#0075FF]/10'
                  : 'bg-[#050714] border-[#141C3E]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-white">{t.tier}</span>
                {t.active && (
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-[#00FF88]/20 text-[#00FF88]">
                    Active
                  </span>
                )}
              </div>
              <div className="text-2xl font-black font-mono text-[#00E5FF] mb-1">{t.rate}</div>
              <div className="text-[11px] text-slate-400">Trading Volume: {t.volumeReq}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Invited Friends Ledger */}
      <div className="p-6 rounded-3xl bg-[#080C22] border border-[#16204E] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Invited Traders List</h3>
            <p className="text-xs text-slate-400">Active referrals and commissions generated</p>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            {referralData.referralList.length} Active Accounts
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#141C3D] text-slate-400 font-semibold">
                <th className="pb-3">Trader Handle</th>
                <th className="pb-3">Joined Date</th>
                <th className="pb-3 text-right">30D Volume (USDT)</th>
                <th className="pb-3 text-right">Commission Earned (USDT)</th>
                <th className="pb-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101738]">
              {referralData.referralList.map((ref) => (
                <tr key={ref.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 font-bold text-white flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-[#121A44] flex items-center justify-center text-[10px] text-[#00E5FF]">
                      {ref.username.slice(0, 2).toUpperCase()}
                    </div>
                    <span>@{ref.username}</span>
                  </td>
                  <td className="py-3.5 text-slate-400">{ref.joinedDate}</td>
                  <td className="py-3.5 text-right font-mono text-white">
                    ${ref.tradingVolume.toLocaleString()}
                  </td>
                  <td className="py-3.5 text-right font-mono text-[#FFD700] font-bold">
                    +${ref.commissionEarned.toFixed(2)}
                  </td>
                  <td className="py-3.5 text-right">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#00FF88]/20 text-[#00FF88]">
                      ACTIVE
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
