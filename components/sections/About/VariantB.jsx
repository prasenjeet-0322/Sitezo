"use client";
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function AboutVariantB({ data, themeColor }) {
  const images = data.images || [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <section className="py-16 md:py-24 bg-[#050505] text-white overflow-hidden relative">
      
      {/* Background Grid Accent */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{
             backgroundImage: `linear-gradient(${themeColor} 1px, transparent 1px), linear-gradient(90deg, ${themeColor} 1px, transparent 1px)`,
             backgroundSize: '3rem 3rem',
             maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)'
           }} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 bg-white/5 border border-white/10 text-slate-300"
          >
            Who We Are
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-5xl font-black tracking-tight leading-tight mb-8"
          >
            Crafting the <span className="italic font-light text-slate-400">extraordinary.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 font-light leading-relaxed"
          >
            {data.about_text || 'We are a collective of visionaries dedicated to pushing boundaries. We don\'t just design; we engineer experiences that leave a lasting impact.'}
          </motion.p>
        </div>

        {/* Dynamic Masonry-ish Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:h-[600px]">
          
          {/* Main Large Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 relative rounded-[2rem] overflow-hidden group h-[250px] sm:h-[350px] md:h-full"
          >
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10" />
            <img src={images[0]} alt="Team" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700" />
            
            {/* Play Button Overlay Concept */}
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <div 
                className="w-20 h-20 rounded-full flex items-center justify-center backdrop-blur-md bg-white/10 border border-white/20 cursor-pointer hover:scale-110 transition-transform"
              >
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
            </div>
          </motion.div>

          <div className="md:col-span-5 flex flex-col gap-6 md:h-full">
            {/* Top Right Image */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-[2rem] overflow-hidden h-[200px] sm:h-[250px] md:h-1/2 group"
            >
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 z-10" />
              <img src={images[1] || images[0]} alt="Workspace" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 grayscale group-hover:grayscale-0" />
            </motion.div>
            
            {/* Bottom Right Stat Box */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="rounded-[2rem] md:h-1/2 bg-slate-900 border border-slate-800 p-6 md:p-8 flex flex-col justify-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-20" style={{ backgroundColor: themeColor }} />
              <h3 className="text-4xl lg:text-5xl font-black text-white mb-2">99%</h3>
              <p className="text-slate-400 font-medium uppercase tracking-widest text-sm mb-4 md:mb-6">Client Satisfaction</p>
              <p className="text-sm text-slate-500 leading-relaxed font-light">
                Our relentless pursuit of perfection ensures every deliverable exceeds expectations.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}