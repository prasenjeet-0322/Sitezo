"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantB({ data, themeColor }) {
  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center bg-[#050505] overflow-hidden py-20 px-4">
      
      {/* Subtle Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(to right, ${themeColor} 1px, transparent 1px), linear-gradient(to bottom, ${themeColor} 1px, transparent 1px)`,
          backgroundSize: '3rem 3rem',
          maskImage: 'radial-gradient(circle at center, black 30%, transparent 80%)'
        }}
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-4xl font-bold text-white tracking-tight leading-tight mb-6"
        >
          <AnimatedText text={data.business_name || 'Your Brand'} effect={data.textEffect} />
        </motion.h1>

        {/* Subheadline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-base md:text-lg text-slate-400 font-light max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {data.tagline || 'Experience the future of digital innovation with our cutting-edge, premium solutions designed for maximum impact.'}
        </motion.p>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          {data.buttonEffect === 'specular' ? (
            <SpecularButton 
              size="md"
              baseColor={themeColor}
              textColor="#ffffff"
              lineColor="#ffffff"
              intensity={3}
              autoAnimate={true}
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {data.button_text || 'Explore Now'}
            </SpecularButton>
          ) : (
            <a 
              href="#contact" 
              className="px-8 py-3 rounded-lg text-white font-medium text-sm hover:opacity-90 transition-opacity border border-white/10"
              style={{ backgroundColor: themeColor }}
            >
              {data.button_text || 'Explore Now'}
            </a>
          )}
        </motion.div>

        {/* Visual Component */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-3xl aspect-[21/9] bg-slate-900 rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-slate-800"
        >
          <img 
            src={data.hero_image || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80'} 
            alt="Product Preview"
            className="w-full h-full object-cover opacity-80"
          />
        </motion.div>

      </div>
    </section>
  );
}