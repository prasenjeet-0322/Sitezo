"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantB({ data, themeColor }) {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-slate-900 text-white overflow-hidden">
      {/* Abstract Shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" style={{ backgroundColor: themeColor }} />
      <div className="absolute top-40 right-20 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" style={{ backgroundColor: themeColor }} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full flex flex-col md:flex-row items-center gap-12">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="flex-1 space-y-6">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.1]">
            <AnimatedText text={data.business_name || 'Business'} effect={data.textEffect} />
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 font-light max-w-lg">
            {data.tagline || 'Experience the difference.'}
          </p>
          <div className="pt-4 flex gap-4">
            {data.buttonEffect === 'specular' ? (
              <SpecularButton 
                size="lg"
                baseColor={themeColor}
                textColor="#ffffff"
                lineColor="#ffffff"
                intensity={2}
                autoAnimate={true}
                onClick={() => {
                  const el = document.getElementById('services');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Services
              </SpecularButton>
            ) : (
              <a href="#services" className="px-8 py-4 rounded-full font-bold text-white shadow-lg transition-transform hover:scale-105" style={{ backgroundColor: themeColor }}>
                Explore Services
              </a>
            )}
          </div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="flex-1 w-full h-[500px] bg-slate-800 rounded-3xl overflow-hidden relative border border-slate-700 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/80 to-transparent z-10" />
          <img src={data.hero_image || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80'} alt="Hero" className="w-full h-full object-cover mix-blend-overlay opacity-80" />
        </motion.div>
      </div>
    </section>
  );
}