"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, Sparkles, Smile, Stars } from 'lucide-react';

export default function AboutVariantG({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#E06A7C';
  const badgeText = data.badgeText || 'About Us';
  const heading = data.heading || 'More Than Just Photos, We Capture';
  const headingAccent = data.headingAccent || 'Feelings';
  const description = data.description || 'At Little Moments, we specialize in creating heartfelt, artistic, and timeless photographs of your little ones. Our goal is to turn everyday moments into extraordinary memories that you will cherish for a lifetime.';
  const subDescription = data.subDescription || 'With warm, baby-safe studios, gentle lighting, and certified infant posing experts, every photo session feels like play.';
  const buttonText = data.buttonText || 'Know Our Story';

  const polaroids = data.polaroids || [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=600&q=80',
      caption: 'Sweet Giggle',
      rotation: '-rotate-6',
      zIndex: 'z-10',
      translate: '-translate-y-2'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80',
      caption: 'Bear Hugs',
      rotation: 'rotate-3',
      zIndex: 'z-20',
      translate: 'translate-y-4 translate-x-4'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80',
      caption: 'Milestone Smiles',
      rotation: '-rotate-3',
      zIndex: 'z-30',
      translate: 'translate-y-12 -translate-x-2'
    }
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#FFFDF9] py-16 sm:py-24 font-sans">
      {/* Background Soft Pastel Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-10 w-80 h-80 bg-pink-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-100/50 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Overlapping Polaroid Gallery + Handwritten note */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            {/* Polaroid Stack Container */}
            <div className="relative w-full max-w-md h-[420px] sm:h-[460px] flex items-center justify-center">
              
              {/* Polaroid 1 (Top Left tilted) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ scale: 1.05, rotate: -2, zIndex: 40 }}
                className="absolute top-2 left-2 sm:left-6 w-44 sm:w-52 bg-white p-3 pb-8 rounded-2xl shadow-xl shadow-pink-950/5 border border-pink-100/60 transition-all cursor-pointer"
              >
                <div className="w-full aspect-[4/5] rounded-xl overflow-hidden bg-pink-50">
                  <img
                    src={polaroids[0].image}
                    alt="Baby portrait"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-2 text-center font-caveat text-slate-600 text-sm font-semibold tracking-wide">
                  {polaroids[0].caption} ✨
                </div>
              </motion.div>

              {/* Polaroid 2 (Top Right tilted) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 4 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                whileHover={{ scale: 1.05, rotate: 1, zIndex: 40 }}
                className="absolute top-6 right-2 sm:right-6 w-44 sm:w-52 bg-white p-3 pb-8 rounded-2xl shadow-xl shadow-pink-950/5 border border-sky-100/80 transition-all cursor-pointer"
              >
                <div className="w-full aspect-[4/5] rounded-xl overflow-hidden bg-sky-50">
                  <img
                    src={polaroids[1].image}
                    alt="Baby in bear costume"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-2 text-center font-caveat text-slate-600 text-sm font-semibold tracking-wide">
                  {polaroids[1].caption} 🧸
                </div>
              </motion.div>

              {/* Polaroid 3 (Bottom Center tilted) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 40 }}
                className="absolute bottom-2 left-1/2 -translate-x-1/2 w-48 sm:w-56 bg-white p-3.5 pb-9 rounded-2xl shadow-2xl shadow-pink-950/10 border border-amber-100 transition-all cursor-pointer z-20"
              >
                <div className="w-full aspect-[4/5] rounded-xl overflow-hidden bg-amber-50">
                  <img
                    src={polaroids[2].image}
                    alt="Baby celebration"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-2 text-center font-caveat text-slate-700 text-base font-bold">
                  {polaroids[2].caption} 👑
                </div>
              </motion.div>
            </div>

            {/* Cute Handwritten Note Stamp */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-4 flex items-center gap-2 text-slate-700 font-caveat text-lg sm:text-xl font-bold tracking-wide"
            >
              <span className="text-[#E06A7C]">Cute</span> • 
              <span className="text-amber-500">Candid</span> • 
              <span className="text-sky-600">Constantly Growing</span>
              <Heart className="w-4 h-4 fill-[#E06A7C] text-[#E06A7C] inline" />
            </motion.div>
          </div>

          {/* Right Column: Story Copy + Giraffe Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative text-center lg:text-left"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 border border-pink-200/80 text-xs font-black uppercase tracking-wider mb-4 text-[#E06A7C]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{badgeText}</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 tracking-tight leading-[1.15] mb-5">
              {heading}{' '}
              <span className="bg-gradient-to-r from-[#E06A7C] to-[#FF8E53] bg-clip-text text-transparent">
                {headingAccent}
              </span>
            </h2>

            {/* Paragraphs */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
              {description}
            </p>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-8">
              {subDescription}
            </p>

            {/* Feature Checkpoints */}
            <div className="grid grid-cols-2 gap-4 mb-8 text-left">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-pink-50/60 border border-pink-100">
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-xs shadow-2xs">🧸</span>
                <span className="text-xs sm:text-sm font-bold text-slate-700">100% Baby-Safe Props</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-sky-50/60 border border-sky-100">
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-xs shadow-2xs">🌡️</span>
                <span className="text-xs sm:text-sm font-bold text-slate-700">Temperature Controlled</span>
              </div>
            </div>

            {/* CTA Button & Cartoon Giraffe Mascot */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <a
                href="#packages"
                className="w-full sm:w-auto px-8 py-4 bg-[#E06A7C] hover:bg-[#D4596B] text-white font-extrabold text-base rounded-full shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span>{buttonText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* Cute Giraffe Doodle SVG Graphic */}
              <div className="relative flex items-center gap-3">
                <svg
                  className="w-20 h-28 text-amber-400 drop-shadow-sm transition-transform hover:scale-110"
                  viewBox="0 0 100 140"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Giraffe Body */}
                  <path d="M40 85 C30 90 25 110 30 135 L55 135 C60 115 55 95 50 85 Z" fill="#FCD34D" stroke="#D97706" strokeWidth="2" />
                  {/* Giraffe Long Neck */}
                  <path d="M40 85 C42 50 45 35 48 20 L58 22 C55 35 52 50 50 85 Z" fill="#FCD34D" stroke="#D97706" strokeWidth="2" />
                  {/* Giraffe Head */}
                  <ellipse cx="56" cy="18" rx="14" ry="10" fill="#FCD34D" stroke="#D97706" strokeWidth="2" />
                  {/* Giraffe Horns / Ossicones */}
                  <line x1="50" y1="10" x2="48" y2="4" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="48" cy="3" r="2.5" fill="#92400E" />
                  <line x1="58" y1="9" x2="60" y2="3" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="60" cy="2" r="2.5" fill="#92400E" />
                  {/* Giraffe Ears */}
                  <path d="M44 16 C38 14 38 18 42 20 Z" fill="#FBBF24" />
                  <path d="M68 15 C74 13 74 17 70 19 Z" fill="#FBBF24" />
                  {/* Eyes & Smile */}
                  <circle cx="58" cy="16" r="2" fill="#1E293B" />
                  <circle cx="59" cy="15" r="0.8" fill="#FFFFFF" />
                  <path d="M63 20 Q61 24 57 23" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
                  {/* Spots */}
                  <circle cx="48" cy="40" r="3.5" fill="#D97706" />
                  <circle cx="51" cy="60" r="4" fill="#D97706" />
                  <circle cx="42" cy="105" r="5" fill="#D97706" />
                  <circle cx="49" cy="120" r="4.5" fill="#D97706" />
                  {/* Legs */}
                  <line x1="33" y1="135" x2="33" y2="139" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
                  <line x1="52" y1="135" x2="52" y2="139" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
                </svg>
                {/* Floating Heart over Giraffe */}
                <motion.div
                  animate={{ y: [0, -6, 0], scale: [1, 1.15, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="text-pink-500"
                >
                  <Heart className="w-5 h-5 fill-[#E06A7C] text-[#E06A7C]" />
                </motion.div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
