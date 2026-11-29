import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, ExternalLink, AlertCircle, FileText, CheckCircle2, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0A0B0E] text-slate-300 border-t border-white/10 font-sans shadow-[0_-4px_30px_rgba(0,0,0,0.5)]">
      {/* Upper Advisory Banner - Midnight Lime Accent Banner */}
      <div className="bg-[#14171E] text-white py-3 px-4 border-b border-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-full bg-[#CCFF00]/15 text-[#CCFF00] flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(204,255,0,0.2)]">
              <AlertCircle className="w-3.5 h-3.5" />
            </div>
            <span>
              <strong className="font-bold text-white">Recruitment Security Advisory:</strong> Legitimate enterprises never ask for refundable deposits, registration fees, or equipment payments during recruitment.
            </span>
          </div>
          <Link
            to="/fraud-reporting"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] font-extrabold text-xs rounded-full shadow-[0_0_15px_rgba(204,255,0,0.35)] transition-all hover:scale-105 active:scale-95"
          >
            <span>Report Incident</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#CCFF00] flex items-center justify-center text-[#0A0B0E] shadow-[0_0_20px_rgba(204,255,0,0.4)]">
                <ShieldCheck className="w-6 h-6 stroke-[2.4]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-black tracking-tight text-white">
                    Offer<span className="text-[#CCFF00]">Trust</span>
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]/30">
                    Enterprise
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium">Recruitment Offer Verification & Trust Portal</p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              OfferTrust empowers job seekers, HR leaders, and enterprises to detect counterfeit recruitment letters, eliminate duplicate hiring claims, and foster transparent, consent-governed salary sharing.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
              <span className="inline-flex items-center gap-1.5 bg-white/[0.05] px-3.5 py-1.5 rounded-full border border-white/10 text-white font-medium shadow-xs backdrop-blur-md">
                <Lock className="w-3.5 h-3.5 text-[#CCFF00]" />
                SHA-256 Tamper-Proof
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/[0.05] px-3.5 py-1.5 rounded-full border border-white/10 text-white font-medium shadow-xs backdrop-blur-md">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#CCFF00]" />
                MCA & CIN Validated
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/[0.05] px-3.5 py-1.5 rounded-full border border-white/10 text-white font-medium shadow-xs backdrop-blur-md">
                <FileText className="w-3.5 h-3.5 text-white" />
                ISO 27001 Ready
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 pb-1 border-b border-white/10">
              Core Portals
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/candidate-dashboard" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Candidate Dashboard
                </Link>
              </li>
              <li>
                <Link to="/hr-dashboard" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  HR / Company Desk
                </Link>
              </li>
              <li>
                <Link to="/admin-dashboard" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Admin Governance Bureau
                </Link>
              </li>
              <li>
                <Link to="/company-verification" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Company Directory
                </Link>
              </li>
              <li>
                <Link to="/system-architecture" className="text-[#CCFF00] font-semibold hover:underline">
                  20 System Concepts
                </Link>
              </li>
            </ul>
          </div>

          {/* Verification Tools */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 pb-1 border-b border-white/10">
              Verification Engine
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/verify-offer" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Offer Verification Dossier
                </Link>
              </li>
              <li>
                <Link to="/upload-offer" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Cryptographic File Ingestion
                </Link>
              </li>
              <li>
                <Link to="/blacklist-directory" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Evidence-Backed Blacklist
                </Link>
              </li>
              <li>
                <Link to="/fraud-reporting" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Recruitment Scam Intake
                </Link>
              </li>
              <li>
                <Link to="/verification-history" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Platform Audit Ledger
                </Link>
              </li>
            </ul>
          </div>

          {/* Privacy & Governance */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 pb-1 border-b border-white/10">
              Trust & Security
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/privacy-settings" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Consent Management & CTC
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Cryptographic Hashing Model
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-[#CCFF00] transition-colors">
                  Mission & Anti-Fraud Standards
                </Link>
              </li>
              <li>
                <span className="text-xs text-slate-500 block pt-1">
                  Compliance: MCA MCA-21, DPDP Act 2023, ISO 27001 SOC-2 Type II
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} OfferTrust Inc. All rights reserved. Built for recruitment security and trust.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-settings" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/how-it-works" className="hover:text-white transition-colors">Terms of Verification</Link>
            <Link to="/system-architecture" className="hover:text-[#CCFF00] transition-colors font-mono">System Health: 99.99%</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
