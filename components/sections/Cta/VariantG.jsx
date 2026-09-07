"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';

export default function CtaVariantG({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#A86F5B';
  const heading = data.heading || "Let's Capture Your";
  const headingAccent = data.headingAccent || "Special Moments";
  const subtitle = data.subtitle || 'Book your session today and turn your moments into memories that last a lifetime.';
  const buttonText = data.buttonText || 'Book a Session';
  const bgImage = data.bgImage || 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1600&q=80';

  return (
    <section className="relative w-full overflow-hidden bg-[#2D2320] py-16 sm:py-20 font-serif text-white">
      {/* Background Image with Dark Espresso Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt="Emotional photography moments"
          className="w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#241C1A] via-[#2D2320]/95 to-[#241C1A]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          
          {/* Left Text */}
          <div className="text-center lg:text-left max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-tight mb-3">
              {heading} <br className="hidden sm:inline" />
              <span className="italic">{headingAccent}</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#D4C7BC] font-normal leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Right Action Button */}
          <div className="shrink-0 w-full sm:w-auto text-center font-sans">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white hover:bg-[#FAF7F2] text-[#2D2320] hover:text-[#A86F5B] font-bold text-sm sm:text-base rounded-full shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95 group"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4 text-[#A86F5B] group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
