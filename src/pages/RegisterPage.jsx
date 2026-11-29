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
    <div className="min-h-screen bg-[#0A0B0E] flex flex-col font-sans selection:bg-[#CCFF00]/30 selection:text-[#CCFF00]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
        {/* Cyber Neon Ambient Glows */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-r from-[#CCFF00]/10 via-[#A3E635]/5 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/[0.03] rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-xl w-full space-y-6 relative z-10">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#14171E] border border-[#CCFF00]/40 flex items-center justify-center text-[#CCFF00] mx-auto shadow-glow-lime animate-float">
              <ShieldCheck className="w-7 h-7 stroke-[2.2]" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              Create Your Offer<span className="text-[#CCFF00]">Trust</span> Account
            </h1>
            <p className="text-xs text-slate-400">
              Sign up as a Candidate or HR / Company to access verified recruitment workflows.
            </p>
          </div>

          <div className="bg-[#14171E]/90 border border-white/10 p-6 sm:p-8 space-y-6 rounded-3xl backdrop-blur-xl shadow-glass-lg">
            {/* Account Role Selector: Candidate vs HR / Company */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-white block">Choose Your Account Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('candidate')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    role === 'candidate'
                      ? 'bg-[#CCFF00] border-[#CCFF00] text-[#0A0B0E] font-black shadow-glow-lime'
                      : 'bg-[#0A0B0E] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <User className={`w-5 h-5 ${role === 'candidate' ? 'text-[#0A0B0E]' : 'text-[#CCFF00]'}`} />
                    <span className="text-sm font-bold block">Candidate</span>
                  </div>
                  <p className={`text-[11px] leading-relaxed ${role === 'candidate' ? 'text-[#0A0B0E]/85' : 'text-slate-400'}`}>
                    Job seekers uploading offers, checking fraud risks & managing salary privacy.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('hr')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    role === 'hr'
                      ? 'bg-[#CCFF00] border-[#CCFF00] text-[#0A0B0E] font-black shadow-glow-lime'
                      : 'bg-[#0A0B0E] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 className={`w-5 h-5 ${role === 'hr' ? 'text-[#0A0B0E]' : 'text-[#CCFF00]'}`} />
                    <span className="text-sm font-bold block">HR / Company</span>
                  </div>
                  <p className={`text-[11px] leading-relaxed ${role === 'hr' ? 'text-[#0A0B0E]/85' : 'text-slate-400'}`}>
                    Enterprises verifying candidate offers, tracking duplicates & company credentials.
                  </p>
                </button>
              </div>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-white block mb-1">Full Legal Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={role === 'candidate' ? 'e.g. Alex Morgan' : 'e.g. Sarah Jenkins'}
                      className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder-slate-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-white block mb-1">
                    {role === 'hr' ? 'Work / Corporate Email *' : 'Email Address *'}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={role === 'hr' ? 'e.g. hr@company.com' : 'e.g. alex@example.com'}
                      className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder-slate-500 transition-all font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Company Specific Fields */}
              {role === 'hr' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label className="text-xs font-bold text-white block mb-1">Company / Organization *</label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Tata Consultancy Services"
                        className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder-slate-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-white block mb-1">Corporate CIN / Reg Number</label>
                    <div className="relative">
                      <Hash className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        value={cin}
                        onChange={(e) => setCin(e.target.value)}
                        placeholder="e.g. L22210MH1995PLC084781"
                        className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder-slate-500 transition-all font-mono uppercase"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-white block mb-1">Professional Title / Designation</label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={role === 'candidate' ? 'e.g. Senior Frontend Engineer' : 'e.g. VP Talent Acquisition'}
                    className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder-slate-500 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-white block mb-1">Password *</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="•••••••• (Min 6 chars)"
                      className="w-full text-xs pl-10 pr-10 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder-slate-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-slate-500 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-white block mb-1">Confirm Password *</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full text-xs pl-10 pr-4 py-3 rounded-xl border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/30 focus:border-[#CCFF00] bg-[#0A0B0E] text-white placeholder-slate-500 transition-all"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black tracking-wide shadow-glow-lime transition-all hover:scale-[1.01] active:scale-[0.99] mt-3 cursor-pointer"
              >
                <span>{isLoading ? 'Creating Secure Account...' : `Complete ${role === 'hr' ? 'HR / Company' : 'Candidate'} Registration`}</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </form>

            {/* Admin Security Callout */}
            <div className="bg-[#0A0B0E] border border-white/10 p-3.5 rounded-2xl flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-400">
                <Shield className="w-4 h-4 text-white flex-shrink-0" />
                <span className="text-[11px] leading-tight">
                  Need Master Admin Access? Admin accounts are provisioned via system security governance only.
                </span>
              </div>
              <Link
                to="/login?role=admin"
                className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[10px] font-bold border border-white/15 transition-all whitespace-nowrap"
              >
                Admin Login
              </Link>
            </div>

            {/* Sign In Links */}
            <div className="text-center text-xs text-slate-400 pt-3 border-t border-white/10">
              Already have an account?{' '}
              <Link to={`/login?role=${role}`} className="text-[#CCFF00] font-bold hover:underline">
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
