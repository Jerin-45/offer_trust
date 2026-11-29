import React from 'react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { HeroSection } from '../components/landing/HeroSection';
import { CountersSection } from '../components/landing/CountersSection';
import { ServiceCardsSection } from '../components/landing/ServiceCardsSection';
import { ServicesSplitSection } from '../components/landing/ServicesSplitSection';
import { PricingSection } from '../components/landing/PricingSection';
import { TestimonialsSection } from '../components/landing/TestimonialsSection';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FF] dark:bg-[#070B19] text-[#0A1128] dark:text-white flex flex-col font-sans selection:bg-[#39FF14] selection:text-[#0A1128] transition-colors duration-300">
      {/* Modern White Rounded Sticky Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 1. Large Blue Hero with Organic Wave, Word-by-Word Reveal, and Dual Illustration Variants */}
        <HeroSection />

        {/* 2. Animated Number Counters */}
        <CountersSection />

        {/* 3. Service Cards Section: Data Analysis, Optimization, Content Tracking, Risk Management */}
        <ServiceCardsSection />

        {/* 4. Services Split Section with Checklist & Interactive Video Demo Preview */}
        <ServicesSplitSection />

        {/* 5. Pricing Section with Monthly/Annual Toggle and Neon-Green Highlights */}
        <PricingSection />

        {/* 6. Ecosystem Testimonials Section */}
        <TestimonialsSection />
      </main>

      {/* 7. Modern SaaS Agency Footer */}
      <Footer />
    </div>
  );
}
