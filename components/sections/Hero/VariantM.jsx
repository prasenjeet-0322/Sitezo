"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function HeroVariantM({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#A86F5B'; // Warm terracotta taupe
  const businessName = data.business_name || 'Moments';
  const tagline = data.tagline || 'PHOTOGRAPHY';
  const badgeText = data.badgeText || "CAPTURING LIFE'S MOST BEAUTIFUL CHAPTERS";
  const heading = data.heading || 'Little Moments';
  const headingAccent = data.headingAccent || 'Big Memories';
  const description = data.description || 'Professional photography for maternity, newborns, babies, families, pre-weddings and more.';
  const heroImage = data.hero_image || 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1200&q=85';
  const buttonText = data.button_text || 'Book a Session';

  const stats = data.stats || [
    { value: '500+', label: 'Happy Clients' },
    { value: '5+', label: 'Years Experience' },
    { value: '1000+', label: 'Moments Captured' }
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#FAF7F2] pt-12 pb-16 lg:pt-16 lg:pb-24 font-serif">
      {/* Soft Ambient Warm Bokeh & Fairy Light Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden font-sans">
        <div className="absolute top-0 right-0 w-full lg:w-2/3 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#F4EBE1]/90 via-[#F8F2EA]/60 to-transparent" />
        <div className="absolute top-12 right-1/4 w-72 h-72 bg-[#EAD8C7]/50 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#F5ECE1]/70 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Typography, Story & CTAs */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 text-center lg:text-left pt-2"
          >
            {/* Elegant Subtitle Badge */}
            <div className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#A86F5B] mb-5 font-sans">
              {badgeText}
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-[#2D2320] tracking-tight leading-[1.12] mb-4">
              {heading} <br />
              <span className="italic font-normal relative inline-block text-[#3B2C27]">
                {headingAccent}
                {/* Hand-drawn heart outline */}
                <span className="inline-block ml-3 text-[#A86F5B] not-italic text-3xl sm:text-4xl align-middle">
                  ♡
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="font-sans text-base sm:text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {description}
            </p>

            {/* Action Buttons */}
            <div className="font-sans flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <a
                href="#services"
                className="w-full sm:w-auto px-8 py-4 bg-[#A86F5B] hover:bg-[#965E4C] text-white font-semibold text-sm sm:text-base rounded-full shadow-lg shadow-[#A86F5B]/20 hover:shadow-[#A86F5B]/35 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span>{buttonText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="w-full sm:w-auto px-7 py-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm sm:text-base rounded-full border border-slate-200 hover:border-slate-300 shadow-2xs transition-all flex items-center justify-center"
              >
                View Our Work
              </a>
            </div>

            {/* Trust Metrics Strip */}
            <div className="font-sans grid grid-cols-3 gap-4 pt-6 border-t border-[#E8DFD5] max-w-md mx-auto lg:mx-0">
              {stats.map((st, i) => (
                <div key={i} className="text-left">
                  <div className="text-xl sm:text-2xl font-black text-[#2D2320] tracking-tight">
                    {st.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Hero Visual with Bokeh & Floating Note Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Main Portrait Frame with Organic Rounded Corners */}
            <div className="relative w-full max-w-lg aspect-[4/3.8] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-[#2D2320]/10 border-4 border-white">
              <img 
                src={heroImage} 
                alt="Baby moments photography" 
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Handwritten "These Moments Matter ♡" Card */}
            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 right-2 sm:right-6 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-lg border border-[#F0E6DC] text-center rotate-3 hidden sm:block"
            >
              <span className="text-sm font-serif italic font-bold text-[#A86F5B] tracking-wide block leading-tight">
                These Moments <br /> Matter ♡
              </span>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
