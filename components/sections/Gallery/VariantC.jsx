"use client";
import { motion } from 'framer-motion';

export default function GalleryVariantC({ data, themeColor }) {
  const defaultImages = [
    'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1513506003901-1e6a229e9d15?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?auto=format&fit=crop&w=800&q=80'
  ];

  const rawImages = (data?.images && Array.isArray(data.images) && data.images.length > 0)
    ? data.images
    : defaultImages;

  const images = rawImages.map(img => typeof img === 'string' ? img : (img?.url || img?.image || ''));

  return (
    <section className="py-16 bg-[#fafafa] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h2 className="text-4xl md:text-4xl font-serif font-light tracking-tight text-slate-900 mb-6">
          Selected Works
        </h2>
        <div className="w-12 h-[2px] mx-auto" style={{ backgroundColor: themeColor }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="columns-1 md:columns-2 gap-8 space-y-8">
          
          {images.map((img, idx) => {
            // Give different margins to create a scattered masonry feel
            const margins = ['mt-0', 'mt-0 md:mt-24', 'mt-0 md:-mt-12', 'mt-0 md:mt-16'];
            const marginClass = margins[idx % margins.length];

            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: (idx % 2) * 0.2 }}
                className={`break-inside-avoid relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 ${marginClass}`}
              >
                <img 
                  src={img} 
                  alt={`Portfolio ${idx + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                
                {/* Elegant Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end translate-y-4 group-hover:translate-y-0">
                  <span className="text-white/80 text-xs font-bold uppercase tracking-widest mb-2">Project 0{idx + 1}</span>
                  <div className="w-8 h-[1px] bg-white mb-2" />
                  <span className="text-white text-lg font-serif">View Details</span>
                </div>
              </motion.div>
            );
          })}
          
        </div>
      </div>
    </section>
  );
}