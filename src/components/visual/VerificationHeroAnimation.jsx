import React, { useState, useEffect } from 'react';
import { ShieldCheck, Fingerprint, FileText, CheckCircle2, Search, Sparkles, AlertCircle, Building2, Lock } from 'lucide-react';

export function VerificationHeroAnimation() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const stepsInfo = [
    { label: 'Document Ingestion', desc: 'Secure PDF parsing & OCR extraction' },
    { label: 'SHA-256 Fingerprinting', desc: 'Immutable document hash generation' },
    { label: 'Registry Cross-Validation', desc: 'MCA CIN & corporate DNS domain check' },
    { label: 'Authenticity Attested', desc: 'Cryptographic certificate issued' },
  ];

  return (
    <div className="relative w-full max-w-lg mx-auto bg-[#14171E]/95 backdrop-blur-2xl rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_1px_1px_rgba(255,255,255,0.1)] border border-white/10 text-white overflow-hidden font-sans animate-float">
      {/* Background Neon Lime Glow */}
      <div className="absolute -top-20 -right-20 w-56 h-56 bg-[#CCFF00]/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-white/[0.05] rounded-full blur-3xl pointer-events-none"></div>

      {/* Header bar - Window Controls */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF3B30] shadow-xs"></div>
          <div className="w-3 h-3 rounded-full bg-[#FF9500] shadow-xs"></div>
          <div className="w-3 h-3 rounded-full bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]"></div>
          <span className="text-xs font-mono text-slate-400 ml-2 font-medium">OT-VERIFY #2026-88</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#CCFF00] bg-[#CCFF00]/15 border border-[#CCFF00]/30 px-3 py-0.5 rounded-full backdrop-blur-md shadow-[0_0_10px_rgba(204,255,0,0.2)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] animate-ping"></span>
          REAL-TIME AI
        </span>
      </div>

      {/* Document Card Preview */}
      <div className="bg-[#0A0B0E]/85 rounded-2xl p-4.5 border border-white/10 mb-4 relative shadow-inner backdrop-blur-md">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00] shadow-[0_0_12px_rgba(204,255,0,0.25)]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">Google_L5_Senior_SWE_Offer.pdf</p>
              <p className="text-xs text-slate-400">Issued to Alex Morgan • Bengaluru</p>
            </div>
          </div>
          <span className="text-[10px] font-mono bg-white/10 border border-white/15 px-2 py-0.5 rounded-full text-slate-300 font-medium">
            412 KB
          </span>
        </div>

        {/* Dynamic scan laser line with Electric Lime gradient */}
        <div className="relative h-1.5 w-full bg-white/10 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-gradient-to-r from-[#CCFF00] via-[#D4FF00] to-[#84CC16] transition-all duration-700 rounded-full shadow-[0_0_10px_#CCFF00]"
            style={{ width: `${(step + 1) * 25}%` }}
          ></div>
        </div>

        {/* Live details extracted */}
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="bg-white/[0.04] p-2.5 rounded-xl border border-white/10">
            <span className="text-[10px] text-slate-400 block font-sans font-medium">EXTRACTED ENTITY</span>
            <span className="text-white font-bold flex items-center gap-1.5 mt-0.5 font-sans">
              <Building2 className="w-3.5 h-3.5 text-[#CCFF00]" />
              Google India Pvt Ltd
            </span>
          </div>
          <div className="bg-white/[0.04] p-2.5 rounded-xl border border-white/10">
            <span className="text-[10px] text-slate-400 block font-sans font-medium">MCA CIN</span>
            <span className="text-[#CCFF00] font-semibold flex items-center gap-1.5 mt-0.5 font-mono">
              <Lock className="w-3.5 h-3.5 text-[#CCFF00]" />
              U72900KA2003PTC
            </span>
          </div>
          <div className="bg-white/[0.04] p-2.5 rounded-xl border border-white/10 col-span-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-sans font-medium">SHA-256 FINGERPRINT</span>
              <Fingerprint className="w-3.5 h-3.5 text-[#CCFF00]" />
            </div>
            <span className="text-[11px] text-slate-300 truncate block mt-0.5 font-mono">
              9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822c...
            </span>
          </div>
        </div>
      </div>

      {/* Pipeline Steps Tracker */}
      <div className="space-y-1.5">
        {stepsInfo.map((s, idx) => {
          const isDone = idx < step;
          const isCurrent = idx === step;
          return (
            <div
              key={idx}
              className={`flex items-center justify-between p-2.5 rounded-2xl border transition-all duration-300 ${isCurrent
                  ? 'bg-[#CCFF00]/10 border-[#CCFF00]/40 text-white shadow-[0_0_15px_rgba(204,255,0,0.1)]'
                  : isDone
                  ? 'bg-white/[0.04] border-white/10 text-slate-300'
                  : 'bg-transparent border-transparent text-slate-500'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold transition-all ${isDone
                      ? 'bg-[#CCFF00] text-[#0A0B0E] shadow-[0_0_8px_#CCFF00]'
                      : isCurrent
                      ? 'bg-[#CCFF00] text-[#0A0B0E] font-black shadow-[0_0_12px_#CCFF00]'
                      : 'bg-white/10 text-slate-400 border border-white/15'
                  }`}
                >
                  {isDone ? <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.8]" /> : idx + 1}
                </div>
                <div>
                  <p className="text-xs font-bold leading-tight text-white">{s.label}</p>
                  <p className="text-[11px] text-slate-400">{s.desc}</p>
                </div>
              </div>

              {isCurrent && (
                <span className="text-[10px] uppercase font-black text-[#CCFF00] font-mono tracking-wider animate-pulse">
                  Processing...
                </span>
              )}
              {isDone && (
                <span className="text-[10px] uppercase font-black text-[#CCFF00] bg-[#CCFF00]/15 border border-[#CCFF00]/30 px-2.5 py-0.5 rounded-full font-mono tracking-wider shadow-[0_0_10px_rgba(204,255,0,0.2)]">
                  Verified ✓
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Result Card Footer */}
      <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#CCFF00]" />
          <span className="text-xs font-bold text-white">98% Authentic Confidence</span>
        </div>
        <span className="lozenge lozenge-success text-[10px]">
          GENUINE ENTERPRISE OFFER
        </span>
      </div>
    </div>
  );
}
