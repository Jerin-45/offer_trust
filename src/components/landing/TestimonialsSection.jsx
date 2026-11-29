import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Quote } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Rohan Kulkarni',
      role: 'Senior Cloud Engineer, Bengaluru',
      company: 'Placed at Verified IT Firm',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      quote: 'VerifyHire saved me from sending ₹25,000 as a refundable laptop deposit to a fake recruitment consultancy claiming to represent an enterprise tech giant. The instant SHA-256 and generic email domain warning prevented catastrophic financial theft.',
      stars: 5,
      tag: 'Candidate Protection'
    },
    {
      name: 'Sarah Jenkins',
      role: 'VP Talent Acquisition',
      company: 'Tata Consultancy Services (Demo)',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      quote: 'Before VerifyHire, our HR operations desk spent hours answering candidate inquiries about forged appointment letters issued by unauthorized external recruiters. With corporate registry validation and public rebuttal statements, our brand reputation remains unimpeachable.',
      stars: 5,
      tag: 'Enterprise Brand Shield'
    },
    {
      name: 'Alex Morgan',
      role: 'Staff Systems Architect',
      company: 'Lateral Applicant & Candidate',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      quote: 'The consent-based salary sharing gives candidates absolute dignity and confidentiality. Recruiters can verify the mathematical authenticity of my compensation history without me having to expose unredacted personal bank statements.',
      stars: 5,
      tag: 'Salary Privacy'
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-[#070B19] relative overflow-hidden border-t border-slate-200/80 dark:border-white/10 transition-colors duration-300">
      {/* Decorative background shapes */}
      <div className="absolute top-12 left-10 w-52 h-52 rounded-full bg-blue-50 dark:bg-blue-900/20 blur-2xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full border border-dashed border-blue-200/60 dark:border-white/10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#2B2BFF] dark:text-[#39FF14] text-xs font-mono font-bold border border-blue-100 dark:border-white/10">
            <ShieldCheck className="w-3.5 h-3.5 text-[#39FF14]" />
            <span>ECOSYSTEM TRUST TESTIMONIALS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0A1128] dark:text-white tracking-tight">
            Trusted by Job Seekers & Talent Leaders
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            Real feedback from engineers and hiring managers safeguarding the recruitment process from forgery and scams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="bg-slate-50 dark:bg-[#0A1128] border border-slate-200/80 dark:border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-[#39FF14] dark:hover:border-[#39FF14] hover:shadow-[0_15px_35px_rgba(57,255,20,0.2)] transition-all duration-300 group hover:-translate-y-1.5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 text-[#FFBD2E]">
                    {Array.from({ length: t.stars }).map((_, sIdx) => (
                      <Star key={sIdx} className="w-4 h-4 fill-[#FFBD2E]" />
                    ))}
                  </div>

                  <span className="text-[10px] font-mono font-bold text-[#2B2BFF] dark:text-[#39FF14] bg-blue-100/70 dark:bg-white/10 px-2.5 py-0.5 rounded-full">
                    {t.tag}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-slate-200/70 dark:border-white/10">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#2B2BFF]/20 dark:ring-[#39FF14]/30"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-heading font-bold text-[#0A1128] dark:text-white">
                    {t.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-normal">
                    {t.role}
                  </p>
                  <p className="text-[10px] text-[#2B2BFF] dark:text-[#39FF14] font-mono font-medium">
                    {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
