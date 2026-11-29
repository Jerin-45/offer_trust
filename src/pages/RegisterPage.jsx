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
  User,
  Building2,
  Shield,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Briefcase,
  Hash,
  Eye,
  EyeOff
} from 'lucide-react';

export function RegisterPage() {
  const { register } = useAuth();
  const { addToast } = useNotification();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Role: strictly 'candidate' or 'hr' (Admin cannot self-register)
  const initialRole = searchParams.get('role');
  const [role, setRole] = useState(initialRole === 'hr' ? 'hr' : 'candidate');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [title, setTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [cin, setCin] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      addToast('Please fill out all required fields.', 'warning');
      return;
    }

    if (password !== confirmPassword) {
      addToast('Passwords do not match. Please verify.', 'warning');
      return;
    }

    if (password.length < 6) {
      addToast('Password must be at least 6 characters long.', 'warning');
      return;
    }

    if (role === 'hr' && !companyName) {
      addToast('Please enter your Company / Organization name.', 'warning');
      return;
    }

    setIsLoading(true);
    const res = await register({
      name,
      email,
      password,
      role,
      title: title || (role === 'candidate' ? 'Software Professional' : 'Talent Acquisition Partner'),
      companyName: role === 'hr' ? companyName : undefined,
      cin: role === 'hr' ? cin : undefined
    });
    setIsLoading(false);

    if (res.success) {
      addToast(`Account created successfully! Welcome to OfferTrust, ${name}.`, 'success');
      if (role === 'hr') navigate('/hr-dashboard');
      else navigate('/candidate-dashboard');
    } else {
      addToast(res.error || 'Registration failed.', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FF] dark:bg-[#070B19] text-[#0A1128] dark:text-white flex flex-col font-sans selection:bg-[#39FF14] selection:text-[#0A1128] transition-colors duration-300">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
        {/* Cyber Neon Ambient Glows */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-r from-[#2B2BFF]/10 via-[#39FF14]/10 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100/30 dark:bg-white/[0.03] rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-xl w-full space-y-6 relative z-10">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#14171E] border border-slate-200 dark:border-[#39FF14]/40 flex items-center justify-center text-[#2B2BFF] dark:text-[#39FF14] mx-auto shadow-md dark:shadow-glow-lime animate-float">
              <ShieldCheck className="w-7 h-7 stroke-[2.2]" />
            </div>
            <h1 className="text-3xl font-heading font-black text-[#0A1128] dark:text-white tracking-tight">
              Create Your Offer<span className="text-[#2B2BFF] dark:text-[#39FF14]">Trust</span> Account
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sign up as a Candidate or HR / Company to access verified recruitment workflows.
            </p>
          </div>

          <div className="bg-white dark:bg-[#0A1128] border border-slate-200/90 dark:border-white/10 p-6 sm:p-8 space-y-6 rounded-3xl backdrop-blur-xl shadow-lg dark:shadow-glass-lg">
            {/* Account Role Selector: Candidate vs HR / Company */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#0A1128] dark:text-white block">Choose Your Account Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('candidate')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    role === 'candidate'
                      ? 'bg-[#2B2BFF] border-[#2B2BFF] text-white dark:bg-[#39FF14] dark:border-[#39FF14] dark:text-[#0A1128] font-black shadow-md dark:shadow-glow-lime'
                      : 'bg-slate-50 dark:bg-[#070B19] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#2B2BFF]/40 dark:hover:border-white/25 hover:text-[#0A1128] dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <User className={`w-5 h-5 ${role === 'candidate' ? (role === 'candidate' ? 'text-white dark:text-[#0A1128]' : 'text-slate-500') : 'text-[#2B2BFF] dark:text-[#39FF14]'}`} />
                    <span className="text-sm font-bold block">Candidate</span>
                  </div>
                  <p className={`text-[11px] leading-relaxed ${role === 'candidate' ? 'text-white/90 dark:text-[#0A1128]/85' : 'text-slate-500 dark:text-slate-400'}`}>
                    Job seekers uploading offers, checking fraud risks & managing salary privacy.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('hr')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    role === 'hr'
                      ? 'bg-[#2B2BFF] border-[#2B2BFF] text-white dark:bg-[#39FF14] dark:border-[#39FF14] dark:text-[#0A1128] font-black shadow-md dark:shadow-glow-lime'
                      : 'bg-slate-50 dark:bg-[#070B19] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#2B2BFF]/40 dark:hover:border-white/25 hover:text-[#0A1128] dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 className={`w-5 h-5 ${role === 'hr' ? 'text-white dark:text-[#0A1128]' : 'text-[#2B2BFF] dark:text-[#39FF14]'}`} />
                    <span className="text-sm font-bold block">HR / Company</span>
                  </div>
                  <p className={`text-[11px] leading-relaxed ${role === 'hr' ? 'text-white/90 dark:text-[#0A1128]/85' : 'text-slate-500 dark:text-slate-400'}`}>
                    Enterprises verifying candidate offers, tracking duplicates & company credentials.
                  </p>
                </button>
              </div>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#0A1128] dark:text-white block mb-1">Full Legal Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={role === 'candidate' ? 'e.g. Alex Morgan' : 'e.g. Sarah Jenkins'}
                      className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-[#2B2BFF]/30 dark:focus:ring-[#39FF14]/30 focus:border-[#2B2BFF] dark:focus:border-[#39FF14] bg-slate-50 dark:bg-[#070B19] text-[#0A1128] dark:text-white placeholder-slate-400 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#0A1128] dark:text-white block mb-1">
                    {role === 'hr' ? 'Work / Corporate Email *' : 'Email Address *'}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={role === 'hr' ? 'e.g. hr@company.com' : 'e.g. alex@example.com'}
                      className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-[#2B2BFF]/30 dark:focus:ring-[#39FF14]/30 focus:border-[#2B2BFF] dark:focus:border-[#39FF14] bg-slate-50 dark:bg-[#070B19] text-[#0A1128] dark:text-white placeholder-slate-400 transition-all font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Company Specific Fields */}
              {role === 'hr' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="text-xs font-bold text-[#0A1128] dark:text-white block mb-1">Company / Organization *</label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Tata Consultancy Services"
                        className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-[#2B2BFF]/30 dark:focus:ring-[#39FF14]/30 focus:border-[#2B2BFF] dark:focus:border-[#39FF14] bg-slate-50 dark:bg-[#070B19] text-[#0A1128] dark:text-white placeholder-slate-400 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#0A1128] dark:text-white block mb-1">Corporate CIN / Reg Number</label>
                    <div className="relative">
                      <Hash className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        value={cin}
                        onChange={(e) => setCin(e.target.value)}
                        placeholder="e.g. L22210MH1995PLC084781"
                        className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-[#2B2BFF]/30 dark:focus:ring-[#39FF14]/30 focus:border-[#2B2BFF] dark:focus:border-[#39FF14] bg-slate-50 dark:bg-[#070B19] text-[#0A1128] dark:text-white placeholder-slate-400 transition-all font-mono uppercase"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-[#0A1128] dark:text-white block mb-1">Professional Title / Designation</label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={role === 'candidate' ? 'e.g. Senior Frontend Engineer' : 'e.g. VP Talent Acquisition'}
                    className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-[#2B2BFF]/30 dark:focus:ring-[#39FF14]/30 focus:border-[#2B2BFF] dark:focus:border-[#39FF14] bg-slate-50 dark:bg-[#070B19] text-[#0A1128] dark:text-white placeholder-slate-400 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#0A1128] dark:text-white block mb-1">Password *</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="•••••••• (Min 6 chars)"
                      className="w-full text-xs pl-10 pr-10 py-3 rounded-xl border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-[#2B2BFF]/30 dark:focus:ring-[#39FF14]/30 focus:border-[#2B2BFF] dark:focus:border-[#39FF14] bg-slate-50 dark:bg-[#070B19] text-[#0A1128] dark:text-white placeholder-slate-400 transition-all"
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

                <div>
                  <label className="text-xs font-bold text-[#0A1128] dark:text-white block mb-1">Confirm Password *</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-[#2B2BFF]/30 dark:focus:ring-[#39FF14]/30 focus:border-[#2B2BFF] dark:focus:border-[#39FF14] bg-slate-50 dark:bg-[#070B19] text-[#0A1128] dark:text-white placeholder-slate-400 transition-all"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#2B2BFF] hover:bg-[#1A1AFF] dark:bg-[#39FF14] dark:hover:bg-[#32E612] text-white dark:text-[#0A1128] rounded-full text-xs font-heading font-black tracking-wide shadow-[0_0_20px_rgba(43,43,255,0.35)] dark:shadow-glow-lime transition-all hover:scale-[1.01] active:scale-[0.99] mt-3 cursor-pointer"
              >
                <span>{isLoading ? 'Creating Secure Account...' : `Complete ${role === 'hr' ? 'HR / Company' : 'Candidate'} Registration`}</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </form>

            {/* Admin Security Callout */}
            <div className="bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-white/10 p-3.5 rounded-2xl flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Shield className="w-4 h-4 text-[#2B2BFF] dark:text-white flex-shrink-0" />
                <span className="text-[11px] leading-tight">
                  Need Master Admin Access? Admin accounts are provisioned via system security governance only.
                </span>
              </div>
              <Link
                to="/login?role=admin"
                className="px-3 py-1 bg-white hover:bg-slate-100 dark:bg-white/10 dark:hover:bg-white/20 text-[#0A1128] dark:text-white rounded-lg text-[10px] font-bold border border-slate-200 dark:border-white/15 transition-all whitespace-nowrap"
              >
                Admin Login
              </Link>
            </div>

            {/* Sign In Links */}
            <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-white/10">
              Already have an account?{' '}
              <Link to={`/login?role=${role}`} className="text-[#2B2BFF] dark:text-[#39FF14] font-bold hover:underline">
                Sign in to {role === 'hr' ? 'HR / Company Portal' : 'Candidate Portal'}
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
