"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Feather, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AboutVariantF({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#20B2AA'; // Teal
  const darkTeal = '#134E4D';

  const heading = data.heading || "Redefining Luxury";
  const tagline = data.tagline || "CRAFTSMANSHIP & HERITAGE";
  const image = data.image || "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1000&q=80";

  return (
    <section id="story" className="py-20 sm:py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Designer / Artisan Sketching Photo */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] sm:aspect-[16/11] rounded-sm overflow-hidden shadow-2xl bg-stone-200 border-4 border-white">
                <img
                  src={image}
                  alt="Jewelry Designer Sketching"
                  className="w-full h-full object-cover object-center filter contrast-[1.05]"
                />
              </div>

              {/* Floating Experience Badge */}
              <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:right-6 bg-white p-4 sm:p-6 rounded-sm shadow-2xl border border-stone-100 flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md"
                  style={{ backgroundColor: primaryColor }}
                >
                  60+
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">Hours Per Masterpiece</h4>
                  <p className="text-[10px] text-stone-500 font-medium">Hand-carved by Royal Artisans</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Story & Details */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span 
                className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase block mb-3"
                style={{ color: primaryColor }}
              >
                {tagline}
              </span>

              <h2 
                className="text-3xl sm:text-4xl lg:text-5xl font-serif text-stone-900 tracking-tight leading-[1.15] mb-6"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {heading}
              </h2>

              <p className="text-sm sm:text-base text-stone-700 leading-relaxed mb-6 font-light">
                Rooted in centuries of royal Indian jewelry traditions, each design begins as an intricate hand-drawn sketch before our generational karigars spend over 60 hours hand-carving, setting uncut Polki, pearls, and semi-precious gemstones into hallmarked 92.5 sterling silver with micro-plated 22kt gold polish.
              </p>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed mb-8 font-light">
                We bridge regal palace aesthetics with wearable contemporary elegance—crafting timeless heirlooms destined to be treasured on your wedding day and passed down through generations.
              </p>

              {/* 3 Pillars */}
              <div className="grid grid-cols-3 gap-4 mb-10 py-4 border-y border-stone-200">
                <div className="text-center">
                  <span className="block font-serif text-xl sm:text-2xl font-bold text-stone-900" style={{ color: primaryColor }}>92.5</span>
                  <span className="text-[10px] text-stone-500 uppercase tracking-wider">Hallmarked Silver</span>
                </div>
                <div className="text-center border-x border-stone-200">
                  <span className="block font-serif text-xl sm:text-2xl font-bold text-stone-900" style={{ color: primaryColor }}>22KT</span>
                  <span className="text-[10px] text-stone-500 uppercase tracking-wider">Gold Foil Finish</span>
                </div>
                <div className="text-center">
                  <span className="block font-serif text-xl sm:text-2xl font-bold text-stone-900" style={{ color: primaryColor }}>100%</span>
                  <span className="text-[10px] text-stone-500 uppercase tracking-wider">Handcrafted Art</span>
                </div>
              </div>

              {/* Button */}
              <div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 hover:bg-teal-700 text-white text-xs font-bold tracking-[0.2em] uppercase rounded-sm transition-all shadow-md"
                >
                  <span>READ OUR FULL STORY</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
