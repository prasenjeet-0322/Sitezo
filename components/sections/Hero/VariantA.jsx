"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantA({ data, themeColor }) {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-slate-50 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-100 rounded-l-full transform translate-x-1/2 -skew-x-12 opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <span 
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold tracking-wider uppercase mb-4 shadow-sm"
            style={{ color: themeColor, backgroundColor: `${themeColor}15` }}
          >
            Welcome to
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight">
            <AnimatedText text={data.business_name || 'Your Business Name'} effect={data.textEffect} />
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-slate-600 leading-relaxed font-light">
            {data.tagline || 'Your catchy tagline goes here.'}
          </p>
          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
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
                Get in Touch
              </SpecularButton>
            ) : (
              <a 
                href="#contact" 
                className="px-8 py-4 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                style={{ backgroundColor: themeColor }}
              >
                Get in Touch
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
