"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';
import { ArrowRight, Star } from 'lucide-react';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantE({ data, themeColor }) {
  const bentoVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-slate-950 p-4 md:p-8 overflow-hidden">
      {/* Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ backgroundColor: themeColor }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
          
          {/* Main Title Box (Spans 2x2) */}
          <motion.div 
            variants={bentoVariants}
            initial="hidden"
            animate="visible"
            className="md:col-span-2 md:row-span-2 rounded-3xl p-8 md:p-12 flex flex-col justify-between bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-700">
              <Star className="w-48 h-48" style={{ color: themeColor }} />
            </div>
            
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 text-white shadow-sm" style={{ backgroundColor: themeColor }}>
                Introducing
              </span>
              <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">
                <AnimatedText text={data.business_name || 'Your Brand'} effect={data.textEffect} />
              </h1>
            </div>
            <p className="text-lg md:text-xl text-slate-400 font-light max-w-md mt-8">
              {data.tagline || 'Experience the future of digital excellence with our premium solutions.'}
            </p>
          </motion.div>

          {/* Image Box (Spans 2x1) */}
          <motion.div 
            variants={bentoVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="md:col-span-2 lg:col-span-2 rounded-3xl overflow-hidden relative"
          >
            <img 
              src={data.hero_image || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80'} 
              alt="Hero"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
          </motion.div>

          {/* CTA Box */}
          <motion.div 
            variants={bentoVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="rounded-3xl p-6 flex flex-col justify-center items-center text-center bg-slate-800/40 backdrop-blur-md border border-slate-700/50"
          >
            <div className="mb-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-slate-800">
                <ArrowRight className="w-8 h-8" style={{ color: themeColor }} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Get Started</h3>
            <p className="text-sm text-slate-400 mb-6">Join thousands of happy customers.</p>
            
            {data.buttonEffect === 'specular' ? (
              <SpecularButton 
                size="sm"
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
                {data.button_text || 'Start Now'}
              </SpecularButton>
            ) : (
              <a 
                href="#contact" 
                className="w-full py-3 rounded-xl text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all"
                style={{ backgroundColor: themeColor }}
              >
                {data.button_text || 'Start Now'}
              </a>
            )}
          </motion.div>

          {/* Mini Info Box */}
          <motion.div 
            variants={bentoVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="rounded-3xl p-8 flex flex-col justify-end bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 overflow-hidden relative group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity" style={{ backgroundColor: themeColor }} />
            <div className="text-4xl font-black text-white mb-1">24/7</div>
            <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Support</div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
