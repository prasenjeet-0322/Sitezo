"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantC({ data, themeColor }) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-black py-20 px-4">
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={data.hero_image || 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=80'} 
          alt={data.business_name || 'Hero Background'}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center mt-auto pb-10">
        
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-4xl font-serif text-white tracking-tight mb-6 drop-shadow-xl"
        >
          <AnimatedText text={data.business_name || 'The Studio'} effect={data.textEffect} />
        </motion.h1>
        
        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-base md:text-lg text-slate-300 font-light max-w-2xl mx-auto mb-8 drop-shadow-md"
        >
          {data.tagline || 'Crafting timeless narratives and unforgettable digital experiences.'}
        </motion.p>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {data.buttonEffect === 'specular' ? (
            <SpecularButton 
              size="md"
              baseColor={themeColor}
              textColor="#ffffff"
              lineColor="#ffffff"
              intensity={2}
              autoAnimate={true}
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {data.button_text || 'Discover'}
            </SpecularButton>
          ) : (
            <a 
              href="#contact" 
              className="inline-block px-8 py-3 bg-white text-black font-semibold text-sm rounded-sm hover:bg-slate-200 transition-colors"
            >
              {data.button_text || 'Discover'}
            </a>
          )}
        </motion.div>

      </div>
    </section>
  );
}