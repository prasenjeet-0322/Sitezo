"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function HeroVariantJ({ data, themeColor }) {
  const primaryColor = themeColor || '#B58455';
  const buttonColor = data.customColors?.primaryButton || '#14281D';
  const bgColor = data.customColors?.background || '#F7F4F0';
  const textColor = data.customColors?.text || '#1F2924';

  const heading = data.heading || 'Discover Elegance That Lasts';
  const headingAccent = data.headingAccent || 'Forever';
  
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: bgColor }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">
        
        {/* Left Content Area */}
        <div className="w-full px-6 sm:px-8 lg:px-12 py-16 lg:py-24 flex flex-col justify-center relative z-10">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <span className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase" style={{ color: primaryColor }}>
              {data.tagline || 'Timeless Beauty, Crafted For You'}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-[70px] font-serif leading-[1.1] tracking-tight mb-6"
            style={{ color: textColor, fontFamily: 'Playfair Display, serif' }}
          >
            {heading} <br className="hidden md:block" />
            <span className="italic font-light" style={{ color: primaryColor }}>{headingAccent}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 mb-8"
          >
            <div className="w-8 h-[1px]" style={{ backgroundColor: primaryColor }}></div>
            <div className="w-2 h-2 rotate-45" style={{ border: `1px solid ${primaryColor}` }}></div>
            <div className="w-8 h-[1px]" style={{ backgroundColor: primaryColor }}></div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base md:text-lg text-slate-600 mb-10 max-w-md leading-relaxed"
          >
            {data.description || "Exquisite jewelry. Exceptional craftsmanship. Made to celebrate life's most precious moments."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-16"
          >
            <a 
              href="?pageId=shop"
              className="w-full sm:w-auto px-8 py-4 font-bold text-xs tracking-widest uppercase text-white transition-all hover:opacity-90 text-center"
              style={{ backgroundColor: buttonColor }}
            >
              {data.button_text || 'Shop Collection'}
            </a>
            <a 
              href="?pageId=contact"
              className="w-full sm:w-auto px-8 py-4 font-bold text-xs tracking-widest uppercase transition-all hover:bg-black/5 text-center"
              style={{ color: textColor, border: `1px solid ${textColor}30` }}
            >
              Custom Design
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[1,2,3].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i+20}`} className="w-10 h-10 rounded-full border-2" style={{ borderColor: bgColor }} alt="Customer" />
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-700 mb-0.5">Trusted by 20,000+ Happy Customers</span>
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-medium text-slate-500">4.9 (2,340 Reviews)</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Right Image Area - Hidden on mobile as requested */}
        <div className="hidden lg:block w-full h-[50vh] lg:h-auto relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full h-full relative flex items-end justify-center"
          >
            <img 
              src={data.hero_image || '/lady_jewelry_theme.jpg'}
              alt="Elegance"
              className="w-[85%] h-[95%] object-contain object-bottom drop-shadow-2xl"
              style={{ mixBlendMode: 'darken' }}
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
