import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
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
  ArrowRight
} from 'lucide-react';

export function Navbar() {
  const { currentUser, logout, loginAs } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getDashboardPath = () => {
    if (!currentUser) return '/login';
    if (currentUser.role === 'admin') return '/admin-dashboard';
    if (currentUser.role === 'hr') return '/hr-dashboard';
    return '/candidate-dashboard';
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A0B0E]/85 backdrop-blur-2xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all">
      {/* Top Demo Bar - Midnight Black Persona Switcher */}
      <div className="bg-[#050608] backdrop-blur-xl text-white/90 px-4 py-1.5 text-xs border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CCFF00] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CCFF00]"></span>
            </span>
            <span className="text-white/90 font-bold text-[11px] uppercase tracking-wider">Evaluation Bar:</span>
            <span className="text-slate-400 hidden sm:inline text-xs">Switch persona:</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => { loginAs('candidate'); navigate('/candidate-dashboard'); }}
              className={`px-3 py-0.5 rounded-full text-[11px] font-semibold transition-all ${
                currentUser?.role === 'candidate'
                  ? 'bg-[#CCFF00] text-[#0A0B0E] font-bold shadow-[0_0_15px_rgba(204,255,0,0.4)]'
                  : 'bg-white/10 text-white/70 hover:text-white hover:bg-white/20'
              }`}
            >
              Candidate (Alex)
            </button>

            <button
              onClick={() => { loginAs('hr'); navigate('/hr-dashboard'); }}
              className={`px-3 py-0.5 rounded-full text-[11px] font-semibold transition-all ${
                currentUser?.role === 'hr'
                  ? 'bg-[#CCFF00] text-[#0A0B0E] font-bold shadow-[0_0_15px_rgba(204,255,0,0.4)]'
                  : 'bg-white/10 text-white/70 hover:text-white hover:bg-white/20'
              }`}
            >
              HR / Company (Sarah)
            </button>

            <button
              onClick={() => { loginAs('admin'); navigate('/admin-dashboard'); }}
              className={`px-3 py-0.5 rounded-full text-[11px] font-semibold transition-all ${
                currentUser?.role === 'admin'
                  ? 'bg-[#CCFF00] text-[#0A0B0E] font-bold shadow-[0_0_15px_rgba(204,255,0,0.4)]'
                  : 'bg-white/10 text-white/70 hover:text-white hover:bg-white/20'
              }`}
            >
              Admin (Evelyn)
            </button>
          </div>
        </div>
      </div>

      {/* Main Glass Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* OfferTrust Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-2xl bg-[#CCFF00] flex items-center justify-center text-[#0A0B0E] shadow-[0_0_20px_rgba(204,255,0,0.35)] group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(204,255,0,0.6)] transition-all">
              <ShieldCheck className="w-5 h-5 stroke-[2.6]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black tracking-tight text-white">
                  Offer<span className="text-[#CCFF00]">Trust</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]/30 px-2 py-0.5 rounded-full backdrop-blur-md">
                  VERIFIED
                </span>
              </div>
              <p className="text-[10px] font-medium text-slate-400 leading-none">Transparent Recruitment Portal</p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.04] p-1 rounded-full border border-white/10 backdrop-blur-md">
            <Link
              to="/"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                isActive('/') ? 'text-[#CCFF00] bg-white/[0.08] shadow-[0_0_15px_rgba(204,255,0,0.15)] font-bold' : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/how-it-works"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                isActive('/how-it-works') ? 'text-[#CCFF00] bg-white/[0.08] shadow-[0_0_15px_rgba(204,255,0,0.15)] font-bold' : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              How It Works
            </Link>
            <Link
              to="/company-verification"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                isActive('/company-verification') ? 'text-[#CCFF00] bg-white/[0.08] shadow-[0_0_15px_rgba(204,255,0,0.15)] font-bold' : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              For Companies
            </Link>
            <Link
              to="/verify-offer"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isActive('/verify-offer') ? 'text-[#CCFF00] bg-white/[0.08] shadow-[0_0_15px_rgba(204,255,0,0.15)] font-bold' : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <FileSearch className="w-3.5 h-3.5 text-[#CCFF00]" />
              Verify Offer
            </Link>
            <Link
              to="/blacklist-directory"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isActive('/blacklist-directory') ? 'text-[#CCFF00] bg-white/[0.08] shadow-[0_0_15px_rgba(204,255,0,0.15)] font-bold' : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              Blacklist
            </Link>
            <Link
              to="/fraud-reporting"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isActive('/fraud-reporting') ? 'text-[#CCFF00] bg-white/[0.08] shadow-[0_0_15px_rgba(204,255,0,0.15)] font-bold' : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 text-[#CCFF00]" />
              Report Fraud
            </Link>
            <Link
              to="/privacy-settings"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                isActive('/privacy-settings') ? 'text-[#CCFF00] bg-white/[0.08] shadow-[0_0_15px_rgba(204,255,0,0.15)] font-bold' : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              Security
            </Link>
          </nav>

          {/* User Section & Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2.5 p-1 pr-3 rounded-full border border-white/15 hover:border-[#CCFF00]/40 bg-white/[0.06] hover:bg-white/[0.1] backdrop-blur-md transition-all shadow-xs"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-[#CCFF00]/40"
                  />
                  <div className="text-left text-xs leading-tight">
                    <p className="font-bold text-white line-clamp-1">{currentUser.name}</p>
                    <p className="text-[10px] uppercase font-bold text-[#CCFF00]">
                      {currentUser.role}
                    </p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-0.5" />
                </button>

                {/* Dark Glass Popup Menu */}
                {dropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-64 bg-[#14171E]/95 backdrop-blur-2xl rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.8)] border border-white/15 py-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <div className="px-4 py-2.5 border-b border-white/10">
                      <p className="text-[11px] text-slate-400">Signed in as</p>
                      <p className="text-xs font-bold text-white truncate">{currentUser.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]/30 text-[10px] font-bold rounded-full">
                        {currentUser.role?.toUpperCase()} PORTAL
                      </span>
                    </div>

                    <div className="py-1">
                      <Link
                        to={getDashboardPath()}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-[#CCFF00]/15 hover:text-[#CCFF00] transition-colors"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#CCFF00]" />
                        Dashboard
                      </Link>

                      <Link
                        to="/upload-offer"
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-[#CCFF00]/15 hover:text-[#CCFF00] transition-colors"
                      >
                        <UploadCloud className="w-4 h-4 text-slate-400" />
                        Upload Offer Letter
                      </Link>

                      <Link
                        to="/verification-history"
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-[#CCFF00]/15 hover:text-[#CCFF00] transition-colors"
                      >
                        <History className="w-4 h-4 text-slate-400" />
                        Verification History
                      </Link>

                      {currentUser.role === 'candidate' && (
                        <Link
                          to="/my-reports"
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-[#CCFF00]/15 hover:text-[#CCFF00] transition-colors"
                        >
                          <AlertTriangle className="w-4 h-4 text-[#CCFF00]" />
                          My Fraud Reports
                        </Link>
                      )}

                      {currentUser.role === 'admin' && (
                        <Link
                          to="/admin-reports"
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#CCFF00] hover:bg-[#CCFF00]/15 transition-colors"
                        >
                          <ShieldAlert className="w-4 h-4 text-[#CCFF00]" />
                          Report Triage & Investigation
                        </Link>
                      )}

                      {currentUser.role === 'admin' && (
                        <Link
                          to="/system-architecture"
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#CCFF00] hover:bg-[#CCFF00]/15 transition-colors"
                        >
                          <Cpu className="w-4 h-4 text-[#CCFF00]" />
                          20 Concepts Architecture
                        </Link>
                      )}

                      <Link
                        to="/user-profile"
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-[#CCFF00]/15 hover:text-[#CCFF00] transition-colors"
                      >
                        <User className="w-4 h-4 text-slate-400" />
                        User Profile
                      </Link>

                      <Link
                        to="/privacy-settings"
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-[#CCFF00]/15 hover:text-[#CCFF00] transition-colors"
                      >
                        <Settings className="w-4 h-4 text-slate-400" />
                        Privacy & Consent
                      </Link>
                    </div>

                    <div className="border-t border-white/10 pt-1">
                      <button
                        onClick={logout}
                        className="flex items-center gap-2.5 w-full text-left px-4 py-2 text-xs font-semibold text-[#FF3B30] hover:bg-[#FF3B30]/15 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login?role=candidate"
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/login?role=admin"
                  className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white/80 hover:text-white hover:bg-white/10 rounded-full border border-white/15 transition-colors"
                  title="Specific Admin Login Portal"
                >
                  <Lock className="w-3 h-3 text-[#CCFF00]" />
                  <span>Admin Login</span>
                </Link>
                <Link
                  to="/register?role=candidate"
                  className="px-4 py-1.5 text-xs font-black text-[#0A0B0E] bg-[#CCFF00] hover:bg-[#D4FF00] rounded-full shadow-[0_0_20px_rgba(204,255,0,0.35)] hover:shadow-[0_0_30px_rgba(204,255,0,0.6)] transition-all hover:scale-105 active:scale-95"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Direct Dashboard Link */}
            {currentUser && (
              <Link
                to={getDashboardPath()}
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold rounded-full bg-white text-[#0A0B0E] hover:bg-slate-100 shadow-md transition-all hover:scale-105 active:scale-95"
              >
                Go to Dashboard
              </Link>
            )}
          </div>

          {/* Mobile menu hamburger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0B0E]/95 backdrop-blur-2xl border-b border-white/10 px-4 pt-3 pb-6 space-y-2">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-semibold text-white hover:bg-white/10"
          >
            Home
          </Link>
          <Link
            to="/how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-semibold text-white hover:bg-white/10"
          >
            How It Works
          </Link>
          <Link
            to="/verify-offer"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-semibold text-white hover:bg-white/10"
          >
            Verify Offer
          </Link>
          <Link
            to="/company-verification"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-semibold text-white hover:bg-white/10"
          >
            For Companies
          </Link>
          <Link
            to="/blacklist-directory"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-semibold text-white hover:bg-white/10"
          >
            Blacklist Directory
          </Link>
          <Link
            to="/fraud-reporting"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-semibold text-white hover:bg-white/10"
          >
            Report Fraud
          </Link>
          {currentUser?.role === 'candidate' && (
            <Link
              to="/my-reports"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#CCFF00] hover:bg-white/10"
            >
              My Fraud Reports
            </Link>
          )}
          {currentUser?.role === 'admin' && (
            <Link
              to="/admin-reports"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#CCFF00] hover:bg-white/10"
            >
              Report Triage & Investigation
            </Link>
          )}

          <div className="pt-3 border-t border-white/10">
            {currentUser ? (
              <div className="space-y-2">
                <Link
                  to={getDashboardPath()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center py-2 bg-[#CCFF00] text-[#0A0B0E] rounded-full text-xs font-bold shadow-[0_0_15px_rgba(204,255,0,0.3)]"
                >
                  Open Dashboard
                </Link>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="block w-full text-center py-1.5 text-[#FF3B30] text-xs font-semibold"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login?role=candidate"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2 border border-white/20 rounded-xl text-xs font-semibold text-white"
                  >
                    Candidate Sign In
                  </Link>
                  <Link
                    to="/login?role=hr"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2 border border-white/20 rounded-xl text-xs font-semibold text-white"
                  >
                    HR / Company Sign In
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login?role=admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2 border border-white/20 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
                  >
                    <Lock className="w-3 h-3 text-[#CCFF00]" />
                    <span>Admin Portal</span>
                  </Link>
                  <Link
                    to="/register?role=candidate"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2 bg-[#CCFF00] text-[#0A0B0E] rounded-xl text-xs font-bold shadow-xs"
                  >
                    Create Account
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
