"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight, Sparkles, Star } from 'lucide-react';

export default function CtaVariantF({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#E06A7C';
  const heading = data.heading || "Let's Create Beautiful Memories Together!";
  const subtitle = data.subtitle || 'Book your baby photoshoot today and freeze these precious moments forever.';
  const buttonText = data.buttonText || 'Book a Session';

  return (
    <section className="relative w-full overflow-hidden bg-[#FFFDF9] pt-8 pb-16 sm:pb-20 font-sans">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Wavy Pastel Banner Card */}
        <div className="relative rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden bg-gradient-to-r from-[#D9EEF8] via-[#E9F5FB] to-[#FDF1F3] border border-sky-100 p-8 sm:p-12 lg:p-14 shadow-lg shadow-sky-900/5">
          
          {/* Subtle Decorative Background Elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Wavy curve SVG overlay */}
            <svg
              className="absolute -top-10 -right-10 w-96 h-96 text-pink-200/30"
              viewBox="0 0 200 200"
              fill="currentColor"
            >
              <path d="M45.7,-78.6C58.9,-71.4,69.1,-58.5,76.5,-44.6C83.9,-30.7,88.4,-15.3,86.6,-0.9C84.8,13.5,76.7,26.9,68.2,39.6C59.7,52.2,50.8,64,39,71.2C27.1,78.4,12.3,80.9,-2.1,84.4C-16.5,87.9,-33.1,92.4,-47.5,86.6C-61.9,80.8,-74.1,64.7,-81.1,47.8C-88.1,30.8,-89.9,13.1,-87.3,-3.8C-84.7,-20.7,-77.7,-36.8,-67.2,-49.6C-56.7,-62.4,-42.7,-71.9,-28.4,-78.4C-14,-84.9,0.7,-88.4,15.6,-87.5C30.6,-86.6,32.5,-85.8,45.7,-78.6Z" transform="translate(100 100)" />
            </svg>
            
            {/* Golden Star Doodles */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute top-6 left-1/3 text-amber-400 opacity-70"
            >
              <Star className="w-5 h-5 fill-amber-300" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-8 right-1/4 text-pink-400 opacity-60"
            >
              <Sparkles className="w-6 h-6" />
            </motion.div>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            
            {/* Left Side: Cute Baby Elephant Vector Mascot with Heart */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="relative">
                {/* SVG Elephant */}
                <svg
                  className="w-32 sm:w-40 h-28 sm:h-36 drop-shadow-sm transition-transform hover:scale-105 duration-300"
                  viewBox="0 0 160 130"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Elephant Body */}
                  <ellipse cx="80" cy="75" rx="55" ry="42" fill="#BEE3F8" stroke="#7DD3FC" strokeWidth="2.5" />
                  {/* Elephant Legs */}
                  <rect x="42" y="98" width="16" height="26" rx="8" fill="#90CDF4" stroke="#7DD3FC" strokeWidth="2" />
                  <rect x="68" y="98" width="16" height="26" rx="8" fill="#BEE3F8" stroke="#7DD3FC" strokeWidth="2" />
                  <rect x="94" y="98" width="16" height="26" rx="8" fill="#90CDF4" stroke="#7DD3FC" strokeWidth="2" />
                  <rect x="114" y="98" width="16" height="26" rx="8" fill="#BEE3F8" stroke="#7DD3FC" strokeWidth="2" />
                  
                  {/* Elephant Head */}
                  <circle cx="48" cy="58" r="32" fill="#BEE3F8" stroke="#7DD3FC" strokeWidth="2.5" />
                  
                  {/* Elephant Big Cute Ear */}
                  <ellipse cx="65" cy="52" rx="20" ry="24" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="2" />
                  <ellipse cx="65" cy="52" rx="14" ry="18" fill="#FCE7F3" />

                  {/* Elephant Trunk Curving Up */}
                  <path
                    d="M30 65 C20 70 12 55 18 42 C20 38 28 40 26 48 C24 54 28 58 35 60"
                    fill="#BEE3F8"
                    stroke="#7DD3FC"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* Cute Eye with Eyelash */}
                  <circle cx="36" cy="50" r="3.5" fill="#1E293B" />
                  <circle cx="37" cy="48.5" r="1.2" fill="#FFFFFF" />
                  <path d="M32 44 L36 47" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />

                  {/* Rosy Cheek */}
                  <circle cx="42" cy="58" r="5" fill="#F472B6" opacity="0.4" />

                  {/* Little Tail */}
                  <path d="M132 80 Q142 85 138 95" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" />
                </svg>

                {/* Floating Pink Heart over Trunk */}
                <motion.div
                  animate={{ y: [0, -10, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-3 left-4 text-[#E06A7C]"
                >
                  <Heart className="w-6 h-6 fill-[#E06A7C]" />
                </motion.div>
              </div>
            </div>

            {/* Middle: Content */}
            <div className="text-center lg:text-left flex-1 max-w-xl">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 tracking-tight leading-snug mb-3">
                {heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                {subtitle}
              </p>
            </div>

            {/* Right Side: Primary Coral Button */}
            <div className="shrink-0 w-full sm:w-auto text-center">
              <a
                href="#packages"
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-9 py-4 bg-[#E06A7C] hover:bg-[#D4596B] text-white font-black text-base rounded-full shadow-xl shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span>{buttonText}</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
