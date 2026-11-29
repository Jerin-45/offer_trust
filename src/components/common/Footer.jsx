import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Lock,
  CheckCircle2,
  FileText,
  Mail,
  Send,
  Building2,
  ExternalLink
} from 'lucide-react';

export function Footer() {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
    }
  };

  return (
    <footer className="bg-[#0A1128] text-white relative overflow-hidden border-t-4 border-[#2B2BFF] font-sans">
      {/* Decorative background doodles */}
      <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-[#2B2BFF]/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-96 h-96 rounded-full bg-[#39FF14]/5 blur-3xl pointer-events-none"></div>
      <div className="absolute top-12 left-10 w-32 h-32 rounded-full border border-dashed border-white/10 pointer-events-none"></div>

      {/* Security Advisory Ribbon */}
      <div className="bg-[#0E1736] border-b border-white/10 py-3.5 px-4 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-full bg-[#39FF14]/20 text-[#39FF14] flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-3.5 h-3.5" />
            </div>
            <span className="text-slate-300">
              <strong className="text-white font-heading">Recruitment Fraud Advisory:</strong> Legitimate enterprises never ask for caution deposits, training fees, or hardware fees during hiring.
            </span>
          </div>

          <Link
            to="/fraud-reporting"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#39FF14] hover:bg-[#32E612] text-[#0A1128] font-mono font-bold text-xs rounded-full shadow-[0_0_15px_rgba(57,255,20,0.4)] transition-all hover:scale-105"
          >
            <span>Report Scam</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand Info & Mission (Col 1-5) */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-2xl bg-[#2B2BFF] flex items-center justify-center text-white shadow-[0_0_20px_rgba(43,43,255,0.5)]">
                <ShieldCheck className="w-5 h-5 text-[#39FF14] stroke-[2.6]" />
              </div>
              <span className="text-xl font-heading font-black tracking-tight text-white">
                Offer<span className="text-[#39FF14]">Trust</span>
              </span>
              <span className="text-[9px] font-mono font-bold bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/40 px-2 py-0.5 rounded-full">
                SaaS PORTAL
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md font-normal">
              A transparent, cryptographic recruitment offer verification platform helping candidates, recruiters, and verified enterprises eliminate document forgery, dual employment fraud, and fake agency scams.
            </p>

            {/* Newsletter Subscription Form */}
            <div className="pt-2">
              <span className="text-xs font-mono font-bold text-[#39FF14] uppercase tracking-wider block mb-2">
                Subscribe to Scam Intelligence Updates:
              </span>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#39FF14] bg-[#39FF14]/15 p-3 rounded-2xl border border-[#39FF14]/40">
                  <CheckCircle2 className="w-4 h-4 text-[#39FF14]" />
                  <span>Subscribed to recruitment threat advisories!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-md">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="Enter your corporate email..."
                      required
                      className="w-full text-xs pl-10 pr-3 py-2.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-[#39FF14]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#39FF14] hover:bg-[#32E612] text-[#0A1128] font-mono font-bold text-xs rounded-full shadow-[0_0_15px_rgba(57,255,20,0.45)] hover:scale-105 active:scale-95 transition-all cursor-pointer flex-shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Links Column 1: Candidates (Col 6-7) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-heading font-black text-white uppercase tracking-wider pb-1 border-b border-white/10">
              For Candidates
            </h4>
            <ul className="space-y-2 text-xs font-mono text-slate-300">
              <li>
                <Link to="/candidate-dashboard" className="hover:text-[#39FF14] transition-colors">
                  Candidate Hub
                </Link>
              </li>
              <li>
                <Link to="/upload-offer" className="hover:text-[#39FF14] transition-colors">
                  Upload Offer
                </Link>
              </li>
              <li>
                <Link to="/verify-offer" className="hover:text-[#39FF14] transition-colors">
                  Verify Letter
                </Link>
              </li>
              <li>
                <Link to="/my-reports" className="hover:text-[#39FF14] transition-colors">
                  My Reports
                </Link>
              </li>
              <li>
                <Link to="/privacy-settings" className="hover:text-[#39FF14] transition-colors">
                  Salary Privacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Column 2: Companies (Col 8-9) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-heading font-black text-white uppercase tracking-wider pb-1 border-b border-white/10">
              For Enterprises
            </h4>
            <ul className="space-y-2 text-xs font-mono text-slate-300">
              <li>
                <Link to="/hr-dashboard" className="hover:text-[#39FF14] transition-colors">
                  Enterprise Desk
                </Link>
              </li>
              <li>
                <Link to="/company-verification" className="hover:text-[#39FF14] transition-colors">
                  Company Registry
                </Link>
              </li>
              <li>
                <Link to="/blacklist-directory" className="hover:text-[#39FF14] transition-colors">
                  Blacklist Registry
                </Link>
              </li>
              <li>
                <Link to="/hr-dashboard#fraud-responses" className="hover:text-[#39FF14] transition-colors">
                  Scam Alerts
                </Link>
              </li>
              <li>
                <Link to="/system-architecture" className="hover:text-[#39FF14] transition-colors">
                  Architecture Telemetry
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Column 3: Trust & Governance (Col 10-12) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-heading font-black text-white uppercase tracking-wider pb-1 border-b border-white/10">
              Trust & Governance
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-[#39FF14]" />
                <span className="font-mono">SHA-256 Cryptographic Hash</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#39FF14]" />
                <span className="font-mono">MCA Registered CIN Validation</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-[#39FF14]" />
                <span className="font-mono">GDPR & DPDP Consent Compliant</span>
              </div>
              <div className="pt-2">
                <Link
                  to="/admin-reports"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#39FF14] hover:underline"
                >
                  <span>Admin Triage Hub →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Badges */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>© {new Date().getFullYear()} OfferTrust Inc. All rights reserved. Designed for Modern Recruitment Integrity.</p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            <span>•</span>
            <Link to="/how-it-works" className="hover:text-white transition-colors">How It Works</Link>
            <span>•</span>
            <Link to="/privacy-settings" className="hover:text-white transition-colors">Security Standards</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
