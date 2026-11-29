import React from 'react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Building2,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Globe2,
  Zap,
  Fingerprint
} from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FF] dark:bg-[#070B19] text-[#0A1128] dark:text-white flex flex-col font-sans selection:bg-[#39FF14] selection:text-[#0A1128] transition-colors duration-300">
      <Navbar />

      <main className="flex-1 py-12 lg:py-20 relative overflow-hidden">
        {/* Ambient Decorative Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-200/40 dark:bg-blue-900/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#2B2BFF] dark:text-[#39FF14] uppercase tracking-wider bg-blue-100/80 dark:bg-blue-950/40 px-4 py-1.5 rounded-full border border-blue-200 dark:border-white/10">
              <Globe2 className="w-3.5 h-3.5 text-[#39FF14]" />
              Platform Mission & Standards
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-black text-[#0A1128] dark:text-white tracking-tight">
              Restoring Integrity to the Modern Recruitment Ecosystem
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              VerifyHire was created to solve a multi-billion dollar crisis: counterfeit recruitment letters, deceptive consultancy extortion, and duplicate hiring claims that undermine trust between job seekers and employers.
            </p>
          </div>

          {/* Core Vision & Problem Statement */}
          <div className="bg-white dark:bg-[#0A1128] border border-slate-200/90 dark:border-white/10 p-8 sm:p-12 space-y-6 rounded-3xl shadow-[0_10px_35px_rgba(10,17,40,0.06)]">
            <h2 className="text-2xl font-heading font-black text-[#0A1128] dark:text-white">The Problem We Are Solving</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="space-y-3 bg-red-50/60 dark:bg-red-950/20 p-6 rounded-2xl border border-red-100 dark:border-red-900/40">
                <h3 className="text-base font-heading font-bold text-[#DC2626] dark:text-red-400 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#DC2626] dark:text-red-400" />
                  Rampant Counterfeit Offers & Extortion
                </h3>
                <p>
                  Every year, tens of thousands of job seekers pay bogus "security deposits" or "training fees" to fraud rings posing as Tata Consultancy Services, Microsoft, Google, or Infosys. These syndicates use forged stamps and altered PDFs to dupe candidates.
                </p>
              </div>

              <div className="space-y-3 bg-blue-50/60 dark:bg-blue-950/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-900/40">
                <h3 className="text-base font-heading font-bold text-[#2B2BFF] dark:text-[#39FF14] flex items-center gap-2">
                  <Lock className="w-5 h-5 text-[#39FF14]" />
                  Lack of Cryptographic Verification & Privacy
                </h3>
                <p>
                  Until VerifyHire, employers had no standardized, privacy-preserving method to authenticate lateral candidates' claimed compensation or previous offers without leaking sensitive salary data to third-party background checkers.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Pillars */}
          <div className="space-y-6">
            <h2 className="text-2xl font-heading font-black text-[#0A1128] dark:text-white text-center">
              The Four Pillars of VerifyHire
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-[#0A1128] border border-slate-200/90 dark:border-white/10 p-6 space-y-3 rounded-3xl hover:border-[#39FF14] dark:hover:border-[#39FF14] transition-all shadow-xs hover:shadow-[0_12px_30px_rgba(57,255,20,0.2)] group hover:-translate-y-1">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-[#2B2BFF] dark:text-[#39FF14] flex items-center justify-center font-heading font-black text-sm border border-blue-100 dark:border-white/10">
                  01
                </div>
                <h3 className="text-base font-heading font-bold text-[#0A1128] dark:text-white group-hover:text-[#2B2BFF] dark:group-hover:text-[#39FF14] transition-colors">Cryptographic SHA-256 Fingerprinting</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Every offer document uploaded generates an immutable, collision-resistant 256-bit hash. Any byte change alters the hash completely, making tampering mathematically impossible to conceal.
                </p>
              </div>

              <div className="bg-white dark:bg-[#0A1128] border border-slate-200/90 dark:border-white/10 p-6 space-y-3 rounded-3xl hover:border-[#39FF14] dark:hover:border-[#39FF14] transition-all shadow-xs hover:shadow-[0_12px_30px_rgba(57,255,20,0.2)] group hover:-translate-y-1">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-[#2B2BFF] dark:text-[#39FF14] flex items-center justify-center font-heading font-black text-sm border border-blue-100 dark:border-white/10">
                  02
                </div>
                <h3 className="text-base font-heading font-bold text-[#0A1128] dark:text-white group-hover:text-[#2B2BFF] dark:group-hover:text-[#39FF14] transition-colors">Corporate Registry & DNS Validation</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  We cross-examine extracted entity names against Ministry of Corporate Affairs (MCA) records, CIN numbers, and authenticated enterprise DNS MX records to eradicate generic webmail impostors.
                </p>
              </div>

              <div className="bg-white dark:bg-[#0A1128] border border-slate-200/90 dark:border-white/10 p-6 space-y-3 rounded-3xl hover:border-[#39FF14] dark:hover:border-[#39FF14] transition-all shadow-xs hover:shadow-[0_12px_30px_rgba(57,255,20,0.2)] group hover:-translate-y-1">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-[#2B2BFF] dark:text-[#39FF14] flex items-center justify-center font-heading font-black text-sm border border-blue-100 dark:border-white/10">
                  03
                </div>
                <h3 className="text-base font-heading font-bold text-[#0A1128] dark:text-white group-hover:text-[#2B2BFF] dark:group-hover:text-[#39FF14] transition-colors">Consent-Driven Compensation Privacy</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Candidates are sovereign data owners. Verified CTC is masked from corporate searches unless explicit cryptographic permission is granted, with instant revocation controls.
                </p>
              </div>

              <div className="bg-white dark:bg-[#0A1128] border border-slate-200/90 dark:border-white/10 p-6 space-y-3 rounded-3xl hover:border-[#39FF14] dark:hover:border-[#39FF14] transition-all shadow-xs hover:shadow-[0_12px_30px_rgba(57,255,20,0.2)] group hover:-translate-y-1">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-[#2B2BFF] dark:text-[#39FF14] flex items-center justify-center font-heading font-black text-sm border border-blue-100 dark:border-white/10">
                  04
                </div>
                <h3 className="text-base font-heading font-bold text-[#0A1128] dark:text-white group-hover:text-[#2B2BFF] dark:group-hover:text-[#39FF14] transition-colors">Evidence-Backed Anti-Fraud Due Process</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  We never blacklist anyone on raw accusation. Strict digital evidence, police FIR filings, and administrative legal review protect against false smears while isolating genuine fraud syndicates.
                </p>
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="bg-gradient-to-r from-[#1A1AFF] via-[#2B2BFF] to-[#0F0F80] text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl relative overflow-hidden">
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">Ready to Verify Your Recruitment Offer?</h3>
            <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto leading-relaxed">
              Join thousands of job seekers and hundreds of verified enterprises securing their recruitment opportunities.
            </p>
            <div className="flex justify-center gap-3">
              <Link
                to="/upload-offer"
                className="px-8 py-3.5 bg-[#39FF14] hover:bg-[#32E612] text-[#0A1128] font-heading font-black text-xs rounded-full shadow-glow-green transition-all hover:scale-105 cursor-pointer"
              >
                Upload Offer for Verification
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
