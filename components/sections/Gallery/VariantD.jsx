"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function GalleryVariantD({ data, themeColor }) {
  const primaryColor = themeColor || '#B58455';
  
  const defaultImages = [
    { url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80', caption: 'RINGS' },
    { url: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80', caption: 'NECKLACES' },
    { url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80', caption: 'EARRINGS' },
    { url: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80', caption: 'BRACELETS' },
    { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', caption: 'WATCHES' },
  ];

  const rawImages = (data?.images && Array.isArray(data.images) && data.images.length > 0)
    ? data.images
    : defaultImages;

  const displayImages = rawImages.map(img => ({
    url: typeof img === 'string' ? img : (img?.url || img?.image || ''),
    caption: typeof img === 'string' ? '' : (img?.caption || img?.title || img?.name || '')
  }));

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase" style={{ color: primaryColor }}>
            {data?.heading || 'SHOP BY CATEGORY'}
          </span>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {displayImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex flex-col"
            >
              <a href="?pageId=shop" className="block cursor-pointer">
                <div className="relative aspect-[3/4] w-full mb-6 overflow-hidden bg-[#F7F4F0] p-6 rounded-sm">
                  <img 
                    src={img.url || 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80'} 
                    alt={img.caption || `Category ${idx + 1}`}
                    className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-sm font-bold tracking-widest text-slate-900 uppercase mb-2 group-hover:text-amber-700 transition-colors">
                    {img.caption || `CATEGORY ${idx + 1}`}
                  </h3>
                  <div className="flex items-center justify-center gap-1 text-xs text-slate-500 font-medium group-hover:text-slate-900 transition-colors">
                    Explore Now <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
