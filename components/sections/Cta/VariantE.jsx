"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ShieldCheck, Gift, ArrowRight, Sparkles } from 'lucide-react';

export default function CtaVariantE({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#20B2AA'; // Teal

  const defaultPressLogos = [
    { name: "VOGUE", style: "font-serif font-black tracking-widest text-lg sm:text-2xl" },
    { name: "ELLE", style: "font-serif italic font-bold tracking-widest text-lg sm:text-2xl" },
    { name: "GRAZIA", style: "font-sans font-black tracking-widest text-base sm:text-xl" },
    { name: "BAZAAR", style: "font-serif tracking-[0.25em] font-semibold text-base sm:text-xl" },
    { name: "COSMOPOLITAN", style: "font-sans font-bold tracking-wider text-xs sm:text-sm" },
    { name: "FEMINA", style: "font-serif tracking-widest font-black text-sm sm:text-lg" },
  ];

  const defaultTrustPillars = [
    {
      icon: Globe,
      title: "WORLDWIDE EXPRESS SHIPPING",
      desc: "Insured door-to-door delivery across 150+ countries. Complimentary above ₹5,000.",
    },
    {
      icon: ShieldCheck,
      title: "100% CERTIFIED CRAFTSMANSHIP",
      desc: "Hallmarked 92.5 Sterling Silver, uncut Polki & genuine 22kt micro gold plating.",
    },
    {
      icon: Gift,
      title: "SIGNATURE KEEPSAKE PACKAGING",
      desc: "Every jewel arrives in our bespoke turquoise velvet box with a certificate of authenticity.",
    },
  ];

  const pressLogos = (data.pressLogos && Array.isArray(data.pressLogos) && data.pressLogos.length > 0) ? data.pressLogos : defaultPressLogos;
  const trustPillars = (data.trustPillars && Array.isArray(data.trustPillars) && data.trustPillars.length > 0) ? data.trustPillars : defaultTrustPillars;

  return (
    <div className="w-full bg-white">
      
      {/* 1. "AS SEEN IN" Press Logos Section */}
      <section id="press" className="py-12 sm:py-16 border-y border-stone-200/80 bg-stone-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase text-stone-400 block mb-6">
            AS SEEN IN
          </span>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16 opacity-70 hover:opacity-100 transition-opacity">
            {pressLogos.map((press, idx) => (
              <span 
                key={idx} 
                className={`${press.style} text-stone-800 hover:text-teal-700 transition-colors select-none`}
              >
                {press.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Dual Split Editorial Bridal Banner ("OVER THE SILK ROUTE") */}
      <section className="relative w-full overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[450px] lg:min-h-[520px]">
          
          {/* Left Column: Crimson Royal Bridal */}
          <div className="relative h-[320px] md:h-full overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80"
              alt="Royal Red Bride"
              className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-teal-300 block mb-1">
                ROYAL HERITAGE
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                The Crimson Polki Collection
              </h3>
            </div>
          </div>

          {/* Right Column: Pastel Ivory Bridal */}
          <div className="relative h-[320px] md:h-full overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80"
              alt="Pastel Veil Bride"
              className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-teal-300 block mb-1">
                CONTEMPORARY IVORY
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Emerald & Diamond Symphony
              </h3>
            </div>
          </div>

          {/* Center Floating Banner */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-4">
            <div className="bg-stone-900/90 backdrop-blur-md border border-white/20 text-white px-6 sm:px-10 py-4 sm:py-6 text-center rounded-sm shadow-2xl pointer-events-auto max-w-lg">
              <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.3em] uppercase text-teal-300 block mb-1">
                A ROYAL WEDDING ODYSSEY
              </span>
              <h2 className="font-serif text-xl sm:text-3xl font-bold tracking-tight mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                OVER THE SILK ROUTE
              </h2>
              <a
                href="?pageId=collections"
                className="inline-block px-6 py-2.5 bg-white hover:bg-teal-50 text-stone-900 text-[10px] font-bold tracking-widest uppercase transition-all rounded-sm"
              >
                DISCOVER THE CHAPTERS
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 3. "The Gift of Forever" Luxury Gifting Banner */}
      <section className="relative py-24 sm:py-32 bg-stone-900 overflow-hidden text-white">
        <img
          src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury Gift Box"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40 filter brightness-[0.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900/85 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <span 
              className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase block mb-3 text-teal-300"
            >
              CURATED HEIRLOOM BOXES
            </span>

            <h2 
              className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              The Gift of Forever
            </h2>

            <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed mb-8">
              Celebrate your soulmate with our handcrafted jewelry, encased in signature turquoise velvet boxes accompanied by bespoke handwritten message scrolls.
            </p>

            <a
              href="?pageId=shop"
              className="inline-flex items-center gap-2 px-8 py-4 bg-teal-500 hover:bg-teal-400 text-stone-950 text-xs font-bold tracking-[0.2em] uppercase rounded-sm shadow-xl transition-all hover:scale-105"
            >
              <span>EXPLORE GIFT BOXES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. Three Trust Pillars */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5] border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 text-center">
            {trustPillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <div key={idx} className="flex flex-col items-center p-6 bg-white rounded-sm border border-stone-200/80 shadow-sm">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-4 text-white shadow-md"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xs sm:text-sm font-bold tracking-wider uppercase text-stone-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-stone-600 text-xs leading-relaxed max-w-xs font-light">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
