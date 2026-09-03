"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function TestimonialsVariantE({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#20B2AA'; // Turquoise

  const celebrities = [
    {
      name: "Kiara Advani",
      role: "Actress & Style Icon",
      outfit: "Emerald Choker Set",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Rashmika Mandanna",
      role: "Pan-India Star",
      outfit: "Temple Gold Kada",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Shanaya Kapoor",
      role: "Gen-Z Fashion Muse",
      outfit: "Pastel Pearl Chandbalis",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Kriti Sanon",
      role: "National Awardee",
      outfit: "Polki Statement Ring",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <section 
      id="celebrity"
      className="py-20 sm:py-28 relative overflow-hidden text-white"
      style={{ backgroundColor: primaryColor }}
    >
      {/* Subtle Pattern Background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/15 backdrop-blur-md mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-white">
              AS WORN BY ICONS
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {data.heading || "Celebrity Spotted"}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-sm max-w-xl mx-auto leading-relaxed"
          >
            {data.subheading || "Gracing red carpets, Bollywood nuptials, and prestigious fashion galas worldwide."}
          </motion.p>
        </div>

        {/* 4 Celebrity Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {celebrities.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Arched Photo Frame with Golden Border on Hover */}
              <div className="relative w-full aspect-[4/5] rounded-t-full rounded-b-md overflow-hidden bg-black/20 border-2 border-white/30 group-hover:border-white transition-all duration-500 shadow-xl mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 filter brightness-[0.95]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                
                <div className="absolute bottom-3 inset-x-0 px-3 text-center">
                  <span className="text-[10px] text-teal-200 font-medium tracking-wider block">
                    {item.outfit}
                  </span>
                </div>
              </div>

              {/* Celebrity Name & Title */}
              <h3 className="font-serif text-base sm:text-lg font-bold text-white tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                {item.name}
              </h3>
              <span className="text-[10px] sm:text-[11px] text-white/80 font-light tracking-wider uppercase mt-0.5">
                {item.role}
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-12 sm:mt-16 text-center">
          <a
            href="?pageId=collections"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white hover:bg-stone-100 text-stone-900 text-xs font-bold tracking-[0.2em] uppercase rounded-sm shadow-xl transition-all hover:scale-105"
          >
            <span>VIEW CELEBRITY CLOSET</span>
            <ArrowRight className="w-3.5 h-3.5 text-teal-700" />
          </a>
        </div>

      </div>
    </section>
  );
}
