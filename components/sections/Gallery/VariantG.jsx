"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, Heart } from 'lucide-react';

export default function GalleryVariantG({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#A86F5B';
  const badgeText = data.badgeText || 'OUR WORK';
  const heading = data.heading || "Moments We've Captured";
  const subtitle = data.subtitle || "A glimpse into the beautiful stories we've had the honor to be a part of.";
  const buttonText = data.buttonText || 'View Full Portfolio';

  const defaultImages = [
    {
      id: 1,
      title: 'Newborn Warmth',
      category: 'Baby Shoot',
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      title: 'Motherhood Radiance',
      category: 'Maternity',
      image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      title: 'Sunset Forever',
      category: 'Pre Wedding',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 4,
      title: 'Royal Union',
      category: 'Wedding',
      image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 5,
      title: 'Little Blossom',
      category: 'Milestones',
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 6,
      title: 'Pure Family Love',
      category: 'Family Shoot',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const galleryItems = data.images || defaultImages;

  return (
    <section id="portfolio" className="relative w-full overflow-hidden bg-[#FAF7F2] py-16 sm:py-24 font-serif border-t border-[#F0E6DC]">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Top-Right Action */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14 pb-4">
          <div>
            <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#A86F5B] mb-2 font-sans">
              {badgeText}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2320] tracking-tight">
              {heading}
            </h2>
            <p className="font-sans text-xs sm:text-sm text-slate-500 font-medium mt-1 max-w-xl">
              {subtitle}
            </p>
          </div>

          <a
            href="#contact"
            className="font-sans inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#A86F5B] hover:text-[#965E4C] transition-colors group shrink-0"
          >
            <span>{buttonText}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* 6-Column Rounded Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 lg:gap-4">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id || idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group relative aspect-[3/4.2] rounded-2xl overflow-hidden bg-[#F5ECE1] shadow-xs hover:shadow-xl hover:shadow-[#A86F5B]/15 border border-[#EFE5DB] transition-all duration-300 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600 ease-out"
                loading="lazy"
              />
              
              {/* Overlay with details */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 flex flex-col justify-end text-white font-sans">
                <span className="text-[10px] text-pink-200 uppercase tracking-wider font-bold">
                  {item.category}
                </span>
                <span className="text-xs font-bold truncate">
                  {item.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
