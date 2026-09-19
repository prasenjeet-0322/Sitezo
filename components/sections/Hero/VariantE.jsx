"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantE({ data, themeColor }) {
  return (
    <section className="relative min-h-[70vh] flex flex-col lg:flex-row items-center justify-center bg-slate-950 px-4 py-16 overflow-hidden">
      
      {/* Background Decor */}
      <div 
        className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[100px] opacity-20 pointer-events-none"
        style={{ backgroundColor: themeColor }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Card: Text & CTA */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-[45%] bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8 lg:p-8 shadow-2xl relative z-20 lg:-mr-12"
        >
          {/* Headline */}
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.1] mb-6">
            <AnimatedText text={data.business_name || 'Your Brand'} effect={data.textEffect} />
          </h1>
          
          {/* Subheadline */}
          <p className="text-base text-slate-400 font-light leading-relaxed mb-8">
            {data.tagline || 'Experience the future of digital excellence with our premium solutions tailored to your unique needs.'}
          </p>

          {/* CTA */}
          <div>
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
                {data.button_text || 'Start Now'}
              </SpecularButton>
            ) : (
              <a 
                href="#contact" 
                className="inline-flex px-6 py-3 rounded-lg text-white font-medium text-sm transition-all hover:scale-105 shadow-lg"
                style={{ backgroundColor: themeColor }}
              >
                {data.button_text || 'Start Now'}
              </a>
            )}
          </div>
        </motion.div>

        {/* Right Area: Visual */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full lg:w-[65%] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative z-10"
        >
          <div className="absolute inset-0 bg-slate-900/20 mix-blend-overlay z-10" />
          <img 
            src={data.hero_image || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80'} 
            alt="Hero Presentation"
            className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-700"
          />
        </motion.div>

      </div>
    </section>
  );
}
