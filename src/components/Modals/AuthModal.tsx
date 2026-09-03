import React, { useState } from 'react';
import {
  X,
  Lock,
  Mail,
  User,
  Phone,
  Globe,
  Key,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  Smartphone
} from 'lucide-react';
import { BlockExchangeLogo } from '../BlockExchangeLogo';
import { usePlatform } from '../../context/PlatformContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup' | 'forgot' | '2fa' | 'otp';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login'
}) => {
  const { allUsers, setCurrentUser, pushNotification } = usePlatform();
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot' | '2fa' | 'otp'>(initialMode);

  // Form states
  const [loginIdentifier, setLoginIdentifier] = useState('xaviora.medley@blockexchange.buzz');
  const [password, setPassword] = useState('Password123#');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);

  // Sign up fields
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [country, setCountry] = useState('United States');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [referralCode, setReferralCode] = useState('BX-MEDLEY99');
  const [agreedTerms, setAgreedTerms] = useState(false);

  // 2FA / OTP code
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  // Password strength calculation
  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score; // 0 - 4
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newOtp = [...otpDigits];
    newOtp[index] = value;
    setOtpDigits(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Check user in allUsers
      const matchedUser = allUsers.find(
        (u) =>
          u.email.toLowerCase() === loginIdentifier.toLowerCase() ||
          u.username.toLowerCase() === loginIdentifier.toLowerCase()
      );

      if (matchedUser) {
        if (matchedUser.is2FAEnabled) {
          setMode('2fa');
        } else {
          setCurrentUser(matchedUser);
          pushNotification('Login Successful', `Welcome back to BLOCKEXCHANGE, ${matchedUser.fullName}!`, 'login');
          onClose();
        }
      } else {
        // Allow demo login
        const defaultUser = allUsers[0];
        setCurrentUser(defaultUser);
        pushNotification('Login Successful', `Logged in as ${defaultUser.fullName}`, 'login');
        onClose();
      }
    }, 600);
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName || !username || !email || !mobile) {
      setErrorMsg('Please complete all required fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    if (newPassword.length < 8) {
      setErrorMsg('Password must be at least 8 characters with numbers and symbols.');
      return;
    }
    if (!agreedTerms) {
      setErrorMsg('You must agree to the Terms & Conditions and Privacy Policy.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setMode('otp');
    }, 700);
  };

  const handleVerifyOtp = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMsg('Phone and email verified! Provisioning your BLOCKEXCHANGE multi-asset custodial vault...');
      setTimeout(() => {
        const newUser = {
          id: `BX-${Math.floor(100000 + Math.random() * 900000)}`,
          fullName: fullName || 'New Trader',
          username: username || 'trader_bx',
          email: email || 'trader@blockexchange.buzz',
          mobile: mobile || '+1 (555) 000-0000',
          country: country || 'United States',
          referralCode: `BX-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
          referredBy: referralCode || undefined,
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          is2FAEnabled: true,
          isEmailVerified: true,
          isMobileVerified: true,
          kycLevel: 'tier1' as const,
          status: 'active' as const,
          createdAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString(),
          lastLoginIp: '198.51.100.42 (Encrypted Gateway)',
          balances: {
            USDT: { available: 500.00, locked: 0.00 }, // Welcome bonus
            BTC: { available: 0.00, locked: 0.00 },
            ETH: { available: 0.00, locked: 0.00 },
            SOL: { available: 0.00, locked: 0.00 },
            BNB: { available: 0.00, locked: 0.00 },
            XRP: { available: 0.00, locked: 0.00 }
          }
        };
        setCurrentUser(newUser);
        pushNotification('Welcome to BLOCKEXCHANGE!', 'Your account has been created. +$500.00 USDT welcome trial credited!', 'reward');
        onClose();
      }, 1000);
    }, 800);
  };

  const strength = getPasswordStrength(newPassword);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 select-none overflow-y-auto">
      <div
        className="relative bg-gradient-to-b from-[#0A0E24] to-[#040612] border border-[#1E2C60] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl shadow-black/80 my-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow halo */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-20 bg-[#0075FF]/20 blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <BlockExchangeLogo size="md" />
          <h2 className="text-xl font-bold text-white tracking-tight mt-1">
            {mode === 'login' && 'Sign in to BLOCKEXCHANGE'}
            {mode === 'signup' && 'Create Customer Account'}
            {mode === 'otp' && 'Verify Phone & Email OTP'}
            {mode === '2fa' && 'Two-Factor Authentication'}
            {mode === 'forgot' && 'Reset Password'}
          </h2>
          <p className="text-xs text-slate-400 max-w-xs">
            {mode === 'login' && 'Access institutional crypto markets and custodial sub-accounts.'}
            {mode === 'signup' && 'Register in under 60 seconds with institutional multi-asset custody.'}
            {mode === 'otp' && 'Enter the 6-digit authentication token sent to your devices.'}
            {mode === '2fa' && 'Enter the security code from Google Authenticator.'}
            {mode === 'forgot' && 'Enter your registered email to receive account recovery instructions.'}
          </p>
        </div>

        {/* Error / Success Banners */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="p-3 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/30 text-xs text-[#00FF88] flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* ================================================================
            MODE 1: LOGIN
           ================================================================ */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Email or Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={loginIdentifier}
                  onChange={(e) => setLoginIdentifier(e.target.value)}
                  placeholder="name@example.com or username"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#080C1E] border border-[#1A244E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300">Password</label>
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-xs text-[#00A3FF] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#080C1E] border border-[#1A244E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="rounded border-[#1A244E] text-[#0075FF] focus:ring-0 bg-[#080C1E]"
                />
                <span>Remember this device</span>
              </label>
              <span className="text-[#00FF88] flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SSL Encrypted</span>
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0075FF] via-[#00A3FF] to-[#7928CA] hover:brightness-110 text-white font-bold text-sm shadow-lg shadow-[#0075FF]/30 transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Quick Demo Switcher */}
            <div className="pt-2 border-t border-[#161F42]">
              <div className="text-[11px] text-slate-400 text-center mb-2">
                Quick Demo Trader Accounts:
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentUser(allUsers[0]);
                    pushNotification('Switched Trader Profile', 'Logged in as Xaviora Medley (Tier 4 VIP)', 'login');
                    onClose();
                  }}
                  className="p-2 rounded-xl bg-[#0E1538] hover:bg-[#141F4E] border border-[#1A244E] text-left transition-colors"
                >
                  <div className="text-xs font-bold text-white truncate">Xaviora Medley</div>
                  <div className="text-[10px] text-emerald-400 font-mono">VIP 4 • $12.9K</div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentUser(allUsers[1]);
                    pushNotification('Switched Trader Profile', 'Logged in as Elena Rostova (Quant Maker)', 'login');
                    onClose();
                  }}
                  className="p-2 rounded-xl bg-[#0E1538] hover:bg-[#141F4E] border border-[#1A244E] text-left transition-colors"
                >
                  <div className="text-xs font-bold text-white truncate">Elena Rostova</div>
                  <div className="text-[10px] text-cyan-400 font-mono">Quant • $179K</div>
                </button>
              </div>
            </div>

            <div className="text-center text-xs text-slate-400 pt-2">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="text-[#FFD700] hover:underline font-bold"
              >
                Sign Up Now
              </button>
            </div>
          </form>
        )}

        {/* ================================================================
            MODE 2: SIGN UP
           ================================================================ */}
        {mode === 'signup' && (
          <form onSubmit={handleSignUpSubmit} className="space-y-3.5 max-h-[70vh] overflow-y-auto pr-1">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Full Legal Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Jordan Hayes"
                  className="w-full px-3 py-2 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="jordan_crypto"
                  className="w-full px-3 py-2 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jordan@apexmail.com"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+1 555-0192"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Country
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs text-white focus:outline-none focus:border-[#0075FF]"
                >
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                  <option>Singapore</option>
                  <option>Switzerland</option>
                  <option>Germany</option>
                  <option>Australia</option>
                  <option>United Arab Emirates</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min. 8 chars, uppercase, number & symbol"
                className="w-full px-3 py-2 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
              />

              {/* Password strength bar */}
              {newPassword.length > 0 && (
                <div className="mt-1.5 flex items-center space-x-1">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`h-1 flex-1 rounded-full ${
                        strength >= step
                          ? strength === 4
                            ? 'bg-[#00FF88]'
                            : strength >= 2
                            ? 'bg-[#FFD700]'
                            : 'bg-red-400'
                          : 'bg-[#141D42]'
                      }`}
                    />
                  ))}
                  <span className="text-[10px] text-slate-400 ml-1">
                    {strength === 4 ? 'Strong' : strength >= 2 ? 'Medium' : 'Weak'}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full px-3 py-2 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Referral / Invitation Code (Optional)
              </label>
              <input
                type="text"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                placeholder="e.g. BX-MEDLEY99"
                className="w-full px-3 py-2 rounded-xl bg-[#080C1E] border border-[#1A244E] text-xs font-mono text-[#FFD700] uppercase placeholder-slate-500 focus:outline-none focus:border-[#FFD700]"
              />
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-start space-x-2 text-[11px] text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 rounded border-[#1A244E] text-[#0075FF] focus:ring-0 bg-[#080C1E]"
                />
                <span>
                  I certify that I am 18+ and agree to the{' '}
                  <span className="text-[#00A3FF] underline">User Agreement</span> and{' '}
                  <span className="text-[#00A3FF] underline">Privacy Policy</span>.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#FFD700] via-[#D49A1B] to-[#B47B09] hover:brightness-110 text-black font-extrabold text-xs shadow-lg shadow-[#FFD700]/20 transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  <span>Create Free Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center text-xs text-slate-400 pt-1">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-[#00A3FF] hover:underline font-bold"
              >
                Sign In
              </button>
            </div>
          </form>
        )}

        {/* ================================================================
            MODE 3: OTP VERIFICATION
           ================================================================ */}
        {(mode === 'otp' || mode === '2fa') && (
          <div className="space-y-5">
            <div className="flex justify-center space-x-2">
              {otpDigits.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-input-${i}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  className="w-11 h-12 text-center text-lg font-mono font-bold bg-[#080C1E] border border-[#1E2B5C] rounded-xl text-[#00FF88] focus:border-[#00FF88] focus:outline-none"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setOtpDigits(['9', '3', '2', '1', '4', '5']);
              }}
              className="w-full py-1.5 rounded-lg bg-[#0E1538] hover:bg-[#141F4E] text-[11px] text-slate-300 font-mono transition-colors"
            >
              Autofill Demo OTP: [ 9 3 2 1 4 5 ]
            </button>

            <button
              type="button"
              onClick={handleVerifyOtp}
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00FF88] to-[#00A3FF] hover:brightness-110 text-black font-extrabold text-sm shadow-lg shadow-[#00FF88]/20 transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  <span>Verify & Unlock Platform</span>
                  <CheckCircle2 className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center text-xs text-slate-400">
              Didn't receive code?{' '}
              <button
                type="button"
                onClick={() => pushNotification('Code Resent', 'A new 6-digit verification code has been dispatched.', 'system')}
                className="text-[#00A3FF] hover:underline font-bold"
              >
                Resend Code (30s)
              </button>
            </div>
          </div>
        )}

        {/* ================================================================
            MODE 4: FORGOT PASSWORD
           ================================================================ */}
        {mode === 'forgot' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Registered Email Address
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C1E] border border-[#1A244E] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#0075FF]"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setSuccessMsg('Recovery email sent with password reset link!');
                setTimeout(() => setMode('login'), 2000);
              }}
              className="w-full py-2.5 rounded-xl bg-[#0075FF] hover:bg-[#0060DF] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              Send Password Reset Link
            </button>
            <div className="text-center text-xs text-slate-400">
              Remember your password?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-[#00A3FF] hover:underline font-bold"
              >
                Back to Sign In
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
