"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, Camera, Sparkles } from 'lucide-react';

export default function HeroVariantL({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#E06A7C'; // Warm coral rose
  const businessName = data.business_name || 'Little Moments';
  const tagline = data.tagline || 'BABY PHOTOGRAPHY';
  const heading = data.heading || 'Tiny Feet';
  const headingAccent = data.headingAccent || 'Big Stories';
  const subHeading = data.subHeading || 'Captured with Love';
  const description = data.description || "Because they grow up so fast — let's make these moments last forever.";
  const heroImage = data.hero_image || 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=85';
  const buttonText = data.button_text || 'Book a Session';

  return (
    <section className="relative w-full overflow-hidden bg-[#FFFDF9] pt-12 pb-20 lg:pt-16 lg:pb-28 font-sans">
      {/* Decorative Doodles & Soft Pastels Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft pastel ambient glow */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-pink-100/50 rounded-full blur-3xl" />
        <div className="absolute top-20 right-10 w-96 h-96 bg-sky-100/60 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl" />
        
        {/* Floating Cartoon Cloud Top Left */}
        <motion.div 
          animate={{ y: [0, -8, 0], rotate: [-1, 1, -1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-8 left-[18%] hidden sm:flex items-center gap-1 bg-white/90 backdrop-blur-xs px-4 py-2 rounded-full border border-sky-100 shadow-sm shadow-sky-100/50"
        >
          <span className="text-xl">☁️</span>
          <span className="text-[11px] font-bold text-sky-700">Pure Joy</span>
        </motion.div>

        {/* Floating Sun Doodle Top Right */}
        <motion.div 
          animate={{ rotate: [0, 10, -5, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-6 right-[12%] hidden lg:flex flex-col items-center"
        >
          <div className="w-14 h-14 rounded-full bg-amber-200/80 border-2 border-dashed border-amber-400 flex items-center justify-center text-amber-600 shadow-inner">
            <span className="text-2xl">☀️</span>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 text-center lg:text-left pt-4"
          >
            {/* Tagline / Subtitle Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 border border-pink-200/80 text-xs font-bold uppercase tracking-wider mb-6 text-[#E06A7C] shadow-2xs">
              <Camera className="w-3.5 h-3.5" />
              <span>{tagline}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-800 tracking-tight leading-[1.1] mb-3">
              {heading} <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#E06A7C] via-[#F27A8A] to-[#FF8E53] bg-clip-text text-transparent">
                {headingAccent}
              </span>
            </h1>

            {/* Cute Subheading with Heart */}
            <div className="flex items-center justify-center lg:justify-start gap-2 text-lg sm:text-xl font-bold text-[#E06A7C] mb-4">
              <Heart className="w-5 h-5 fill-[#E06A7C] text-[#E06A7C] animate-pulse" />
              <span>{subHeading}</span>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#packages"
                className="w-full sm:w-auto px-8 py-4 bg-[#E06A7C] hover:bg-[#D4596B] text-white font-extrabold text-base rounded-full shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span>{buttonText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#gallery"
                className="w-full sm:w-auto px-7 py-4 bg-white hover:bg-slate-50 text-slate-700 font-bold text-base rounded-full border border-slate-200 hover:border-slate-300 shadow-2xs transition-all flex items-center justify-center"
              >
                View Gallery
              </a>
            </div>

            {/* Mini Trust Counter */}
            <div className="mt-10 pt-6 border-t border-slate-200/60 flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <span className="text-amber-500 text-sm font-bold">★★★★★</span>
                <span>500+ Happy Parents</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-slate-300" />
              <div>100% Baby-Safe Studio</div>
            </div>
          </motion.div>

          {/* Right Column: Hero Visual with Playful Floating Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-6 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg">
              
              {/* Outer Pastel Halo Ring */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-pink-200/50 via-sky-200/40 to-amber-200/40 rounded-[2.5rem] blur-xl transform -rotate-1 pointer-events-none" />

              {/* Main Photo Card */}
              <div className="relative bg-white p-3 sm:p-4 rounded-[2.5rem] shadow-2xl shadow-pink-900/10 border border-pink-100 overflow-hidden">
                <div className="aspect-[4/3] sm:aspect-[1.15/1] rounded-[2rem] overflow-hidden bg-slate-100 relative group">
                  <img 
                    src={heroImage} 
                    alt="Adorable baby photoshoot" 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=85";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60" />
                </div>
              </div>

              {/* Floating Floating Note Badge */}
              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-2 sm:-right-4 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-pink-100 shadow-xl shadow-pink-500/10 max-w-[170px] text-center transform rotate-2"
              >
                <div className="text-[11px] font-black text-slate-800 tracking-tight leading-snug">
                  Small Moments, <br />
                  <span className="text-[#E06A7C]">Big Memories</span> ❤️
                </div>
              </motion.div>

              {/* Cute Rainbow Doodle Bottom Left */}
              <motion.div 
                animate={{ rotate: [-2, 2, -2] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-2 sm:-left-4 bg-gradient-to-r from-sky-50 to-pink-50 border border-sky-200/70 px-4 py-2 rounded-2xl shadow-md flex items-center gap-2"
              >
                <span className="text-xl">🌈</span>
                <div className="text-left">
                  <span className="text-[10px] font-bold text-slate-700 block leading-tight">Milestone Magic</span>
                  <span className="text-[9px] text-[#E06A7C] font-semibold">0 to 5 Years</span>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
