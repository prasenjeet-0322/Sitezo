"use client";
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function GalleryVariantB({ data, themeColor }) {
  const containerRef = useRef(null);
  
  const defaultImages = [
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80'
  ];

  const rawImages = (data?.images && Array.isArray(data.images) && data.images.length > 0)
    ? data.images
    : defaultImages;

  const images = rawImages.map(img => typeof img === 'string' ? img : (img?.url || img?.image || ''));

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Moves the strip horizontally as user scrolls down
  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section ref={containerRef} className="py-16 bg-[#050505] overflow-hidden text-white relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-5xl font-black tracking-tighter"
        >
          Visuals.
        </motion.h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="h-1 mt-8"
          style={{ backgroundColor: themeColor }}
        />
      </div>

      {/* Horizontal Strip */}
      <div className="w-full relative py-12">
        <motion.div 
          style={{ x: xTransform }}
          className="flex gap-8 px-4 sm:px-8 w-max"
        >
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 0.98 }}
              className="relative w-[300px] h-[400px] sm:w-[400px] sm:h-[500px] md:w-[500px] md:h-[600px] rounded-[2rem] overflow-hidden flex-shrink-0 cursor-grab active:cursor-grabbing border border-white/10 group"
            >
              <img 
                src={img} 
                alt={`Gallery ${idx + 1}`}
                className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
          {/* Duplicate for infinite feel if short array */}
          {images.map((img, idx) => (
            <motion.div 
              key={`dup-${idx}`}
              whileHover={{ scale: 0.98 }}
              className="relative w-[300px] h-[400px] sm:w-[400px] sm:h-[500px] md:w-[500px] md:h-[600px] rounded-[2rem] overflow-hidden flex-shrink-0 cursor-grab active:cursor-grabbing border border-white/10 group"
            >
              <img 
                src={img} 
                alt={`Gallery ${idx + 1}`}
                className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}