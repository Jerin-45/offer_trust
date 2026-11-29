import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  ShieldCheck,
  ShieldAlert,
  User,
  Building2,
  Lock,
  ChevronDown,
  LogOut,
  UploadCloud,
  FileSearch,
  AlertTriangle,
  History,
  Settings,
  Menu,
  X,
  Sparkles,
  Cpu,
  Layers,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Moon,
  Sun
} from 'lucide-react';

export function Navbar() {
  const { currentUser, logout, loginAs } = useAuth();
  const { theme, isNightMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [pagesMenuOpen, setPagesMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getDashboardPath = () => {
    if (!currentUser) return '/login';
    if (currentUser.role === 'admin') return '/admin-dashboard';
    if (currentUser.role === 'hr') return '/hr-dashboard';
    return '/candidate-dashboard';
  };

  const isActive = (path) => location.pathname === path;

  const scrollToSection = (id) => {
    if (location.pathname !== '/') {
      navigate('/' + id);
      return;
    }
    const elem = document.querySelector(id);
    if (elem) {
      if (window.__lenis) {
        window.__lenis.scrollTo(elem, { offset: -80 });
      } else {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 py-2 sm:py-3 px-3 sm:px-6">
      {/* Top Evaluation Persona Switcher */}
      <div className="max-w-7xl mx-auto mb-1.5 hidden md:flex items-center justify-between px-4 py-1 rounded-full bg-[#0A1128] dark:bg-[#050814] text-white text-[11px] font-mono border border-royal-500/20 dark:border-white/10 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39FF14] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39FF14]"></span>
          </span>
          <span className="font-bold text-white tracking-wide">EVALUATION SWITCHER:</span>
          <span className="text-slate-400">Test platform personas with one click:</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => { loginAs('candidate'); navigate('/candidate-dashboard'); }}
            className={`px-3 py-0.5 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
              currentUser?.role === 'candidate'
                ? 'bg-[#39FF14] text-[#0A1128] shadow-[0_0_12px_rgba(57,255,20,0.5)]'
                : 'bg-white/10 text-white/80 hover:text-white hover:bg-white/20'
            }`}
          >
            Candidate (Alex)
          </button>
          <button
            onClick={() => { loginAs('hr'); navigate('/hr-dashboard'); }}
            className={`px-3 py-0.5 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
              currentUser?.role === 'hr'
                ? 'bg-[#39FF14] text-[#0A1128] shadow-[0_0_12px_rgba(57,255,20,0.5)]'
                : 'bg-white/10 text-white/80 hover:text-white hover:bg-white/20'
            }`}
          >
            HR / Enterprise (Sarah)
          </button>
          <button
            onClick={() => { loginAs('admin'); navigate('/admin-dashboard'); }}
            className={`px-3 py-0.5 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
              currentUser?.role === 'admin'
                ? 'bg-[#39FF14] text-[#0A1128] shadow-[0_0_12px_rgba(57,255,20,0.5)]'
                : 'bg-white/10 text-white/80 hover:text-white hover:bg-white/20'
            }`}
          >
            Platform Admin (Evelyn)
          </button>
        </div>
      </div>

      {/* Main White / Dark Rounded Sticky Bar */}
      <div
        className={`max-w-7xl mx-auto rounded-full bg-white/95 dark:bg-[#0A1128]/95 backdrop-blur-xl border transition-all duration-300 px-4 sm:px-6 flex items-center justify-between ${
          isScrolled
            ? 'py-2.5 shadow-[0_12px_35px_rgba(10,17,40,0.12)] dark:shadow-[0_12px_35px_rgba(0,0,0,0.6)] border-[#2B2BFF]/25 dark:border-white/15'
            : 'py-3.5 shadow-[0_6px_25px_rgba(10,17,40,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] border-slate-200/90 dark:border-white/10'
        }`}
      >
        {/* Brand Logo on the Left */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-2xl bg-[#2B2BFF] flex items-center justify-center text-white shadow-[0_0_20px_rgba(43,43,255,0.4)] group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(57,255,20,0.6)] transition-all">
            <ShieldCheck className="w-5 h-5 text-[#39FF14] stroke-[2.6]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-heading font-black tracking-tight text-[#0A1128] dark:text-white">
                Offer<span className="text-[#2B2BFF] dark:text-[#39FF14]">Trust</span>
              </span>
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-[#39FF14]/20 text-[#15803D] dark:text-[#39FF14] border border-[#39FF14]/50 px-2 py-0.2 rounded-full">
                SaaS
              </span>
            </div>
            <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 leading-none hidden sm:block">Recruitment Offer Verification</p>
          </div>
        </Link>

        {/* Centered Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link
            to="/"
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all ${
              isActive('/')
                ? 'text-[#2B2BFF] dark:text-[#39FF14] bg-[#2B2BFF]/10 dark:bg-[#39FF14]/15 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] hover:bg-slate-100/70 dark:hover:bg-white/10'
            }`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all ${
              isActive('/about')
                ? 'text-[#2B2BFF] dark:text-[#39FF14] bg-[#2B2BFF]/10 dark:bg-[#39FF14]/15 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] hover:bg-slate-100/70 dark:hover:bg-white/10'
            }`}
          >
            About
          </Link>

          <button
            onClick={() => scrollToSection('#services')}
            className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-slate-600 dark:text-slate-300 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] hover:bg-slate-100/70 dark:hover:bg-white/10 transition-all cursor-pointer"
          >
            Services
          </button>

          <button
            onClick={() => scrollToSection('#pricing')}
            className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-slate-600 dark:text-slate-300 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] hover:bg-slate-100/70 dark:hover:bg-white/10 transition-all cursor-pointer"
          >
            Prices
          </button>

          {/* Pages Dropdown */}
          <div className="relative">
            <button
              onClick={() => setPagesMenuOpen(!pagesMenuOpen)}
              onMouseEnter={() => setPagesMenuOpen(true)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1 transition-all cursor-pointer ${
                pagesMenuOpen
                  ? 'text-[#2B2BFF] dark:text-[#39FF14] bg-[#2B2BFF]/10 dark:bg-[#39FF14]/15'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] hover:bg-slate-100/70 dark:hover:bg-white/10'
              }`}
            >
              <span>Pages</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${pagesMenuOpen ? 'rotate-180 text-[#2B2BFF] dark:text-[#39FF14]' : 'text-slate-400'}`} />
            </button>

            {pagesMenuOpen && (
              <div
                onMouseLeave={() => setPagesMenuOpen(false)}
                className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-[#0A1128] rounded-2xl shadow-[0_15px_40px_rgba(10,17,40,0.15)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.8)] border border-slate-200/90 dark:border-white/15 py-2.5 z-50 animate-in fade-in zoom-in-95 duration-150"
              >
                <div className="px-3 pb-2 border-b border-slate-100 dark:border-white/10">
                  <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Ecosystem Features
                  </span>
                </div>

                <div className="py-1">
                  <Link
                    to="/candidate-dashboard"
                    onClick={() => setPagesMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-[#2B2BFF] dark:text-[#39FF14]" />
                    <span>Candidate Dashboard</span>
                  </Link>
                  <Link
                    to="/hr-dashboard"
                    onClick={() => setPagesMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] transition-colors"
                  >
                    <Building2 className="w-3.5 h-3.5 text-[#2B2BFF] dark:text-[#39FF14]" />
                    <span>HR & Enterprise Portal</span>
                  </Link>
                  <Link
                    to="/admin-reports"
                    onClick={() => setPagesMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] transition-colors"
                  >
                    <ShieldAlert className="w-3.5 h-3.5 text-[#2B2BFF] dark:text-[#39FF14]" />
                    <span>Admin Fraud Triage</span>
                  </Link>
                  <Link
                    to="/verify-offer"
                    onClick={() => setPagesMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] transition-colors"
                  >
                    <FileSearch className="w-3.5 h-3.5 text-[#2B2BFF] dark:text-[#39FF14]" />
                    <span>Instant Offer Verifier</span>
                  </Link>
                  <Link
                    to="/fraud-reporting"
                    onClick={() => setPagesMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] transition-colors"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-[#FF9500]" />
                    <span>Report Fraud & Scams</span>
                  </Link>
                  <Link
                    to="/blacklist-directory"
                    onClick={() => setPagesMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#39FF14]" />
                    <span>Blacklist Directory</span>
                  </Link>
                  <Link
                    to="/system-architecture"
                    onClick={() => setPagesMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] transition-colors"
                  >
                    <Cpu className="w-3.5 h-3.5 text-[#2B2BFF] dark:text-[#39FF14]" />
                    <span>20 Architecture Concepts</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/how-it-works"
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all ${
              isActive('/how-it-works')
                ? 'text-[#2B2BFF] dark:text-[#39FF14] bg-[#2B2BFF]/10 dark:bg-[#39FF14]/15 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] hover:bg-slate-100/70 dark:hover:bg-white/10'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right Action: Day / Night Mode Switcher + Green CTA + User Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Day / Night Mode Segmented Pill Switcher */}
          <div
            className="flex items-center p-0.5 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200/90 dark:border-white/15 shadow-xs transition-all"
            role="group"
            aria-label="Color theme switcher (Day or Night mode)"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-label="Switch to Day Mode"
              aria-pressed={!isNightMode}
              title="Day Mode (Light)"
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                !isNightMode
                  ? 'bg-white text-[#0A1128] shadow-[0_2px_8px_rgba(10,17,40,0.12)] border border-slate-200/80 scale-102'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Sun className={`w-3.5 h-3.5 ${!isNightMode ? 'text-amber-500 stroke-[2.5]' : 'text-slate-400'}`} />
              <span className="hidden sm:inline">Day</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-label="Switch to Night Mode"
              aria-pressed={isNightMode}
              title="Night Mode (Dark)"
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                isNightMode
                  ? 'bg-[#0A1128] text-[#39FF14] shadow-[0_0_12px_rgba(57,255,20,0.45)] border border-[#39FF14]/40 scale-102'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Moon className={`w-3.5 h-3.5 ${isNightMode ? 'text-[#39FF14] stroke-[2.5]' : 'text-slate-400'}`} />
              <span className="hidden sm:inline">Night</span>
            </button>
          </div>

          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 p-1 pr-3 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-all cursor-pointer shadow-xs"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-[#2B2BFF]/30 dark:ring-[#39FF14]/40"
                />
                <div className="text-left text-xs leading-tight hidden sm:block">
                  <p className="font-bold text-[#0A1128] dark:text-white line-clamp-1">{currentUser.name}</p>
                  <p className="text-[10px] uppercase font-mono font-bold text-[#2B2BFF] dark:text-[#39FF14]">
                    {currentUser.role}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              </button>

              {dropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-60 bg-white dark:bg-[#0A1128] rounded-2xl shadow-[0_15px_40px_rgba(10,17,40,0.15)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.8)] border border-slate-200 dark:border-white/15 py-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                  onClick={() => setDropdownOpen(false)}
                >
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-white/10">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Signed in as</p>
                    <p className="text-xs font-bold text-[#0A1128] dark:text-white truncate">{currentUser.email}</p>
                  </div>
                  <div className="py-1">
                    <Link
                      to={getDashboardPath()}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14]"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#2B2BFF] dark:text-[#39FF14]" />
                      <span>My Dashboard</span>
                    </Link>
                    <Link
                      to="/my-reports"
                      className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14]"
                    >
                      <AlertTriangle className="w-4 h-4 text-[#FF9500]" />
                      <span>My Reports</span>
                    </Link>
                    <Link
                      to="/privacy-settings"
                      className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14]"
                    >
                      <Lock className="w-4 h-4 text-[#2B2BFF] dark:text-[#39FF14]" />
                      <span>Privacy & Consent</span>
                    </Link>
                  </div>
                  <div className="border-t border-slate-100 dark:border-white/10 pt-1">
                    <button
                      onClick={logout}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 text-xs font-semibold text-[#DC2626] hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-1.5 text-xs font-mono font-bold text-slate-700 dark:text-slate-300 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] rounded-full transition-colors"
              >
                Sign In
              </Link>
            </div>
          )}

          {/* Neon-Green "Get a Demo" Button */}
          <Link
            to="/verify-offer"
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 bg-[#39FF14] hover:bg-[#32E612] text-[#0A1128] font-mono font-bold rounded-full text-xs shadow-[0_0_20px_rgba(57,255,20,0.45)] hover:shadow-[0_0_30px_rgba(57,255,20,0.7)] hover:scale-105 active:scale-95 transition-all btn-sliding-fill-green"
          >
            <span>Get a Demo</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#2B2BFF] dark:text-[#39FF14]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto bg-white dark:bg-[#0A1128] rounded-3xl p-5 shadow-[0_15px_40px_rgba(10,17,40,0.15)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.8)] border border-slate-200/90 dark:border-white/15 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
          {/* Mobile Day & Night Mode Switcher Card */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">Theme Mode</span>
              <span className="text-[#0A1128] dark:text-[#39FF14] text-[11px]">
                {isNightMode ? '🌙 Night Mode Active' : '☀️ Day Mode Active'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                  !isNightMode
                    ? 'bg-white text-[#0A1128] border-slate-300 shadow-xs'
                    : 'bg-transparent text-slate-500 border-transparent hover:bg-white/5'
                }`}
              >
                <Sun className={`w-4 h-4 ${!isNightMode ? 'text-amber-500' : 'text-slate-400'}`} />
                <span>Day Mode</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                  isNightMode
                    ? 'bg-[#0A1128] text-[#39FF14] border-[#39FF14]/50 shadow-[0_0_12px_rgba(57,255,20,0.3)]'
                    : 'bg-transparent text-slate-500 border-transparent hover:bg-slate-200/60'
                }`}
              >
                <Moon className={`w-4 h-4 ${isNightMode ? 'text-[#39FF14]' : 'text-slate-400'}`} />
                <span>Night Mode</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100 dark:border-white/10">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-xs font-mono font-bold text-slate-800 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14]"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-xs font-mono font-bold text-slate-800 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14]"
            >
              About
            </Link>
            <button
              onClick={() => { scrollToSection('#services'); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2 rounded-xl text-xs font-mono font-bold text-slate-800 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14]"
            >
              Services
            </button>
            <button
              onClick={() => { scrollToSection('#pricing'); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2 rounded-xl text-xs font-mono font-bold text-slate-800 dark:text-slate-200 hover:bg-[#2B2BFF]/10 hover:text-[#2B2BFF] dark:hover:text-[#39FF14]"
            >
              Prices
            </button>
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block px-1">
              Portals & Verification Tools
            </span>
            <Link
              to="/verify-offer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              <span>Instant Offer Verification</span>
              <FileSearch className="w-4 h-4 text-[#2B2BFF] dark:text-[#39FF14]" />
            </Link>
            <Link
              to="/candidate-dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              <span>Candidate Dashboard</span>
              <User className="w-4 h-4 text-[#2B2BFF] dark:text-[#39FF14]" />
            </Link>
            <Link
              to="/hr-dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              <span>HR Enterprise Desk</span>
              <Building2 className="w-4 h-4 text-[#2B2BFF] dark:text-[#39FF14]" />
            </Link>
            <Link
              to="/admin-reports"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              <span>Admin Fraud Triage</span>
              <ShieldAlert className="w-4 h-4 text-[#2B2BFF] dark:text-[#39FF14]" />
            </Link>
            <Link
              to="/fraud-reporting"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              <span>Report a Problem / Scam</span>
              <AlertTriangle className="w-4 h-4 text-[#FF9500]" />
            </Link>
            <Link
              to="/blacklist-directory"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
            >
              <span>Blacklist Directory</span>
              <ShieldCheck className="w-4 h-4 text-[#39FF14]" />
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
            {!currentUser && (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center py-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 rounded-full"
              >
                Sign In
              </Link>
            )}
            <Link
              to="/verify-offer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2 bg-[#39FF14] text-[#0A1128] font-mono font-bold text-xs rounded-full shadow-glow-green"
            >
              Get a Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
