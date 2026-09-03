import React, { useState } from 'react';
import { ShieldCheck, UserCheck, FileCheck, CheckCircle2, Upload, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

interface KYCModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KYCModal: React.FC<KYCModalProps> = ({ isOpen, onClose }) => {
  const [selectedTier, setSelectedTier] = useState<1 | 2 | 3>(2);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({ particleCount: 30, spread: 60 });
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 select-none animate-fadeIn">
      <div className="bg-[#081221] border border-[#00A3FF]/30 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-[#00FF88] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-base font-black text-white">Identity Verification (KYC)</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">✕</button>
        </div>

        {/* 3 Verification Tiers */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { tier: 1, name: 'Basic', limit: '$50K / day', status: 'Completed' },
            { tier: 2, name: 'Advanced', limit: '$2M / day', status: 'Active' },
            { tier: 3, name: 'Institutional', limit: 'Unlimited', status: 'Upgrade' },
          ].map((t) => (
            <button
              key={t.tier}
              type="button"
              onClick={() => setSelectedTier(t.tier as any)}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                selectedTier === t.tier
                  ? 'border-[#00A3FF] bg-[#00A3FF]/15'
                  : 'border-slate-800 bg-[#060E1C] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-white mb-1">
                <span>Tier {t.tier}</span>
                {t.tier === 1 && <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF88]" />}
              </div>
              <div className="text-[10px] text-slate-400">{t.name}</div>
              <div className="text-[10px] text-[#FFB800] font-mono mt-1">{t.limit}</div>
            </button>
          ))}
        </div>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-[#00FF88] mx-auto" />
            <h4 className="text-sm font-bold text-white">Documents Under Automated Review</h4>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              Our AI biometric engine is verifying your credentials. Approval typically completes within 2 minutes.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Government ID Type</label>
              <select className="w-full px-3 py-2 rounded-xl bg-[#0B172B] border border-slate-700 text-xs text-white focus:outline-none focus:border-[#00A3FF]">
                <option>International Passport (Biometric)</option>
                <option>National Identity Card / Driver&apos;s License</option>
                <option>Corporate Business Registration (Tier 3)</option>
              </select>
            </div>

            <div className="border-2 border-dashed border-slate-700 hover:border-[#00A3FF] rounded-2xl p-4 text-center cursor-pointer transition-colors bg-[#060E1C]">
              <Upload className="w-6 h-6 text-[#00A3FF] mx-auto mb-1" />
              <span className="text-xs font-bold text-white block">Upload ID Document & Selfie</span>
              <span className="text-[10px] text-slate-500">JPG, PNG or PDF (Max 25MB)</span>
            </div>

            <div className="p-3 rounded-xl bg-[#0B172B] border border-slate-800 text-[11px] text-slate-400 flex items-center space-x-2">
              <Award className="w-4 h-4 text-[#FFB800] shrink-0" />
              <span>Full compliance with FATF Travel Rule, SOC-2 & ISO 27001 standards.</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#00A3FF] to-blue-600 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-[#00A3FF]/25 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
            >
              Submit for Automated AI Verification
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
