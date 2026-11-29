import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth, ADMIN_CREDENTIALS } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import {
  ShieldCheck,
  Lock,
  Mail,
  ArrowRight,
  User,
  Building2,
  Shield,
  Sparkles,
  KeyRound,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Info
} from 'lucide-react';

export function LoginPage() {
  const { login, loginAs } = useAuth();
  const { addToast } = useNotification();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Active role tab: 'candidate' | 'hr' | 'admin'
  const initialRole = searchParams.get('role');
  const [activeTab, setActiveTab] = useState(
    initialRole === 'hr' ? 'hr' : (initialRole === 'admin' ? 'admin' : 'candidate')
  );

  const [identifier, setIdentifier] = useState(
    initialRole === 'admin' ? 'admin@offertrust.org' : (initialRole === 'hr' ? 'hr@techcorp.com' : 'candidate@demo.com')
  );
  const [password, setPassword] = useState(initialRole === 'admin' ? 'Admin@OfferTrust2026!' : 'password123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Switch tab and adapt default values
  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
    if (tab === 'candidate') {
      setIdentifier('candidate@demo.com');
      setPassword('password123');
    } else if (tab === 'hr') {
      setIdentifier('hr@techcorp.com');
      setPassword('password123');
    } else if (tab === 'admin') {
      setIdentifier(ADMIN_CREDENTIALS.userId);
      setPassword(ADMIN_CREDENTIALS.password);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier) {
      addToast('Please enter your email or user ID.', 'warning');
      return;
    }

    setIsLoading(true);
    const res = await login(identifier, password, activeTab);
    setIsLoading(false);

    if (res.success) {
      addToast(`Welcome back, ${res.user.name}!`, 'success');
      if (res.user.role === 'admin') navigate('/admin-dashboard');
      else if (res.user.role === 'hr') navigate('/hr-dashboard');
      else navigate('/candidate-dashboard');
    } else {
      addToast(res.error || 'Login failed. Please check credentials.', 'error');
    }
  };

  const handleQuickDemo = (role) => {
    loginAs(role);
    addToast(`Authenticated as demo ${role.toUpperCase()}!`, 'info');
    if (role === 'admin') navigate('/admin-dashboard');
    else if (role === 'hr') navigate('/hr-dashboard');
    else navigate('/candidate-dashboard');
  };

  const fillAdminCredentials = () => {
    setActiveTab('admin');
    setIdentifier(ADMIN_CREDENTIALS.userId);
    setPassword(ADMIN_CREDENTIALS.password);
    addToast('Admin credentials loaded: admin@offertrust.org / Admin@OfferTrust2026!', 'info');
  };

  return (
    <div className="min-h-screen bg-[#F4F7FF] dark:bg-[#070B19] text-[#0A1128] dark:text-white flex flex-col font-sans selection:bg-[#39FF14] selection:text-[#0A1128] transition-colors duration-300">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
        {/* Cyber Neon Ambient Glows */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-r from-[#2B2BFF]/10 via-[#39FF14]/10 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100/30 dark:bg-white/[0.03] rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-lg w-full space-y-6 relative z-10">
          {/* Header & Animated Floating Logo */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#14171E] border border-slate-200 dark:border-[#39FF14]/40 flex items-center justify-center text-[#2B2BFF] dark:text-[#39FF14] mx-auto shadow-md dark:shadow-glow-lime animate-float">
              <ShieldCheck className="w-7 h-7 stroke-[2.2]" />
            </div>
            <h1 className="text-3xl font-heading font-black text-[#0A1128] dark:text-white tracking-tight">
              Sign In to Offer<span className="text-[#2B2BFF] dark:text-[#39FF14]">Trust</span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select your persona below to authenticate into your secure dashboard.
            </p>
          </div>

          {/* Role Selection Tabs */}
          <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-100 dark:bg-[#14171E] border border-slate-200 dark:border-white/10 rounded-2xl backdrop-blur-xl">
            <button
              type="button"
              onClick={() => handleTabSwitch('candidate')}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'candidate'
                  ? 'bg-[#2B2BFF] text-white dark:bg-[#39FF14] dark:text-[#0A1128] font-black shadow-md dark:shadow-glow-lime'
                  : 'text-slate-500 dark:text-slate-400 hover:text-[#0A1128] dark:hover:text-white hover:bg-white dark:hover:bg-white/5'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Candidate</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabSwitch('hr')}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'hr'
                  ? 'bg-[#2B2BFF] text-white dark:bg-[#39FF14] dark:text-[#0A1128] font-black shadow-md dark:shadow-glow-lime'
                  : 'text-slate-500 dark:text-slate-400 hover:text-[#0A1128] dark:hover:text-white hover:bg-white dark:hover:bg-white/5'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>HR / Company</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabSwitch('admin')}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-[#0A1128] text-white dark:bg-white dark:text-[#0A1128] font-black shadow-md'
                  : 'text-slate-500 dark:text-slate-400 hover:text-[#0A1128] dark:hover:text-white hover:bg-white dark:hover:bg-white/5'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </button>
          </div>

          {/* Form Card */}
          <div className="bg-white dark:bg-[#0A1128] border border-slate-200/90 dark:border-white/10 p-6 sm:p-8 space-y-5 rounded-3xl backdrop-blur-xl shadow-lg dark:shadow-glass-lg">
            {/* Context Badge for Selected Role */}
            {activeTab === 'admin' ? (
              <div className="bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-white/20 p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#0A1128] dark:text-white">
                    <KeyRound className="w-4 h-4 text-[#2B2BFF] dark:text-[#39FF14]" />
                    <span className="text-xs font-black uppercase tracking-wider">Specific Admin Credentials</span>
                  </div>
                  <span className="text-[10px] bg-blue-100 text-[#2B2BFF] dark:bg-[#39FF14]/15 dark:text-[#39FF14] border border-blue-200 dark:border-[#39FF14]/30 px-2 py-0.5 rounded-full font-bold">
                    Level 4 Clearance
                  </span>
                </div>
                
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Admin governance access requires the dedicated security account:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono bg-white dark:bg-white/[0.04] p-3 rounded-xl border border-slate-200 dark:border-white/10">
                  <div>
                    <span className="text-slate-400 block text-[10px] font-sans font-semibold">ADMIN USER ID:</span>
                    <span className="text-[#2B2BFF] dark:text-[#39FF14] font-bold select-all">admin@offertrust.org</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] font-sans font-semibold">MASTER PASSWORD:</span>
                    <span className="text-[#0A1128] dark:text-white font-bold select-all">Admin@OfferTrust2026!</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={fillAdminCredentials}
                  className="w-full text-center py-2 bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-[#0A1128] dark:text-white rounded-xl text-xs font-semibold transition-all border border-slate-200 dark:border-white/10 cursor-pointer"
                >
                  ⚡ Auto-Fill Specific Admin Credentials
                </button>
              </div>
            ) : activeTab === 'hr' ? (
              <div className="bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-white/10 p-3.5 rounded-2xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-[#39FF14]/10 flex items-center justify-center text-[#2B2BFF] dark:text-[#39FF14]">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0A1128] dark:text-white">HR & Enterprise Sign In</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Verify candidate offers and manage enterprise records</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleQuickDemo('hr')}
                  className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-[#2B2BFF] dark:bg-[#39FF14]/15 dark:hover:bg-[#39FF14]/25 dark:text-[#39FF14] border border-blue-200 dark:border-[#39FF14]/30 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer"
                >
                  Demo TCS HR
                </button>
              </div>
            ) : (
              <div className="bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-white/10 p-3.5 rounded-2xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-[#39FF14]/10 flex items-center justify-center text-[#2B2BFF] dark:text-[#39FF14]">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0A1128] dark:text-white">Candidate Sign In</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Upload offers, run AI checks & set salary consent</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleQuickDemo('candidate')}
                  className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-[#2B2BFF] dark:bg-[#39FF14]/15 dark:hover:bg-[#39FF14]/25 dark:text-[#39FF14] border border-blue-200 dark:border-[#39FF14]/30 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer"
                >
                  Demo Alex Morgan
                </button>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#0A1128] dark:text-white block mb-1">
                  {activeTab === 'admin' ? 'Admin Master User ID or Email *' : (activeTab === 'hr' ? 'Work Email Address *' : 'Candidate Email Address *')}
                </label>
                <div className="relative">
                  {activeTab === 'admin' ? (
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  ) : activeTab === 'hr' ? (
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  ) : (
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  )}
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder={activeTab === 'admin' ? 'admin@offertrust.org' : (activeTab === 'hr' ? 'hr@techcorp.com' : 'candidate@demo.com')}
                    className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-[#2B2BFF]/30 dark:focus:ring-[#39FF14]/30 focus:border-[#2B2BFF] dark:focus:border-[#39FF14] bg-slate-50 dark:bg-[#070B19] text-[#0A1128] dark:text-white placeholder-slate-400 transition-all font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#0A1128] dark:text-white block mb-1">
                  {activeTab === 'admin' ? 'Master Security Key (Password) *' : 'Account Password *'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={activeTab === 'admin' ? 'Admin@OfferTrust2026!' : '••••••••'}
                    className="w-full text-xs pl-10 pr-10 py-3 rounded-xl border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-[#2B2BFF]/30 dark:focus:ring-[#39FF14]/30 focus:border-[#2B2BFF] dark:focus:border-[#39FF14] bg-slate-50 dark:bg-[#070B19] text-[#0A1128] dark:text-white placeholder-slate-400 transition-all font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-xs font-heading font-black tracking-wide transition-all hover:scale-[1.01] active:scale-[0.99] mt-2 cursor-pointer bg-[#2B2BFF] hover:bg-[#1A1AFF] dark:bg-[#39FF14] dark:hover:bg-[#32E612] text-white dark:text-[#0A1128] shadow-[0_0_20px_rgba(43,43,255,0.35)] dark:shadow-[0_0_20px_rgba(57,255,20,0.35)]"
              >
                <span>{isLoading ? 'Authenticating Credentials...' : (activeTab === 'admin' ? 'Authorize Master Admin Access' : `Sign In as ${activeTab === 'hr' ? 'HR / Company' : 'Candidate'}`)}</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </form>

            {/* Bottom Navigation & Sign Up Links */}
            <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-white/10 space-y-2">
              {activeTab === 'admin' ? (
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Administrator accounts cannot be self-registered.{' '}
                  <span className="text-[#2B2BFF] dark:text-[#39FF14] font-semibold">Strict platform governance active.</span>
                </p>
              ) : activeTab === 'hr' ? (
                <div>
                  New company or enterprise?{' '}
                  <Link to="/register?role=hr" className="text-[#2B2BFF] dark:text-[#39FF14] font-bold hover:underline">
                    Sign Up as HR / Company
                  </Link>
                </div>
              ) : (
                <div>
                  Don't have a candidate account?{' '}
                  <Link to="/register?role=candidate" className="text-[#2B2BFF] dark:text-[#39FF14] font-bold hover:underline">
                    Sign Up as Candidate
                  </Link>
                </div>
              )}

              <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 pt-1">
                <Link to="/register?role=candidate" className="hover:text-[#2B2BFF] dark:hover:text-[#39FF14] transition-colors">
                  Candidate Sign Up
                </Link>
                <span>•</span>
                <Link to="/register?role=hr" className="hover:text-[#2B2BFF] dark:hover:text-[#39FF14] transition-colors">
                  HR / Company Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
