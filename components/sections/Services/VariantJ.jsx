"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function ServicesVariantJ({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#20B2AA'; // Teal

  const categories = [
    {
      title: "Earrings & Jhumkas",
      subtitle: "Chandbalis, Studs & Drops",
      count: "120+ Designs",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Chokers & Necklaces",
      subtitle: "Bridal Polki & Kundan Sets",
      count: "85+ Designs",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Mathapatti & Passa",
      subtitle: "Regal Headpieces & Tikkas",
      count: "45+ Designs",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Haathphool & Rings",
      subtitle: "Cocktail Rings & Hand Adornments",
      count: "60+ Designs",
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase block mb-3"
            style={{ color: primaryColor }}
          >
            DISCOVER THE ATELIER
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-stone-900 tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {data.heading || "Shop by Category"}
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-[2px] mx-auto"
            style={{ backgroundColor: primaryColor }}
          />
        </div>

        {/* 4 Category Tiles: 2 cols on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {categories.map((cat, idx) => (
            <motion.a
              key={idx}
              href="?pageId=shop"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative flex flex-col rounded-sm overflow-hidden bg-stone-100 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              {/* Image Frame */}
              <div className="relative aspect-square w-full overflow-hidden bg-stone-200">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
              </div>

              {/* Title & Arrow */}
              <div className="p-4 bg-white flex flex-col flex-grow justify-between border-t border-stone-100">
                <div>
                  <h3 className="font-serif text-xs sm:text-sm font-bold text-stone-900 group-hover:text-teal-700 transition-colors" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {cat.title}
                  </h3>
                  <span className="text-[10px] text-stone-500 font-light block mt-0.5">
                    {cat.subtitle}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-stone-50">
                  <span className="text-[9px] font-bold tracking-widest text-teal-700 uppercase">
                    {cat.count}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-teal-700 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
