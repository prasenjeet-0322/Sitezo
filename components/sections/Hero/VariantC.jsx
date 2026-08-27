"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';
import { ArrowDown } from 'lucide-react';
import { useRef } from 'react';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantC({ data, themeColor }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax effect for the background image
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      
      {/* Parallax Background Image */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 w-full h-[120%] -top-[10%] z-0"
      >
        <img 
          src={data.hero_image || 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=80'} 
          alt={data.business_name || 'Hero Background'}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90" />
      </motion.div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 text-center flex flex-col items-center justify-center pt-24">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-6"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white tracking-tight italic font-light drop-shadow-2xl">
            <AnimatedText text={data.business_name || 'The Studio'} effect={data.textEffect} />
          </h1>
          
          <p className="text-xl md:text-3xl text-slate-200 font-light max-w-3xl mx-auto tracking-wide leading-relaxed drop-shadow-lg">
            {data.tagline || 'Crafting timeless narratives and unforgettable digital experiences.'}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16"
        >
          {data.buttonEffect === 'specular' ? (
            <SpecularButton 
              size="lg"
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
              className="inline-block px-12 py-4 border border-white text-white font-semibold text-sm uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors duration-500 backdrop-blur-sm"
            >
              {data.button_text || 'Discover'}
            </a>
          )}
        </motion.div>

      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 uppercase tracking-[0.2em] text-[10px] font-bold">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-white/50" />
        </motion.div>
      </motion.div>

    </section>
  );
}