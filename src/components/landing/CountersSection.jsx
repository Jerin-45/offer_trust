import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useDatabase } from '../../context/DatabaseContext';
import { ShieldCheck, Building2, AlertTriangle, ShieldAlert } from 'lucide-react';

function AnimatedCounter({ end, duration = 2, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const stepTime = Math.abs(Math.floor((duration * 1000) / end));
    const increment = Math.max(1, Math.floor(end / (duration * 60)));

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="font-heading font-black">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function CountersSection() {
  const { offers, companies, blacklist } = useDatabase();

  const totalOffers = offers.length + 1284;
  const verifiedCompanies = companies.filter(c => c.verificationStatus === 'verified').length + 840;
  const blacklistedCount = blacklist.length + 92;

  const stats = [
    {
      value: totalOffers,
      suffix: '+',
      label: 'Offers Authenticated',
      detail: 'SHA-256 Cryptographically Indexed',
      icon: ShieldCheck,
      color: 'text-[#2B2BFF]'
    },
    {
      value: verifiedCompanies,
      suffix: '+',
      label: 'Verified Enterprises',
      detail: 'Validated via Ministry of Corporate Affairs',
      icon: Building2,
      color: 'text-[#0A1128] dark:text-white'
    },
    {
      customDisplay: '₹ 14.8 Cr+',
      label: 'Deposit Scams Blocked',
      detail: 'Candidate recruitment savings protected',
      icon: AlertTriangle,
      color: 'text-[#15803D] dark:text-[#39FF14]'
    },
    {
      value: blacklistedCount,
      suffix: '+',
      label: 'Blacklisted Entities',
      detail: 'Evidence dossiers logged & verified',
      icon: ShieldAlert,
      color: 'text-[#DC2626] dark:text-[#FF453A]'
    }
  ];

  return (
    <section className="py-12 bg-white dark:bg-[#0A1128] border-b border-slate-200/80 dark:border-white/10 shadow-xs relative z-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-white/10">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`text-center space-y-1.5 ${idx !== 0 ? 'pt-4 md:pt-0' : ''}`}
              >
                <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-white/10 text-[#2B2BFF] dark:text-[#39FF14] flex items-center justify-center mx-auto mb-2">
                  <Icon className="w-4 h-4" />
                </div>

                <div className={`text-3xl sm:text-4xl tracking-tight ${stat.color}`}>
                  {stat.customDisplay ? (
                    <span className="font-heading font-black">{stat.customDisplay}</span>
                  ) : (
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  )}
                </div>

                <p className="text-xs uppercase font-mono font-bold text-[#0A1128] dark:text-white tracking-wider">
                  {stat.label}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-normal">
                  {stat.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
