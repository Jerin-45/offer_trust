import React from 'react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { ServiceCardsSection } from '../components/landing/ServiceCardsSection';
import { ServicesSplitSection } from '../components/landing/ServicesSplitSection';
import { PricingSection } from '../components/landing/PricingSection';
import { TestimonialsSection } from '../components/landing/TestimonialsSection';
import { ShieldCheck, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FF] dark:bg-[#070B19] text-[#0A1128] dark:text-white flex flex-col font-sans selection:bg-[#39FF14] selection:text-[#0A1128] transition-colors duration-300">
      <Navbar />

      <main className="flex-1">
        {/* Services Page Header Banner */}
        <section className="bg-gradient-to-r from-[#1A1AFF] via-[#2B2BFF] to-[#0F0F80] text-white py-16 sm:py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-mono font-bold border border-white/20">
              <Zap className="w-3.5 h-3.5 text-[#39FF14]" />
              <span>OFFERTRUST SERVICE SUITE</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-black tracking-tight text-white">
              Recruitment Verification <span className="text-[#39FF14]">Services</span>
            </h1>
            <p className="text-base text-blue-100 max-w-2xl mx-auto font-normal">
              Explore our full spectrum of cryptographic verification, optical entity parsing, lateral applicant checking, and syndicate blacklist defenses.
            </p>
          </div>

          {/* Organic Wave Transition into light / dark background */}
          <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
            <svg
              className="hero-wave"
              viewBox="0 0 1440 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0,20L60,25C120,30,240,40,360,45C480,50,600,50,720,40C840,30,960,10,1080,10C1200,10,1320,30,1380,40L1440,50L1440,60L1380,60C1320,60,1200,60,1080,60C960,60,840,60,720,60C600,60,480,60,360,60C240,60,120,60,60,60L0,60Z"
                fill="#F4F7FF"
                className="fill-[#F4F7FF] dark:fill-[#070B19] transition-colors duration-300"
              ></path>
            </svg>
          </div>
        </section>

        {/* 1. Four Small Bordered Service Cards: Data Analysis, Optimization, Content Tracking, Risk Management */}
        <ServiceCardsSection />

        {/* 2. Split Section: Text + Checklist Bullets with Green Ticks + Video Demo with Play Button */}
        <ServicesSplitSection />

        {/* 3. Pricing Section */}
        <PricingSection />

        {/* 4. Testimonials Section */}
        <TestimonialsSection />
      </main>

      <Footer />
    </div>
  );
}
