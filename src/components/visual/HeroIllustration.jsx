import React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  MessageSquare,
  ShieldCheck,
  Fingerprint,
  Sparkles,
  CheckCircle2,
  Lock,
  Building2,
  FileText
} from 'lucide-react';

export function HeroIllustration({ variant = 'line-art' }) {
  if (variant === 'chrome-sphere') {
    return (
      <div className="relative w-full max-w-lg mx-auto aspect-square flex items-center justify-center">
        {/* Ambient Radial Glows */}
        <div className="absolute inset-0 bg-[#39FF14]/15 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-[#2B2BFF]/30 rounded-full blur-2xl pointer-events-none"></div>

        {/* Outer Orbit Ring 1 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute w-96 h-96 rounded-full border border-dashed border-[#39FF14]/40 pointer-events-none"
        >
          {/* Orbiting Satellite 1 */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#39FF14] shadow-[0_0_15px_#39FF14]"></div>
        </motion.div>

        {/* Outer Orbit Ring 2 (Tilted) */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          className="absolute w-80 h-44 rounded-[100%] border-2 border-[#39FF14]/60 shadow-[0_0_20px_rgba(57,255,20,0.4)] transform -rotate-45 pointer-events-none"
        ></motion.div>

        {/* Glossy 3D Chrome Sphere */}
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full chrome-sphere flex items-center justify-center shadow-[0_25px_60px_rgba(10,17,40,0.6)]"
        >
          {/* Specular Light Reflection Hotspot */}
          <div className="absolute top-6 left-12 w-20 h-10 rounded-full bg-white/70 blur-md transform -rotate-30 pointer-events-none"></div>
          <div className="absolute top-8 left-16 w-8 h-4 rounded-full bg-white blur-xs pointer-events-none"></div>

          {/* Core Embedded Trust Sigil */}
          <div className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/40 flex items-center justify-center text-[#39FF14] shadow-[0_0_30px_rgba(57,255,20,0.5)]">
            <ShieldCheck className="w-14 h-14 stroke-[2.2] drop-shadow-[0_0_10px_#39FF14]" />
          </div>
        </motion.div>

        {/* Floating Mini Badge Left */}
        <motion.div
          animate={{ y: [-12, 12, -12], x: [-4, 4, -4] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-12 left-0 sm:left-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-slate-100 flex items-center gap-2.5 z-20"
        >
          <div className="w-8 h-8 rounded-xl bg-[#2B2BFF] flex items-center justify-center text-white shadow-md">
            <Fingerprint className="w-4 h-4 text-[#39FF14]" />
          </div>
          <div>
            <p className="text-[10px] font-mono font-bold text-slate-400">HASH STATUS</p>
            <p className="text-xs font-heading font-black text-[#0A1128]">SHA-256 Verified</p>
          </div>
        </motion.div>

        {/* Floating Mini Badge Right */}
        <motion.div
          animate={{ y: [10, -10, 10], x: [4, -4, 4] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-10 right-0 sm:right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-slate-100 flex items-center gap-2.5 z-20"
        >
          <div className="w-8 h-8 rounded-xl bg-[#39FF14] flex items-center justify-center text-[#0A1128] shadow-md">
            <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div>
            <p className="text-[10px] font-mono font-bold text-slate-400">CORPORATE MCA</p>
            <p className="text-xs font-heading font-black text-[#0A1128]">100% Genuine</p>
          </div>
        </motion.div>
      </div>
    );
  }

  // Default: Variant 1 (Flat Line-Art Illustration of Person next to Dashboard Screen with Floating Doodles)
  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square flex items-center justify-center">
      {/* Background Soft Glow */}
      <div className="absolute inset-0 bg-[#39FF14]/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Floating Doodle Icons */}
      {/* 1. Neon Circle with dotted outline */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 45, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-2 left-6 w-12 h-12 rounded-full border-2 border-dashed border-[#39FF14] pointer-events-none z-10 flex items-center justify-center"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-[#39FF14] shadow-[0_0_8px_#39FF14]"></div>
      </motion.div>

      {/* 2. Neon-green Triangle */}
      <motion.div
        animate={{ y: [8, -12, 8], rotate: [-10, 15, -10] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-8 right-12 z-10 pointer-events-none"
      >
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#39FF14" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-[0_0_8px_rgba(57,255,20,0.6)]">
          <path d="M12 3l9 17H3L12 3z" />
        </svg>
      </motion.div>

      {/* 3. Magnifier Doodle Icon */}
      <motion.div
        animate={{ y: [-12, 8, -12], rotate: [-6, 6, -6] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-16 left-2 w-11 h-11 rounded-2xl bg-white shadow-xl border border-slate-100 flex items-center justify-center text-[#2B2BFF] z-20"
      >
        <Search className="w-5 h-5 stroke-[2.4]" />
      </motion.div>

      {/* 4. Chat Bubble Doodle Icon */}
      <motion.div
        animate={{ y: [10, -10, 10], rotate: [4, -4, 4] }}
        transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 right-4 w-12 h-12 rounded-2xl bg-[#39FF14] shadow-[0_0_20px_rgba(57,255,20,0.45)] flex items-center justify-center text-[#0A1128] z-20"
      >
        <MessageSquare className="w-6 h-6 stroke-[2.2]" />
      </motion.div>

      {/* 5. Sparkles Doodle */}
      <motion.div
        animate={{ scale: [0.9, 1.15, 0.9], rotate: [0, 90, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-3 right-1/3 text-[#39FF14] z-10 pointer-events-none"
      >
        <Sparkles className="w-6 h-6 drop-shadow-[0_0_8px_#39FF14]" />
      </motion.div>

      {/* Centerpiece: Flat Line-Art Person next to Dashboard Screen */}
      <div className="relative w-full h-full max-h-[420px] flex items-center justify-center">
        {/* Main Dashboard Screen (White SaaS Glass Window) */}
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-72 sm:w-80 bg-white/95 backdrop-blur-2xl rounded-3xl p-5 shadow-[0_20px_50px_rgba(10,17,40,0.25)] border-2 border-white/80 z-10"
        >
          {/* Window Header */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#39FF14]"></div>
              <span className="text-[10px] font-mono text-slate-400 ml-2 font-bold">VERIFICATION DESK</span>
            </div>
            <span className="text-[9px] font-mono font-bold bg-[#39FF14]/20 text-[#15803D] px-2 py-0.5 rounded-full border border-[#39FF14]/40">
              LIVE ATTESTED
            </span>
          </div>

          {/* Offer Letter Document Preview Strip */}
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 mb-3 space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#2B2BFF] text-white flex items-center justify-center shadow-sm">
                <FileText className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-heading font-black text-[#0A1128] truncate">Google_India_Offer.pdf</p>
                <p className="text-[10px] text-slate-500 font-mono">Status: Authenticated</p>
              </div>
              <span className="w-6 h-6 rounded-full bg-[#39FF14]/20 flex items-center justify-center text-[#15803D]">
                <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
            </div>

            {/* Simulated Live Scan Meter */}
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: ['20%', '100%'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-[#2B2BFF] via-[#39FF14] to-[#2B2BFF] rounded-full shadow-[0_0_8px_#39FF14]"
              ></motion.div>
            </div>
          </div>

          {/* Forensic Hash & Trust Score Details */}
          <div className="grid grid-cols-2 gap-2 text-left">
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <p className="text-[9px] font-mono text-slate-400 uppercase font-bold">Trust Score</p>
              <p className="text-sm font-heading font-black text-[#2B2BFF]">98 / 100</p>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <p className="text-[9px] font-mono text-slate-400 uppercase font-bold">MCA Status</p>
              <p className="text-sm font-heading font-black text-[#15803D]">Verified ✓</p>
            </div>
            <div className="col-span-2 bg-[#0A1128] p-2.5 rounded-xl text-white">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">SHA-256 Digest</span>
                <Fingerprint className="w-3.5 h-3.5 text-[#39FF14]" />
              </div>
              <p className="text-[10px] font-mono text-[#39FF14] truncate mt-0.5">
                9f86d081884c7d659a2feaa0c55ad015a3bf4f1...
              </p>
            </div>
          </div>
        </motion.div>

        {/* Flat Line-Art Person Silhouette Next to Screen */}
        <motion.div
          animate={{ x: [-4, 4, -4], y: [-3, 3, -3] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-4 -bottom-4 z-20 pointer-events-none"
        >
          <svg width="150" height="190" viewBox="0 0 150 190" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Person Head */}
            <circle cx="85" cy="40" r="24" stroke="#FFFFFF" strokeWidth="4" fill="#0A1128" />
            <circle cx="85" cy="40" r="16" fill="#39FF14" opacity="0.8" />

            {/* Torso */}
            <path
              d="M45 130 C45 85, 125 85, 125 130 L135 190 L35 190 Z"
              stroke="#FFFFFF"
              strokeWidth="4"
              fill="#0A1128"
            />

            {/* Modern Lapel / Tie Accent */}
            <path d="M85 86 L85 140" stroke="#39FF14" strokeWidth="4" strokeLinecap="round" />
            <circle cx="85" cy="115" r="4" fill="#FFFFFF" />

            {/* Arm gesturing to the dashboard */}
            <path
              d="M50 100 Q 20 80, 5 70"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="5" cy="70" r="6" fill="#39FF14" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
