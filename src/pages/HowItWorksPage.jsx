import React from 'react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { Link } from 'react-router-dom';
import {
  FileText,
  Fingerprint,
  Sparkles,
  Building2,
  Lock,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Cpu
} from 'lucide-react';

export function HowItWorksPage() {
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
              <Cpu className="w-3.5 h-3.5" />
              Technical Verification Architecture
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
              How the OfferTrust Engine Works
            </h1>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal">
              A comprehensive technical overview of our multi-layered document verification, optical character extraction, and anti-fraud heuristics.
            </p>
          </div>

          {/* Detailed Verification Phases */}
          <div className="space-y-6">
            {/* Phase 1 */}
            <div className="bg-[#14171E]/80 border border-white/10 p-8 sm:p-10 space-y-6 rounded-3xl backdrop-blur-xl shadow-glass">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0A0B0E] border border-[#CCFF00]/40 text-[#CCFF00] flex items-center justify-center font-black text-base shadow-glow-lime flex-shrink-0">
                  01
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Phase 1: Cryptographic Document Fingerprinting (SHA-256)</h3>
                  <p className="text-xs text-slate-400">Zero-knowledge mathematical hashing performed on document bytes.</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Before analyzing document contents, OfferTrust calculates a 64-character hexadecimal SHA-256 hash using the Web Crypto API. This serves two vital purposes:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="bg-[#0A0B0E]/90 p-5 rounded-2xl border border-white/10">
                  <strong className="text-[#CCFF00] block mb-1 font-sans font-bold text-sm">Collision Detection</strong>
                  <span className="text-slate-400 font-sans leading-relaxed">Instantly alerts if the exact same file is submitted to multiple organizations or re-uploaded by unauthorized parties.</span>
                </div>
                <div className="bg-[#0A0B0E]/90 p-5 rounded-2xl border border-white/10">
                  <strong className="text-[#CCFF00] block mb-1 font-sans font-bold text-sm">Tamper Immutability</strong>
                  <span className="text-slate-400 font-sans leading-relaxed">Altering even a single character in the salary or candidate name changes the hash entirely, exposing illicit modifications.</span>
                </div>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="bg-[#14171E]/80 border border-white/10 p-8 sm:p-10 space-y-6 rounded-3xl backdrop-blur-xl shadow-glass">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0A0B0E] border border-[#CCFF00]/40 text-[#CCFF00] flex items-center justify-center font-black text-base shadow-glow-lime flex-shrink-0">
                  02
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Phase 2: Optical Character Recognition & Entity Parsing</h3>
                  <p className="text-xs text-slate-400">Extracts structured data from unformatted PDFs and images.</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Using OCR models, OfferTrust parses unstructured document scans into normalized recruitment entities:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-4 bg-[#0A0B0E] rounded-2xl border border-white/10 text-center">
                  <span className="text-slate-500 block text-[10px] font-bold uppercase tracking-wider mb-1">ENTITY 1</span>
                  <strong className="text-white font-bold">Company Name & CIN</strong>
                </div>
                <div className="p-4 bg-[#0A0B0E] rounded-2xl border border-white/10 text-center">
                  <span className="text-slate-500 block text-[10px] font-bold uppercase tracking-wider mb-1">ENTITY 2</span>
                  <strong className="text-white font-bold">Candidate Recipient</strong>
                </div>
                <div className="p-4 bg-[#0A0B0E] rounded-2xl border border-white/10 text-center">
                  <span className="text-slate-500 block text-[10px] font-bold uppercase tracking-wider mb-1">ENTITY 3</span>
                  <strong className="text-white font-bold">Role & Annual CTC</strong>
                </div>
                <div className="p-4 bg-[#0A0B0E] rounded-2xl border border-white/10 text-center">
                  <span className="text-slate-500 block text-[10px] font-bold uppercase tracking-wider mb-1">ENTITY 4</span>
                  <strong className="text-white font-bold">Offer ID & Domain</strong>
                </div>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="bg-[#14171E]/80 border border-white/10 p-8 sm:p-10 space-y-6 rounded-3xl backdrop-blur-xl shadow-glass">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0A0B0E] border border-[#CCFF00]/40 text-[#CCFF00] flex items-center justify-center font-black text-base shadow-glow-lime flex-shrink-0">
                  03
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Phase 3: Corporate Registry & Anti-Fraud Heuristics</h3>
                  <p className="text-xs text-slate-400">Cross-examination against verified enterprises and scam registries.</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#0A0B0E]/80 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#CCFF00] mt-0.5 flex-shrink-0" />
                  <span><strong className="text-white">Corporate Domain Check:</strong> Verifies whether signatory emails match the enterprise's registered corporate domain (e.g. @google.com) versus generic webmail (@gmail.com).</span>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#0A0B0E]/80 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#CCFF00] mt-0.5 flex-shrink-0" />
                  <span><strong className="text-white">Deposit Anomaly Filter:</strong> Flags any mention of "refundable security deposit", "laptop charges", or "UPI payment" as severe scam indicators.</span>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#0A0B0E]/80 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-[#CCFF00] mt-0.5 flex-shrink-0" />
                  <span><strong className="text-white">Confidence Indexing:</strong> Produces a calibrated confidence score (0-100%) categorized as Verified, Needs Manual Review, or Suspicious.</span>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-[#14171E]/80 border border-white/10 p-8 sm:p-10 space-y-6 rounded-3xl backdrop-blur-xl shadow-glass">
            <h3 className="text-xl font-black text-white">Frequently Asked Questions</h3>

            <div className="divide-y divide-white/10 text-xs sm:text-sm space-y-4">
              <div className="pt-4 first:pt-0 space-y-1.5">
                <h4 className="font-bold text-white text-sm">Is my salary information made public on OfferTrust?</h4>
                <p className="text-slate-400 leading-relaxed">
                  Strictly no. OfferTrust is built on candidate-first privacy. Your verified CTC is visible only to you and authorized recruiters you have explicitly granted consent to. You can revoke permission at any moment.
                </p>
              </div>

              <div className="pt-4 space-y-1.5">
                <h4 className="font-bold text-white text-sm">What does it mean if my offer says "Needs Manual Review"?</h4>
                <p className="text-slate-400 leading-relaxed">
                  "Needs Manual Review" typically means the employer is a startup that hasn't yet submitted its MCA verification credentials, or the offer template format was atypical. It is not an accusation of fraud.
                </p>
              </div>

              <div className="pt-4 space-y-1.5">
                <h4 className="font-bold text-white text-sm">Can an entity be blacklisted without proof?</h4>
                <p className="text-slate-400 leading-relaxed">
                  Never. OfferTrust requires corroborated evidence (police FIR, banking mule logs, digital certificate forensics) before any entity can be added to the public blacklist. An appeal mechanism is also guaranteed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
