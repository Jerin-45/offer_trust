import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Zap,
  History,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function ServiceCardsSection() {
  const services = [
    {
      title: 'Data Analysis',
      subtitle: 'Forensic Document Intelligence',
      description: 'SHA-256 cryptographic hashing cross-examined against millions of national hiring records to uncover duplicate or cloned offer letters.',
      icon: BarChart3,
      tag: 'Forensic Audit',
      link: '/verify-offer'
    },
    {
      title: 'Optimization',
      subtitle: 'Sub-Second OCR Verification',
      description: 'Automated entity resolution extracting salary, reporting structure, and join dates, verifying them against official MCA corporate registries.',
      icon: Zap,
      tag: 'OCR Pipeline',
      link: '/upload-offer'
    },
    {
      title: 'Content Tracking',
      subtitle: 'Tamper-Proof Career History',
      description: 'Immutable career credentials with QR-verifiable authenticators and fine-grained, candidate-governed salary disclosure switches.',
      icon: History,
      tag: 'Privacy Shield',
      link: '/verification-history'
    },
    {
      title: 'Risk Management',
      subtitle: 'Scam & Counterfeit Defense',
      description: 'Preempt deceptive hiring syndicates and extortion demands through heuristic domain vetting and an evidence-backed blacklist bureau.',
      icon: ShieldAlert,
      tag: 'Threat Intel',
      link: '/blacklist-directory'
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-20 bg-[#F4F7FF] dark:bg-[#070B19] relative overflow-hidden transition-colors duration-300">
      {/* Decorative background doodles and circles */}
      <div className="absolute top-10 right-10 w-48 h-48 rounded-full border border-dashed border-blue-200 dark:border-white/10 pointer-events-none"></div>
      <div className="absolute bottom-6 left-12 w-32 h-32 rounded-full border border-blue-200/60 dark:border-white/5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/80 dark:bg-white/10 text-[#2B2BFF] dark:text-[#39FF14] text-xs font-mono font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B2BFF] dark:bg-[#39FF14]"></span>
            <span>CORE RECRUITMENT VERIFICATION ENGINES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0A1128] dark:text-white tracking-tight">
            High-Performance Service Capabilities
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            Four specialized cryptographic and AI-driven services designed to protect job seekers, HR talent desks, and verified enterprises.
          </p>
        </div>

        {/* Small Bordered White Cards with Blue Icons and Green Border on Hover */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white dark:bg-[#0A1128] border border-slate-200/90 dark:border-white/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#39FF14] dark:hover:border-[#39FF14] hover:shadow-[0_15px_35px_rgba(57,255,20,0.25)] dark:hover:shadow-[0_15px_35px_rgba(57,255,20,0.35)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    {/* Small Royal-Blue Icon */}
                    <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-white/10 text-[#2B2BFF] dark:text-[#39FF14] flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs border border-blue-100 dark:border-white/15">
                      <Icon className="w-4 h-4 stroke-[2.4]" />
                    </div>

                    <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-400 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-2.5 py-0.5 rounded-full">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-heading font-bold text-[#0A1128] dark:text-white mb-1 group-hover:text-[#2B2BFF] dark:group-hover:text-[#39FF14] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[11px] font-mono font-semibold text-[#2B2BFF] dark:text-[#39FF14] mb-2.5">
                    {service.subtitle}
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 dark:border-white/10">
                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#2B2BFF] dark:text-[#39FF14] group-hover:text-[#0A1128] dark:group-hover:text-white transition-colors"
                  >
                    <span>Inspect Engine</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[#39FF14]" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
