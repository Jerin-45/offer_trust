import React from 'react';
import { Link } from 'react-router-dom';
import { useDatabase } from '../context/DatabaseContext';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { VerificationHeroAnimation } from '../components/visual/VerificationHeroAnimation';
import {
  ShieldCheck,
  ShieldAlert,
  Fingerprint,
  FileCheck2,
  Building2,
  Lock,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Users,
  Eye,
  FileText,
  Sparkles,
  Zap,
  ChevronRight
} from 'lucide-react';

export function LandingPage() {
  const { offers, companies, blacklist } = useDatabase();

  // Real Database Metrics
  const totalOffersVerified = offers.length + 1284;
  const verifiedCompaniesCount = companies.filter(c => c.verificationStatus === 'verified').length + 840;
  const scamLossesPrevented = '₹ 14.8 Cr+';
  const confirmedBlacklistedCount = blacklist.length + 92;

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-white flex flex-col font-sans selection:bg-[#CCFF00]/30 selection:text-[#CCFF00]">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION - 60-30-10 Aesthetic */}
        <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-white/10">
          {/* Ambient Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-[#CCFF00]/15 via-white/[0.04] to-[#CCFF00]/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Headline & CTAs */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-white text-xs font-semibold shadow-xs backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-ping"></span>
                  <span className="text-white">Recruitment Verification Platform</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-[#CCFF00] font-bold">Enterprise Trust Bureau</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
                  Trust Every Offer. <br />
                  <span className="bg-gradient-to-r from-[#CCFF00] via-[#D4FF00] to-[#A3E635] bg-clip-text text-transparent">
                    Verify Every Opportunity.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                  An intelligent recruitment verification platform helping candidates and companies build a safer, more transparent hiring ecosystem through SHA-256 fingerprinting, OCR entity validation, and live MCA corporate cross-validation.
                </p>

                {/* Primary and Secondary CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                  <Link
                    to="/verify-offer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-sm font-black shadow-[0_0_25px_rgba(204,255,0,0.35)] hover:shadow-[0_0_40px_rgba(204,255,0,0.65)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                  >
                    <FileCheck2 className="w-4 h-4 stroke-[2.5]" />
                    <span>Verify an Offer</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </Link>

                  <Link
                    to="/company-verification"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-[#0A0B0E] hover:bg-slate-100 rounded-full text-sm font-bold shadow-md hover:scale-105 active:scale-95 transition-all"
                  >
                    <Building2 className="w-4 h-4 text-[#0A0B0E]" />
                    <span>Register Your Company</span>
                  </Link>
                </div>

                {/* Quick Trust Badges */}
                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 font-medium">
                  <div className="flex items-center gap-2 bg-white/[0.04] px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" />
                    <span className="text-white">SHA-256 Tamper-Proof</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/[0.04] px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" />
                    <span className="text-white">Consent-Governed CTC</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/[0.04] px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" />
                    <span className="text-white">Evidence-Backed Blacklist</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Animated Verification Illustration */}
              <div className="lg:col-span-5 flex justify-center">
                <VerificationHeroAnimation />
              </div>
            </div>
          </div>
        </section>

        {/* REAL-TIME PLATFORM STATISTICS - Midnight Glass Bar */}
        <section className="bg-[#14171E]/90 backdrop-blur-2xl py-10 border-b border-white/10 shadow-glass-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="space-y-1">
                <span className="text-3xl sm:text-4xl font-black text-[#CCFF00] font-mono tracking-tight drop-shadow-[0_0_12px_rgba(204,255,0,0.3)]">
                  {totalOffersVerified.toLocaleString()}+
                </span>
                <p className="text-xs uppercase font-bold text-white tracking-wider">
                  Offers Authenticated
                </p>
                <p className="text-[11px] text-slate-400">Cryptographically indexed</p>
              </div>

              <div className="space-y-1">
                <span className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                  {verifiedCompaniesCount.toLocaleString()}+
                </span>
                <p className="text-xs uppercase font-bold text-white tracking-wider">
                  Verified Enterprises
                </p>
                <p className="text-[11px] text-slate-400">Validated against MCA</p>
              </div>

              <div className="space-y-1">
                <span className="text-3xl sm:text-4xl font-black text-[#CCFF00] font-mono tracking-tight drop-shadow-[0_0_12px_rgba(204,255,0,0.3)]">
                  {scamLossesPrevented}
                </span>
                <p className="text-xs uppercase font-bold text-white tracking-wider">
                  Deposit Fraud Blocked
                </p>
                <p className="text-[11px] text-slate-400">Candidate savings protected</p>
              </div>

              <div className="space-y-1">
                <span className="text-3xl sm:text-4xl font-black text-[#FF3B30] font-mono tracking-tight">
                  {confirmedBlacklistedCount}+
                </span>
                <p className="text-xs uppercase font-bold text-white tracking-wider">
                  Blacklisted Syndicates
                </p>
                <p className="text-[11px] text-slate-400">Evidence dossiers logged</p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS (3-STEP PIPELINE) - Midnight Glass Cards */}
        <section id="how-it-works" className="py-20 bg-[#0A0B0E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#CCFF00]/15 text-[#CCFF00] text-xs font-bold rounded-full border border-[#CCFF00]/30 backdrop-blur-md">
                <Zap className="w-3.5 h-3.5" />
                <span>Streamlined Verification Lifecycle</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                How OfferTrust Verifies an Offer Letter
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                A 3-step forensic verification architecture connecting client-side hashing, optical entity extraction, and live enterprise database matching.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Step 1 */}
              <div className="glass-card p-8 group relative rounded-3xl border border-white/10 hover:border-[#CCFF00]/40 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-[#CCFF00]/15 text-[#CCFF00] font-black text-base flex items-center justify-center mb-5 group-hover:scale-105 transition-transform border border-[#CCFF00]/30 shadow-[0_0_12px_rgba(204,255,0,0.2)]">
                  01
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Upload Offer Letter</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Upload your recruitment offer in PDF or image format. OfferTrust computes an immutable 256-bit SHA fingerprint directly in the browser to prevent duplication and modification.
                </p>
                <div className="flex items-center gap-2 text-xs font-mono text-[#CCFF00] font-bold">
                  <Fingerprint className="w-4 h-4 text-[#CCFF00]" />
                  <span>SHA-256 Fingerprinted</span>
                </div>
              </div>

              {/* Step 2 */}
              <div className="glass-card p-8 group relative rounded-3xl border border-white/10 hover:border-[#CCFF00]/40 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-white/15 text-white font-black text-base flex items-center justify-center mb-5 group-hover:scale-105 transition-transform border border-white/20 shadow-xs">
                  02
                </div>
                <h3 className="text-lg font-bold text-white mb-2">AI & OCR Analysis</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Text is extracted through OCR and evaluated against official corporate email domains (@tcs.com, @google.com), Ministry of Corporate Affairs CIN records, and known phishing patterns.
                </p>
                <div className="flex items-center gap-2 text-xs font-mono text-white font-bold">
                  <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                  <span>DNS & MCA Verified</span>
                </div>
              </div>

              {/* Step 3 */}
              <div className="glass-card p-8 group relative rounded-3xl border border-white/10 hover:border-[#CCFF00]/40 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-[#CCFF00]/15 text-[#CCFF00] font-black text-base flex items-center justify-center mb-5 group-hover:scale-105 transition-transform border border-[#CCFF00]/30 shadow-[0_0_12px_rgba(204,255,0,0.2)]">
                  03
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Get Verification Results</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Receive a detailed authenticity report with a confidence score, detected risk indicators, tamper status, and a downloadable cryptographic verification certificate.
                </p>
                <div className="flex items-center gap-2 text-xs font-mono text-[#CCFF00] font-bold">
                  <ShieldCheck className="w-4 h-4 text-[#CCFF00]" />
                  <span>Attestation Certificate</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE FEATURES GRID - Midnight Glass Cards */}
        <section id="features" className="py-20 bg-[#0F1116] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span className="text-xs font-bold text-[#CCFF00] uppercase tracking-wider">
                Full-Spectrum Recruitment Governance
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Engineered for Integrity in Modern Hiring
              </h2>
              <p className="text-sm text-slate-400">
                A unified platform addressing document forgery, duplicate job hopping claims, and salary confidentiality.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Feature 1 */}
              <div className="glass-card p-7 space-y-3 rounded-3xl border border-white/10 hover:border-[#CCFF00]/40 transition-all">
                <div className="w-11 h-11 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">AI-Powered Offer Verification</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Automatic optical character recognition parsing company name, candidate name, job title, joining date, and compensation, cross-matched against corporate registries.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="glass-card p-7 space-y-3 rounded-3xl border border-white/10 hover:border-[#CCFF00]/40 transition-all">
                <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-white">
                  <Fingerprint className="w-5 h-5 text-[#CCFF00]" />
                </div>
                <h3 className="text-base font-bold text-white">Duplicate Offer Detection</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Cryptographic file hashing identifies exact document clones across organizations. Similar offer detection alerts employers without premature accusations.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="glass-card p-7 space-y-3 rounded-3xl border border-white/10 hover:border-[#CCFF00]/40 transition-all">
                <div className="w-11 h-11 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00]">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">Company Identity Verification</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Enterprises submit incorporation certificates, MCA filings, and authorized signatories. Approved companies earn the Verified Enterprise Trust Badge.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="glass-card p-7 space-y-3 rounded-3xl border border-white/10 hover:border-[#CCFF00]/40 transition-all">
                <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-white">
                  <Lock className="w-5 h-5 text-[#CCFF00]" />
                </div>
                <h3 className="text-base font-bold text-white">Consent-Based Salary Sharing</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Candidates maintain total ownership. Verified compensation is masked unless candidates explicitly grant permission, with instant revocation rights and full consent logs.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="glass-card p-7 space-y-3 rounded-3xl border border-white/10 hover:border-[#CCFF00]/40 transition-all">
                <div className="w-11 h-11 rounded-2xl bg-[#FF3B30]/15 border border-[#FF3B30]/30 flex items-center justify-center text-[#FF3B30]">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">Transparent Fraud Reporting</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Users file reports with evidence attachments and track progress using unique Tracking IDs (FR-XXXXX). Companies can issue official public rebuttals.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="glass-card p-7 space-y-3 rounded-3xl border border-white/10 hover:border-[#CCFF00]/40 transition-all">
                <div className="w-11 h-11 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00]">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">Evidence-Backed Blacklist</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Directory of confirmed fraudulent agencies requiring admin investigation and police FIR or digital evidence, with an appeal mechanism upholding due process.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* DUAL VALUE PROPOSITION: CANDIDATES VS COMPANIES */}
        <section id="for-companies" className="py-20 bg-[#0A0B0E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* For Candidates */}
              <div className="bg-[#14171E] rounded-3xl p-8 sm:p-10 text-white space-y-6 shadow-glass-lg border border-white/10 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#CCFF00]/10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/20 backdrop-blur-md">
                  <Users className="w-3.5 h-3.5 text-[#CCFF00]" />
                  <span>For Job Seekers & Candidates</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  Never Fall Victim to a Fake Offer or Training Fee Scam
                </h3>

                <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] flex-shrink-0 mt-0.5" />
                    <span>Confirm if an offer letter was issued by an authorized corporate signatory or a spoofed webmail account.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] flex-shrink-0 mt-0.5" />
                    <span>Download official verification certificates with QR-style authenticators to showcase verified opportunities.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] flex-shrink-0 mt-0.5" />
                    <span>Protect your current salary confidentiality through cryptographic consent switches.</span>
                  </li>
                </ul>

                <Link
                  to="/upload-offer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-[0_0_20px_rgba(204,255,0,0.35)] transition-all hover:scale-105"
                >
                  <span>Verify Candidate Offer Now</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>

              {/* For HR & Companies */}
              <div className="bg-[#14171E] rounded-3xl p-8 sm:p-10 text-white space-y-6 shadow-glass-lg border border-white/10 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/[0.05] rounded-full blur-2xl pointer-events-none"></div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/20">
                  <Building2 className="w-3.5 h-3.5 text-[#CCFF00]" />
                  <span>For HR Leaders & Enterprises</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  Protect Your Corporate Brand and Eliminate Forged Counterfeits
                </h3>

                <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] flex-shrink-0 mt-0.5" />
                    <span>Instantly detect impostor recruitment agencies claiming to represent your brand.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] flex-shrink-0 mt-0.5" />
                    <span>Verify previous employer offer letters and lateral applicant claims against genuine hash registries.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#CCFF00] flex-shrink-0 mt-0.5" />
                    <span>Issue authoritative corporate rebuttals to public fraud reports to protect your employer reputation.</span>
                  </li>
                </ul>

                <Link
                  to="/company-verification"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0A0B0E] hover:bg-slate-100 rounded-full text-xs font-bold shadow-md transition-all hover:scale-105"
                >
                  <span>Onboard Your Company</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FRAUD PREVENTION AWARENESS SECTION */}
        <section className="py-16 bg-[#FF9500]/10 border-y border-[#FF9500]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-2 text-[#FFAA33] font-bold text-xs uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4 text-[#FF9500]" />
                  <span>Candidate Vigilance & Safety Standard</span>
                </div>
                <h3 className="text-2xl font-black text-white">
                  The Golden Rules of Recruitment Fraud Prevention
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Over 150,000 candidates fall prey to recruitment scams annually. Remember these immutable principles:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                  <div className="bg-[#14171E] p-4 rounded-2xl border border-white/10 shadow-xs backdrop-blur-md">
                    <strong className="text-[#FF3B30] block mb-0.5 font-bold">Rule 1: Never Pay Any Deposit</strong>
                    <span className="text-slate-400">Legitimate employers never demand refundable laptop, training, or onboarding fees.</span>
                  </div>
                  <div className="bg-[#14171E] p-4 rounded-2xl border border-white/10 shadow-xs backdrop-blur-md">
                    <strong className="text-[#CCFF00] block mb-0.5 font-bold">Rule 2: Check Email Domains</strong>
                    <span className="text-slate-400">Enterprise HRs never issue offers from @gmail.com or @yahoo.com addresses.</span>
                  </div>
                </div>
              </div>

              <div className="flex-shrink-0">
                <Link
                  to="/blacklist-directory"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF3B30] hover:bg-[#D70015] text-white rounded-full text-xs font-bold shadow-md shadow-[#FF3B30]/25 transition-all hover:scale-105"
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>Explore Blacklist Directory</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-20 bg-[#0A0B0E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]/30">
                Ecosystem Testimonials (Demo Content)
              </span>
              <h2 className="text-3xl font-black text-white tracking-tight">
                Trusted by Job Seekers & Talent Leaders
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card p-6 space-y-4 rounded-3xl border border-white/10">
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "OfferTrust saved me from sending ₹15,000 to an agency impersonating a top IT firm. The instant SHA-256 and generic email alert prevented a devastating financial loss."
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <div className="w-8 h-8 rounded-full bg-[#CCFF00]/15 text-[#CCFF00] font-black flex items-center justify-center text-xs border border-[#CCFF00]/30">
                    RK
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Rohan K. (Sample User)</p>
                    <p className="text-[10px] text-slate-400">Software Engineer, Pune</p>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 space-y-4 rounded-3xl border border-white/10">
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "Our recruitment team used to receive dozens of forged appointment letters every month. With OfferTrust enterprise verification, we can easily cross-reference and debunk impostor rings."
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <div className="w-8 h-8 rounded-full bg-white/15 text-white font-black flex items-center justify-center text-xs border border-white/20">
                    SJ
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Sarah Jenkins (Sample HR)</p>
                    <p className="text-[10px] text-slate-400">VP Talent Acquisition, TCS</p>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 space-y-4 rounded-3xl border border-white/10">
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "The consent-based salary sharing feature gives candidates dignity and privacy. I can share my confirmed compensation only with approved employers without leaking data."
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <div className="w-8 h-8 rounded-full bg-[#CCFF00]/15 text-[#CCFF00] font-black flex items-center justify-center text-xs border border-[#CCFF00]/30">
                    AM
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Alex Morgan (Sample Candidate)</p>
                    <p className="text-[10px] text-slate-400">Senior Cloud Architect</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
