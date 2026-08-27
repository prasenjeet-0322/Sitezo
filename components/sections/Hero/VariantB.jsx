"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantB({ data, themeColor }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden">
      
      {/* Premium Dark Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, ${themeColor}15 1px, transparent 1px), linear-gradient(to bottom, ${themeColor}15 1px, transparent 1px)`,
          backgroundSize: '4rem 4rem',
          maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 40%, transparent 100%)'
        }}
      />
      
      {/* Central Glow */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[100px] pointer-events-none z-0"
        style={{ backgroundColor: themeColor }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span 
            className="inline-block px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-8 border border-white/10 text-white backdrop-blur-md"
            style={{ boxShadow: `0 0 20px ${themeColor}20` }}
          >
            Introducing Excellence
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-[0.95] mb-8"
        >
          <AnimatedText text={data.business_name || 'Your Brand'} effect={data.textEffect} />
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-2xl text-slate-400 font-light max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {data.tagline || 'Experience the future of digital innovation with our cutting-edge, premium solutions.'}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex justify-center"
        >
          {data.buttonEffect === 'specular' ? (
            <SpecularButton 
              size="lg"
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
              className="px-10 py-5 rounded-full text-white font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-white/10"
              style={{ 
                backgroundColor: themeColor,
                boxShadow: `0 0 30px ${themeColor}40`
              }}
            >
              {data.button_text || 'Explore Now'}
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}