"use client";
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantI({ data, themeColor }) {
  // Demo integration/tech icons for the orbit
  const orbitIcons = [
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg'
  ];

  return (
    <section className="relative min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center overflow-hidden font-sans">
      
      {/* Background Concentric Rings */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-40">
        {[1, 2, 3, 4].map((ring) => (
          <motion.div 
            key={ring}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: ring * 0.2, ease: "easeOut" }}
            className="absolute rounded-full border border-slate-300/50"
            style={{ width: `${ring * 350}px`, height: `${ring * 350}px` }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center mt-20">
        
        {/* Orbiting Icons */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 md:gap-8 mb-10 md:mb-12">
          {orbitIcons.map((icon, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + (idx * 0.1) }}
              className={`w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center p-2 sm:p-3 border border-slate-100 ${idx === 3 ? 'scale-125 z-20 border-blue-200' : 'z-10'}`}
              style={idx === 3 ? { borderColor: themeColor || '#3B82F6', boxShadow: `0 20px 25px -5px ${(themeColor || '#3B82F6')}40` } : {}}
            >
              <img src={icon} alt="tech icon" className="w-full h-full object-contain" />
            </motion.div>
          ))}
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-sm font-bold text-slate-700 mb-8 w-fit">
            <Sparkles className="w-4 h-4" style={{ color: themeColor || '#3B82F6' }} />
            {data.business_name || 'The Tech Partner'}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6 md:mb-8">
            Built For <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500">
              Growing Companies
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-12 max-w-2xl mx-auto">
            {data.tagline || 'Cast your tech worries on us and focus on growing your business with our cutting-edge infrastructure.'}
          </p>

          {/* CTA & Social Proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            
            {data.buttonEffect === 'specular' ? (
              <SpecularButton 
                size="md"
                baseColor={themeColor || '#3B82F6'}
                textColor="#ffffff"
                lineColor="#ffffff"
                intensity={2}
                autoAnimate={true}
              >
                {data.button_text || 'Get in touch'}
              </SpecularButton>
            ) : (
              <button 
                className="px-8 py-4 rounded-full text-white font-bold transition-all hover:scale-105 shadow-xl flex items-center gap-2"
                style={{ backgroundColor: themeColor || '#3B82F6', boxShadow: `0 10px 25px -5px ${(themeColor || '#3B82F6')}60` }}
              >
                {data.button_text || 'Get in touch'} &rarr;
              </button>
            )}

            {/* Floating Avatars next to CTA */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {[1,2,3,4].map((i) => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+40}`} className="w-10 h-10 rounded-full border-2 border-[#F8FAFC] shadow-sm" alt="User" />
                ))}
              </div>
              <div className="text-sm font-bold text-slate-600">
                <span className="text-slate-900">+500</span> joined
              </div>
            </div>
            
          </div>
        </motion.div>

      </div>
    </section>
  );
}
