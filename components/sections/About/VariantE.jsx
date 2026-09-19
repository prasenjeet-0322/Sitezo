"use client";
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function AboutVariantE({ data, themeColor }) {
  const image = (data.images && data.images[0]) || 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80';

  return (
    <section className="bg-slate-950 py-16 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12 mb-12 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <span 
              className="inline-block px-4 py-2 rounded-full text-xs font-bold tracking-[0.2em] uppercase mb-8 border border-white/10 text-white"
              style={{ backgroundColor: `${themeColor}20` }}
            >
              The Vision
            </span>
            <h2 className="text-4xl md:text-4xl lg:text-5xl font-black text-white tracking-tighter leading-[1.05]">
              Redefining the standard of <span className="italic font-light text-slate-400">excellence.</span>
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:flex items-center justify-center w-24 h-24 rounded-full border border-white/20"
          >
            <ArrowRight className="w-8 h-8 text-white rotate-45" />
          </motion.div>
        </div>

        {/* Massive Image Breakout */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full h-[40vh] sm:h-[50vh] md:h-[70vh] rounded-[2rem] md:rounded-[4rem] overflow-hidden relative mb-12 md:mb-24"
        >
          <div className="absolute inset-0 bg-slate-900/20 mix-blend-multiply z-10" />
          <img 
            src={image} 
            alt="About Our Vision" 
            className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
          />
        </motion.div>

        {/* Content Split */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          <div className="w-full md:w-1/3">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold text-white mb-6"
            >
              Our Philosophy
            </motion.h3>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[1px]"
              style={{ backgroundColor: themeColor }}
            />
          </div>
          <div className="w-full md:w-2/3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-3xl text-slate-400 font-light leading-relaxed max-w-3xl"
            >
              {data.about_text || 'We are driven by a singular focus: to create work that matters. We strip away the unnecessary, leaving only what is essential, beautiful, and impactful. Our process is rooted in deep collaboration and an obsessive attention to detail.'}
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-16 grid grid-cols-2 gap-8"
            >
              <div>
                <h4 className="text-white font-bold mb-2 text-lg">Innovation</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Always pushing the boundaries of what is possible.</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-2 text-lg">Integrity</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Doing the right thing, even when no one is watching.</p>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
