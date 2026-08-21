"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantC({ data, themeColor }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      <div className="absolute inset-0">
        <img src={data.hero_image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80'} alt="Background" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="space-y-8">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-wide" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            <AnimatedText text={data.business_name || 'The Rustic Fork'} effect={data.textEffect} />
          </h1>
          <div className="w-24 h-1 mx-auto" style={{ backgroundColor: themeColor }} />
          <p className="text-2xl text-slate-200 font-light italic">
            {data.tagline || 'Farm to table dining.'}
          </p>
          <div className="pt-8">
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
                View Menu
              </SpecularButton>
            ) : (
              <a href="#services" className="px-10 py-4 rounded font-bold text-white border-2 hover:bg-white hover:text-black transition-colors" style={{ borderColor: themeColor }}>
                View Menu
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}