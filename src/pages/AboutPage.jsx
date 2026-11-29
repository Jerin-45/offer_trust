import React from 'react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Shield,
  Lock,
  Building2,
  Users,
  Award,
  CheckCircle2,
  Scale,
  Sparkles,
  ArrowRight,
  Globe2
} from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0A0B0E] flex flex-col font-sans selection:bg-[#CCFF00]/30 selection:text-[#CCFF00]">
      <Navbar />

      <main className="flex-1 py-12 lg:py-20 relative overflow-hidden">
        {/* Cyber Neon Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-r from-[#CCFF00]/10 via-[#A3E635]/5 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-black text-[#0A0B0E] uppercase tracking-wider bg-[#CCFF00] px-4 py-1.5 rounded-full shadow-glow-lime">
              <Globe2 className="w-3.5 h-3.5" />
              Platform Mission & Standards
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
              Restoring Integrity to the Modern Recruitment Ecosystem
            </h1>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal">
              OfferTrust was created to solve a multi-billion dollar crisis: counterfeit recruitment letters, deceptive consultancy extortion, and duplicate hiring claims that undermine trust between job seekers and employers.
            </p>
          </div>

          {/* Core Vision & Problem Statement */}
          <div className="bg-[#14171E]/80 border border-white/10 p-8 sm:p-12 space-y-6 rounded-3xl backdrop-blur-xl shadow-glass">
            <h2 className="text-2xl font-black text-white">The Problem We Are Solving</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-slate-400 leading-relaxed">
              <div className="space-y-3 bg-[#0A0B0E]/80 p-6 rounded-2xl border border-white/10">
                <h3 className="text-base font-bold text-[#FF453A] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#FF453A]" />
                  Rampant Counterfeit Offers & Extortion
                </h3>
                <p>
                  Every year, tens of thousands of job seekers pay bogus "security deposits" or "training fees" to fraud rings posing as Tata Consultancy Services, Microsoft, Google, or Infosys. These syndicates use forged stamps and altered PDFs to dupe candidates.
                </p>
              </div>

              <div className="space-y-3 bg-[#0A0B0E]/80 p-6 rounded-2xl border border-white/10">
                <h3 className="text-base font-bold text-[#CCFF00] flex items-center gap-2">
                  <Lock className="w-5 h-5 text-[#CCFF00]" />
                  Lack of Cryptographic Verification & Privacy
                </h3>
                <p>
                  Until OfferTrust, employers had no standardized, privacy-preserving method to authenticate lateral candidates' claimed compensation or previous offers without leaking sensitive salary data to third-party background checkers.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Pillars */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-white text-center">
              The Four Pillars of OfferTrust
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#14171E]/80 border border-white/10 p-6 space-y-3 rounded-3xl backdrop-blur-xl hover:border-[#CCFF00]/40 transition-all shadow-glass group">
                <div className="w-10 h-10 rounded-2xl bg-[#0A0B0E] border border-[#CCFF00]/40 text-[#CCFF00] flex items-center justify-center font-black text-sm shadow-glow-lime">
                  01
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-[#CCFF00] transition-colors">Cryptographic SHA-256 Fingerprinting</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Every offer document uploaded generates an immutable, collision-resistant 256-bit hash. Any byte change alters the hash completely, making tampering mathematically impossible to conceal.
                </p>
              </div>

              <div className="bg-[#14171E]/80 border border-white/10 p-6 space-y-3 rounded-3xl backdrop-blur-xl hover:border-[#CCFF00]/40 transition-all shadow-glass group">
                <div className="w-10 h-10 rounded-2xl bg-[#0A0B0E] border border-[#CCFF00]/40 text-[#CCFF00] flex items-center justify-center font-black text-sm shadow-glow-lime">
                  02
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-[#CCFF00] transition-colors">Corporate Registry & DNS Validation</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  We cross-examine extracted entity names against Ministry of Corporate Affairs (MCA) records, CIN numbers, and authenticated enterprise DNS MX records to eradicate generic webmail impostors.
                </p>
              </div>

              <div className="bg-[#14171E]/80 border border-white/10 p-6 space-y-3 rounded-3xl backdrop-blur-xl hover:border-[#CCFF00]/40 transition-all shadow-glass group">
                <div className="w-10 h-10 rounded-2xl bg-[#0A0B0E] border border-[#CCFF00]/40 text-[#CCFF00] flex items-center justify-center font-black text-sm shadow-glow-lime">
                  03
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-[#CCFF00] transition-colors">Consent-Driven Compensation Privacy</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Candidates are sovereign data owners. Verified CTC is masked from corporate searches unless explicit cryptographic permission is granted, with instant revocation controls.
                </p>
              </div>

              <div className="bg-[#14171E]/80 border border-white/10 p-6 space-y-3 rounded-3xl backdrop-blur-xl hover:border-[#CCFF00]/40 transition-all shadow-glass group">
                <div className="w-10 h-10 rounded-2xl bg-[#0A0B0E] border border-[#CCFF00]/40 text-[#CCFF00] flex items-center justify-center font-black text-sm shadow-glow-lime">
                  04
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-[#CCFF00] transition-colors">Evidence-Backed Anti-Fraud Due Process</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  We never blacklist anyone on raw accusation. Strict digital evidence, police FIR filings, and administrative legal review protect against false smears while isolating genuine fraud syndicates.
                </p>
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="bg-[#14171E] text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 border border-[#CCFF00]/30 shadow-glow-lime relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-60 h-60 bg-[#CCFF00]/15 rounded-full blur-3xl pointer-events-none"></div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">Ready to Verify Your Recruitment Offer?</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
              Join thousands of job seekers and hundreds of verified enterprises securing their recruitment opportunities.
            </p>
            <div className="flex justify-center gap-3">
              <Link
                to="/upload-offer"
                className="px-7 py-3 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] text-xs font-black rounded-full shadow-glow-lime transition-all hover:scale-105 cursor-pointer"
              >
                Upload an Offer for Verification
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
