"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function HeroVariantK({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#20B2AA'; // Turquoise accent
  const heading = data.heading || 'Royal Jewelry Collection';
  const tagline = data.tagline || 'HERITAGE & HANDCRAFTED LUXURY';
  const description = data.description || 'Discover the majestic grandeur of handcrafted Polki, Kundan & 92.5 Sterling Silver jewellery designed for the modern bride.';
  const bgImage = data.hero_image || 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1800&q=85';

  return (
    <section className="relative w-full min-h-[650px] lg:min-h-[80vh] flex items-center justify-center overflow-hidden bg-stone-900">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage} 
          alt="Royal Bridal Jewelry" 
          className="w-full h-full object-cover object-center filter brightness-[0.78] contrast-[1.08] transition-transform duration-1000 scale-105"
        />
        {/* Soft Vignette / Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/50" />
        <div className="absolute inset-0 bg-teal-950/20 mix-blend-color" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 py-24 text-center flex flex-col items-center">
        
        {/* Tagline Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 text-teal-300"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-teal-200">
            {tagline}
          </span>
          <Sparkles className="w-3.5 h-3.5" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-serif text-white tracking-tight leading-[1.1] mb-6 drop-shadow-md"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {heading}
        </motion.h1>

        {/* Decorative Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-teal-400 to-transparent" />
          <div className="w-1.5 h-1.5 rotate-45 border border-teal-300 bg-teal-400/40" />
          <div className="w-12 h-[1px] bg-gradient-to-r from-teal-400 via-teal-400 to-transparent" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-sm sm:text-base md:text-lg text-stone-200 font-light max-w-2xl leading-relaxed mb-10 drop-shadow-sm"
        >
          {description}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="?pageId=collections"
            className="w-full sm:w-auto px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase text-stone-900 transition-all hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-2 bg-white rounded-sm shadow-xl"
          >
            <span>{data.button_text || 'EXPLORE BRIDAL'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <a
            href="https://wa.me/?text=Hi,%20I'd%20like%20to%20book%20a%20bridal%20consultation"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase text-white transition-all hover:bg-white/20 flex items-center justify-center gap-2 border border-white/40 backdrop-blur-sm rounded-sm"
          >
            <span>BOOK CONSULTATION</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
