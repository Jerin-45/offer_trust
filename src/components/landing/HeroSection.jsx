import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HeroIllustration } from '../visual/HeroIllustration';
import {
  FileCheck2,
  Building2,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Layers,
  Zap
} from 'lucide-react';

export function HeroSection() {
  const [heroVariant, setHeroVariant] = useState('line-art'); // 'line-art' | 'chrome-sphere'
  const { scrollY } = useScroll();

  // Subtle parallax transforms for background decorative shapes
  const blobY1 = useTransform(scrollY, [0, 500], [0, 80]);
  const blobY2 = useTransform(scrollY, [0, 500], [0, -60]);
  const doodleRotate = useTransform(scrollY, [0, 500], [0, 45]);

  // Headline words for word-by-word reveal
  const headlineWords = [
    'Verify',
    'Every',
    'Offer.',
    'Build',
    'Unbreakable',
    'Recruitment',
    'Trust.'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.09,
        delayChildren: 0.15
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1A1AFF] via-[#2B2BFF] to-[#0F0F80] text-white pt-10 sm:pt-14 lg:pt-18">
      {/* Decorative Parallax Background Shapes */}
      {/* 1. Large Parallax Blue-Cyan Ambient Blob */}
      <motion.div
        style={{ y: blobY1 }}
        className="absolute top-12 left-1/4 w-96 h-96 rounded-full bg-cyan-400/20 blur-3xl pointer-events-none"
      ></motion.div>

      {/* 2. Neon-green Ambient Glow Blob */}
      <motion.div
        style={{ y: blobY2 }}
        className="absolute top-1/3 right-10 w-80 h-80 rounded-full bg-[#39FF14]/15 blur-3xl pointer-events-none"
      ></motion.div>

      {/* 3. Thin-outline Decorative Circle */}
      <motion.div
        style={{ rotate: doodleRotate }}
        className="absolute top-20 right-1/4 w-72 h-72 rounded-full border border-white/20 pointer-events-none hidden md:block"
      ></motion.div>

      {/* 4. Dotted Diagonal Pattern Accent */}
      <div className="absolute top-16 left-8 opacity-25 pointer-events-none hidden lg:block">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 6 }).map((_, c) => (
              <circle
                key={`${r}-${c}`}
                cx={10 + c * 20}
                cy={10 + r * 20}
                r="2"
                fill="#39FF14"
              />
            ))
          )}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Variant Switcher Pill */}
        <div className="flex items-center justify-center lg:justify-start mb-6">
          <div className="inline-flex items-center p-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs shadow-xs">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white/80 px-2.5">
              Visual Variant:
            </span>
            <button
              onClick={() => setHeroVariant('line-art')}
              className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold transition-all cursor-pointer ${
                heroVariant === 'line-art'
                  ? 'bg-[#39FF14] text-[#0A1128] shadow-[0_0_12px_rgba(57,255,20,0.5)]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Agency Line-Art
            </button>
            <button
              onClick={() => setHeroVariant('chrome-sphere')}
              className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold transition-all cursor-pointer ${
                heroVariant === 'chrome-sphere'
                  ? 'bg-[#39FF14] text-[#0A1128] shadow-[0_0_12px_rgba(57,255,20,0.5)]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              3D Chrome Sphere
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center pb-12 sm:pb-16 lg:pb-20">
          {/* Left Column: Big Headline, Subtext, and Neon-Green CTA with Underline Accent */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-mono font-bold shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-ping"></span>
              <span>Next-Gen Recruitment Verification</span>
              <span className="text-white/50">•</span>
              <span className="text-[#39FF14]">ISO 27001 Ready</span>
            </div>

            {/* Headline with Word-by-Word Reveal */}
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight leading-[1.12]"
            >
              {headlineWords.map((word, idx) => (
                <motion.span
                  key={idx}
                  variants={wordVariants}
                  className={`inline-block mr-3 ${
                    word === 'Offer.' || word === 'Trust.'
                      ? 'text-[#39FF14] drop-shadow-[0_0_12px_rgba(57,255,20,0.5)]'
                      : 'text-white'
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            {/* Short Subtext */}
            <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              VerifyHire empowers job seekers, HR talent leaders, and enterprises with instant SHA-256 fingerprint verification, optical OCR entity analysis, and live corporate domain cross-checks to eliminate forged offer letters and recruitment scams.
            </p>

            {/* CTA Buttons: Neon Green with Underline Accent & Sliding Fill */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <div className="relative inline-block w-full sm:w-auto">
                <Link
                  to="/verify-offer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#39FF14] hover:bg-[#32E612] text-[#0A1128] rounded-full text-sm font-heading font-black shadow-[0_0_25px_rgba(57,255,20,0.5)] hover:shadow-[0_0_35px_rgba(57,255,20,0.75)] hover:-translate-y-0.5 active:translate-y-0 transition-all btn-sliding-fill-green"
                >
                  <FileCheck2 className="w-4 h-4 stroke-[2.6]" />
                  <span>Verify Offer Letter</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.6]" />
                </Link>
                {/* Small neon-green underline accent below button */}
                <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-[#39FF14] rounded-full shadow-[0_0_8px_#39FF14]"></div>
              </div>

              <Link
                to="/company-verification"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/25 rounded-full text-sm font-heading font-bold shadow-md hover:scale-105 active:scale-95 transition-all backdrop-blur-md"
              >
                <Building2 className="w-4 h-4 text-[#39FF14]" />
                <span>Enterprise Registry</span>
              </Link>
            </div>

            {/* Quick Assurance Badges */}
            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono font-medium text-blue-100">
              <div className="flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15 backdrop-blur-md">
                <CheckCircle2 className="w-4 h-4 text-[#39FF14]" />
                <span>SHA-256 Tamper-Proof</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15 backdrop-blur-md">
                <CheckCircle2 className="w-4 h-4 text-[#39FF14]" />
                <span>MCA & CIN Verified</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15 backdrop-blur-md">
                <CheckCircle2 className="w-4 h-4 text-[#39FF14]" />
                <span>Zero Candidate Cost</span>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Hero Illustration Variant */}
          <div className="lg:col-span-5 flex justify-center">
            <HeroIllustration variant={heroVariant} />
          </div>
        </div>
      </div>

      {/* Organic Wave Shape Cutting into the White Section Below */}
      <div className="relative w-full overflow-hidden leading-none z-10">
        <svg
          className="hero-wave"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            className="fill-[#F4F7FF] dark:fill-[#070B19] transition-colors duration-300"
            d="M0,32L48,42.7C96,53,192,75,288,80C384,85,480,75,576,58.7C672,43,768,21,864,26.7C960,32,1056,64,1152,69.3C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}
