import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Play,
  X,
  ShieldCheck,
  Fingerprint,
  Building2,
  Lock,
  ArrowRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';

export function ServicesSplitSection() {
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);

  const checklistItems = [
    'Automated SHA-256 fingerprint matching catches altered compensation and fake designation lines.',
    'MCA Corporate Identity Number (CIN) verification validates business incorporation standing.',
    'Official corporate DNS checks prevent phishing emails from spoofed webmail accounts (@gmail, @yahoo).',
    'Candidate-controlled cryptographic switches mask salary disclosures until candidate consents.',
    'Evidence-backed incident reports link directly to public and administrative blacklist records.'
  ];

  return (
    <section className="py-20 bg-white dark:bg-[#070B19] relative overflow-hidden border-y border-slate-200/80 dark:border-white/10 transition-colors duration-300">
      {/* Decorative background shapes */}
      <div className="absolute -top-12 -left-12 w-80 h-80 rounded-full bg-blue-100/50 dark:bg-blue-900/20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#39FF14]/10 blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 left-6 w-24 h-24 rounded-full border border-dashed border-blue-200 dark:border-white/10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Explanatory Text, Monospace Heading, and Checklist Bullets with Green Ticks */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#2B2BFF] dark:text-[#39FF14] text-xs font-mono font-bold border border-blue-100 dark:border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-[#39FF14]" />
              <span>TRANSPARENT RECRUITMENT ECOSYSTEM</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0A1128] dark:text-white tracking-tight leading-tight">
              Enterprise Offer Governance Without The Guesswork
            </h2>

            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              Recruitment scams cost candidates millions in deposits and damage employer reputations worldwide. OfferTrust combines cryptographic certainty with zero-knowledge salary confidentiality to bring security to modern recruitment.
            </p>

            {/* Checklist Bullets with Green Tick Icons */}
            <div className="space-y-3.5 pt-2">
              {checklistItems.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#39FF14]/20 flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#39FF14]/50 text-[#15803D] dark:text-[#39FF14]">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.8]" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#2B2BFF] hover:bg-[#1A1AFF] text-white rounded-full text-xs font-heading font-bold shadow-[0_0_20px_rgba(43,43,255,0.35)] hover:shadow-[0_0_30px_rgba(43,43,255,0.5)] transition-all hover:scale-105 active:scale-95"
              >
                <span>Explore Verification Workflow</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#39FF14]" />
              </Link>

              <button
                type="button"
                onClick={() => setIsPlayingDemo(true)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 text-[#0A1128] dark:text-white rounded-full text-xs font-heading font-bold transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-[#2B2BFF] dark:text-[#39FF14] fill-current" />
                <span>Watch Product Tour</span>
              </button>
            </div>
          </motion.div>

          {/* Right Side: Interactive Image / Video Container with Glowing Play Button */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl p-3 bg-gradient-to-tr from-[#2B2BFF] via-[#39FF14]/40 to-[#2B2BFF] shadow-[0_20px_60px_rgba(43,43,255,0.25)]">
              {/* Inner Dashboard Preview Frame */}
              <div className="relative rounded-2xl overflow-hidden bg-[#0A1128] text-white aspect-[16/10] flex flex-col justify-between p-6">
                {/* Simulated Glass UI Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#39FF14]"></span>
                    <span className="text-xs font-mono text-slate-400 font-bold ml-2">OFFERTRUST PLATFORM DEMO</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#39FF14] bg-[#39FF14]/15 px-2.5 py-0.5 rounded-full border border-[#39FF14]/40">
                    FORENSIC PIPELINE ACTIVE
                  </span>
                </div>

                {/* Center Glowing Play Button */}
                <div className="my-auto flex flex-col items-center justify-center space-y-3">
                  <button
                    type="button"
                    onClick={() => setIsPlayingDemo(true)}
                    aria-label="Play Verification Demo"
                    className="relative group w-20 h-20 rounded-full bg-[#39FF14] text-[#0A1128] flex items-center justify-center shadow-[0_0_35px_rgba(57,255,20,0.7)] hover:scale-110 active:scale-95 transition-all cursor-pointer"
                  >
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39FF14] opacity-40"></span>
                    <Play className="w-8 h-8 fill-[#0A1128] ml-1" />
                  </button>
                  <p className="text-xs font-mono font-bold text-white tracking-wider">
                    CLICK TO WATCH INTERACTIVE DEMO
                  </p>
                  <p className="text-[11px] text-slate-400">
                    See live SHA-256 hashing, OCR parsing, and risk detection in action
                  </p>
                </div>

                {/* Bottom Status Banner */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] font-mono text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#39FF14]" />
                    <span>SHA-256 Engine: Online</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#39FF14]" />
                    <span>MCA Registry: Synced</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Video / Product Tour Modal */}
      {isPlayingDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl bg-[#0A1128] border border-royal-500/30 rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#2B2BFF] flex items-center justify-center text-white">
                  <Play className="w-4 h-4 fill-white" />
                </div>
                <div>
                  <h3 className="text-base font-heading font-black text-white">Interactive Verification Demo</h3>
                  <p className="text-xs text-slate-400 font-mono">Live Walkthrough of Offer Letter Integrity Verification</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPlayingDemo(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Step-by-Step Simulation */}
            <div className="space-y-4">
              <div className="bg-slate-900 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#39FF14] uppercase">Step 1: Document Upload</span>
                  <p className="text-sm font-heading font-bold text-white">Candidate uploads sample PDF offer letter</p>
                  <p className="text-xs text-slate-400 font-mono">Hash computed: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</p>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 bg-[#39FF14]/20 text-[#39FF14] rounded-full border border-[#39FF14]/40">
                  PASSED ✓
                </span>
              </div>

              <div className="bg-slate-900 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#39FF14] uppercase">Step 2: OCR Entity Extraction</span>
                  <p className="text-sm font-heading font-bold text-white">Extracts claimed organization: Tata Consultancy Services</p>
                  <p className="text-xs text-slate-400 font-mono">Corporate CIN matched: L22210MH1995PLC084781 (Valid Registered Entity)</p>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 bg-[#39FF14]/20 text-[#39FF14] rounded-full border border-[#39FF14]/40">
                  MATCHED ✓
                </span>
              </div>

              <div className="bg-slate-900 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#39FF14] uppercase">Step 3: Impersonation & Scam Screening</span>
                  <p className="text-sm font-heading font-bold text-white">Email domain scanned for spoofed freemail syntax</p>
                  <p className="text-xs text-slate-400 font-mono">Zero fee requests detected. Official HR signatory confirmed.</p>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 bg-[#39FF14]/20 text-[#39FF14] rounded-full border border-[#39FF14]/40">
                  CLEARED ✓
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => setIsPlayingDemo(false)}
                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-mono font-bold cursor-pointer"
              >
                Close Preview
              </button>
              <Link
                to="/verify-offer"
                className="px-6 py-2.5 bg-[#39FF14] hover:bg-[#32E612] text-[#0A1128] rounded-full text-xs font-heading font-black shadow-glow-green cursor-pointer"
              >
                Launch Verification Now →
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
