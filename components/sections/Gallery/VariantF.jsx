"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, ArrowRight, Camera } from 'lucide-react';

export default function GalleryVariantF({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#E06A7C';
  const heading = data.heading || 'Featured Gallery';
  const subtitle = data.subtitle || 'A glimpse into our world of little smiles';
  const buttonText = data.buttonText || 'View Full Gallery';

  const defaultCategories = ['All', 'Newborn', 'Babies', 'Birthdays', 'Theme Shoots'];
  const categories = data.categories || defaultCategories;
  const [activeCategory, setActiveCategory] = useState('All');

  const defaultImages = [
    {
      id: 1,
      category: 'Newborn',
      title: 'Peaceful Slumber',
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=600&q=80',
      tag: '0-3 Months'
    },
    {
      id: 2,
      category: 'Babies',
      title: 'Floral Wonder',
      image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80',
      tag: '6 Months'
    },
    {
      id: 3,
      category: 'Newborn',
      title: 'Cozy Basket Nest',
      image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80',
      tag: 'Newborn'
    },
    {
      id: 4,
      category: 'Theme Shoots',
      title: 'Sunny Summer Swag',
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
      tag: 'Theme'
    },
    {
      id: 5,
      category: 'Birthdays',
      title: 'First Cake Smash',
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=600&q=80',
      tag: '1st Birthday'
    },
    {
      id: 6,
      category: 'Theme Shoots',
      title: 'Bubble Bath Fun',
      image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80',
      tag: 'Splish Splash'
    },
    {
      id: 7,
      category: 'Theme Shoots',
      title: 'Little Teddy Bear',
      image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80',
      tag: 'Costume'
    },
    {
      id: 8,
      category: 'Birthdays',
      title: 'Dapper Little Prince',
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=600&q=80',
      tag: 'Milestone'
    },
    {
      id: 9,
      category: 'Newborn',
      title: 'Winter Knitted Warmth',
      image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80',
      tag: 'Cosy'
    },
    {
      id: 10,
      category: 'Babies',
      title: 'Garden Fairy Blossoms',
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=600&q=80',
      tag: 'Outdoor'
    }
  ];

  const galleryItems = data.images || defaultImages;

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category?.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="gallery" className="relative w-full overflow-hidden bg-[#FFFDF9] py-16 sm:py-24 font-sans border-t border-pink-50/80">
      {/* Decorative Pastel Backdrops */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 right-1/4 w-80 h-80 bg-pink-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-sky-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          {/* Header Title with Squiggly Lines */}
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="text-pink-400 font-bold text-xl select-none">〰️</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
              {heading}
            </h2>
            <span className="text-pink-400 font-bold text-xl select-none">〰️</span>
          </div>
          
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            {subtitle}
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {categories.map((cat) => {
              const isActive = activeCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#E06A7C] text-white shadow-md shadow-pink-500/25 scale-105'
                      : 'bg-white hover:bg-pink-50/50 text-slate-600 border border-slate-200/80 hover:border-pink-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 10-Item Photo Grid (2x5 on desktop) */}
        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-5 mb-12"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                key={item.id || index}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-white shadow-xs hover:shadow-xl hover:shadow-pink-950/10 border border-pink-100/60 transition-all duration-300 cursor-pointer"
              >
                {/* Photo */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Gentle Pastel Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3.5 flex flex-col justify-end text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black truncate">{item.title}</span>
                    <Heart className="w-3.5 h-3.5 fill-[#E06A7C] text-[#E06A7C] shrink-0" />
                  </div>
                  {item.tag && (
                    <span className="text-[10px] text-pink-200 font-medium tracking-wide">
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Mini Badge in Top Left */}
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-white/85 backdrop-blur-xs text-[10px] font-bold text-slate-700 shadow-2xs group-hover:opacity-0 transition-opacity">
                  {item.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View Full Gallery Button */}
        <div className="text-center">
          <a
            href="#packages"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-800 font-extrabold text-sm border-2 border-slate-800/10 hover:border-slate-800/30 shadow-2xs hover:shadow-md transition-all duration-200 group"
          >
            <span>{buttonText}</span>
            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 group-hover:text-[#E06A7C] transition-all" />
          </a>
        </div>

      </div>
    </section>
  );
}
