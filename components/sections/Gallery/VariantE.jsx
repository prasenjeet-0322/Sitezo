"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eye, Camera } from 'lucide-react';

export default function GalleryVariantE({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#20B2AA'; // Teal

  const defaultLookbooks = [
    {
      title: "The Royal Hand-Stack",
      category: "Kadas & Haathphools",
      price: "From ₹4,800",
      image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "The Maharani Choker",
      category: "Bridal Kundan & Emeralds",
      price: "From ₹18,500",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Pastel Symphony",
      category: "Freshwater Pearls & Mathapatti",
      price: "From ₹12,400",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "The Heritage Payal",
      category: "Anklets & Charm Bracelets",
      price: "From ₹3,600",
      image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=700&q=80",
    },
  ];

  const rawList = (data.lookbooks && Array.isArray(data.lookbooks) && data.lookbooks.length > 0)
    ? data.lookbooks
    : (data.images && Array.isArray(data.images) && data.images.length > 0)
      ? data.images
      : defaultLookbooks;

  const lookbooks = rawList.map(item => ({
    title: typeof item === 'string' ? 'Lookbook' : (item.title || item.caption || item.name || 'Lookbook'),
    category: typeof item === 'string' ? 'Collection' : (item.category || item.tag || 'Bridal Collection'),
    price: typeof item === 'string' ? '' : (item.price || ''),
    image: typeof item === 'string' ? item : (item.image || item.url || '')
  }));

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-2"
          >
            <Camera className="w-4 h-4 text-teal-600" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-teal-700">
              #YOURBRAND • BRIDAL LOOKBOOK
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-stone-900 tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {data.heading || "The Bridal Lookbook"}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-stone-600 text-sm max-w-xl mx-auto"
          >
            {data.subheading || "Real brides & bespoke styling inspirations captured across unforgettable celebrations."}
          </motion.p>
        </div>

        {/* 4 Tall Vertical Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {lookbooks.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative rounded-sm overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col"
            >
              {/* Image Frame */}
              <div className="relative aspect-[9/16] sm:aspect-[3/5] w-full overflow-hidden bg-stone-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Floating View Icon on Hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-stone-900 shadow-xl transform scale-75 group-hover:scale-100 transition-transform">
                    <Eye className="w-5 h-5 text-teal-700" />
                  </div>
                </div>

                {/* Content Overlay Bottom */}
                <div className="absolute bottom-0 inset-x-0 p-3 sm:p-5 text-white flex flex-col justify-end">
                  <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-teal-300 uppercase mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-xs sm:text-base font-bold leading-tight mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {item.title}
                  </h3>
                  <span className="text-[10px] sm:text-xs text-stone-300 font-medium">
                    {item.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
