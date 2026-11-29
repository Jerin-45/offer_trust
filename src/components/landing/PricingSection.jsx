import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Zap, ShieldCheck, Sparkles } from 'lucide-react';

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'annual'

  const plans = [
    {
      name: 'Candidate Basic',
      tagline: 'For Individual Job Seekers',
      priceMonthly: '₹ 0',
      priceAnnual: '₹ 0',
      period: 'Forever Free',
      popular: false,
      ctaText: 'Verify Free Offer',
      ctaLink: '/verify-offer',
      features: [
        'Instant SHA-256 offer letter hashing',
        'Optical entity extraction (OCR)',
        'Domain and webmail spoof checks',
        'Candidate salary consent controls',
        'Downloadable verification certificates',
        'Anonymous scam reporting desk'
      ]
    },
    {
      name: 'HR Pro Verified',
      tagline: 'For Growth Companies & Recruiters',
      priceMonthly: '₹ 4,999',
      priceAnnual: '₹ 3,999',
      period: 'per month, billed annually',
      popular: true,
      ctaText: 'Get Started with Pro',
      ctaLink: '/company-verification',
      features: [
        'Official Verified Enterprise Badge',
        'Automated brand impersonation alerts',
        'Lateral applicant previous offer checks',
        'Corporate disclaimer & rebuttal desk',
        'Bulk batch offer verification (CSV)',
        'Priority email & ticket support',
        'Audit trail and cryptographic logs'
      ]
    },
    {
      name: 'Enterprise Shield',
      tagline: 'For High-Volume Hiring Organizations',
      priceMonthly: '₹ 14,999',
      priceAnnual: '₹ 11,999',
      period: 'per month, custom SLA',
      popular: false,
      ctaText: 'Contact Enterprise Sales',
      ctaLink: '/company-verification',
      features: [
        'Dedicated compliance officer assigned',
        'Full REST API & webhook integration',
        'Real-time ATS & HRIS connectors',
        'Evidence-backed legal blacklist actions',
        'Custom corporate sign-off workflows',
        'Single Sign-On (SSO) & RBAC roles',
        '99.9% uptime SLA guarantee'
      ]
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-[#F4F7FF] dark:bg-[#070B19] relative overflow-hidden transition-colors duration-300">
      {/* Decorative background doodles */}
      <div className="absolute top-10 left-10 w-44 h-44 rounded-full border border-dashed border-blue-200 dark:border-white/10 pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full bg-blue-100/40 dark:bg-blue-900/20 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#2B2BFF] dark:text-[#39FF14] text-xs font-mono font-bold border border-blue-100 dark:border-white/10">
            <Zap className="w-3.5 h-3.5 text-[#39FF14]" />
            <span>TRANSPARENT VALUE-DRIVEN TIERS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0A1128] dark:text-white tracking-tight">
            Simple, Transparent Pricing
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            Free forever for candidates. Scalable enterprise assurance plans designed for hiring teams and corporate recruitment desks.
          </p>

          {/* Monthly / Annual Billing Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span className={`text-xs font-mono font-bold ${billingCycle === 'monthly' ? 'text-[#0A1128] dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
              Monthly Billing
            </span>
            <button
              type="button"
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              aria-label="Toggle Billing Frequency"
              className="relative w-14 h-7 rounded-full bg-[#0A1128] dark:bg-slate-800 border border-white/10 p-1 transition-colors cursor-pointer"
            >
              <div
                className={`w-5 h-5 rounded-full bg-[#39FF14] shadow-xs transition-transform ${
                  billingCycle === 'annual' ? 'translate-x-7' : 'translate-x-0'
                }`}
              ></div>
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-mono font-bold ${billingCycle === 'annual' ? 'text-[#0A1128] dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                Annual Billing
              </span>
              <span className="text-[10px] font-mono font-black bg-[#39FF14] text-[#0A1128] px-2 py-0.5 rounded-full shadow-xs">
                SAVE 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'bg-white dark:bg-[#0A1128] border-2 border-[#39FF14] shadow-[0_20px_50px_rgba(57,255,20,0.25)] scale-105 z-20'
                  : 'bg-white dark:bg-[#0A1128] border border-slate-200/90 dark:border-white/10 shadow-[0_10px_30px_rgba(10,17,40,0.06)] hover:border-[#2B2BFF]/40 dark:hover:border-[#39FF14]/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#39FF14] text-[#0A1128] font-mono font-black text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(57,255,20,0.6)]">
                  MOST POPULAR PLAN
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-heading font-black text-[#0A1128] dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-normal mt-1">
                    {plan.tagline}
                  </p>
                </div>

                <div className="pb-4 border-b border-slate-100 dark:border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-heading font-black text-[#0A1128] dark:text-white">
                      {billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-bold">
                      {plan.name === 'Candidate Basic' ? '' : '/ month'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 dark:text-slate-400 font-mono mt-1">
                    {plan.period}
                  </p>
                </div>

                {/* Feature Checklist */}
                <div className="space-y-3">
                  <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                    What's Included:
                  </p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-[#39FF14] flex-shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <Link
                  to={plan.ctaLink}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-xs font-heading font-black transition-all ${
                    plan.popular
                      ? 'bg-[#39FF14] hover:bg-[#32E612] text-[#0A1128] shadow-[0_0_20px_rgba(57,255,20,0.5)] hover:scale-105 active:scale-95'
                      : 'bg-[#2B2BFF] hover:bg-[#1A1AFF] text-white shadow-md hover:scale-105 active:scale-95'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
