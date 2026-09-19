"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';
import { Play } from 'lucide-react';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantF({ data, themeColor }) {
  const logos = [
    { name: 'RAZER', icon: 'M5.5 15.5l.5-4h2l-.5 4h-2zm4.5 0l1-8h2l-1 8h-2zm4-8h-2l-.5 4h2l.5-4zm4.5 8l-1.5-12h-2l1.5 12h2z' },
    { name: 'LOGITECH G', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5zm4 4h-2v-2h2v2zm0-4h-2V7h2v5z' },
    { name: 'INTEL', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z' }
  ];

  return (
    <section className="relative min-h-[70vh] flex flex-col bg-[#050505] overflow-hidden font-sans">
      
      {/* Intense Background Glow */}
      <div 
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] opacity-20 pointer-events-none"
        style={{ backgroundColor: themeColor }}
      />
      
      {/* Glitch Overlay Noise (Simulated with simple pattern) */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />

      <div className="flex-grow flex items-center pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Left Text Block */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-6">
              <span className="text-xs font-black tracking-[0.3em] uppercase text-red-500 mb-2 block" style={{ color: themeColor }}>
                THE ULTIMATE BATTLE AWAITS
              </span>
              
              {/* Fake Glitch Typography */}
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9] drop-shadow-[0_0_15px_rgba(255,0,0,0.3)]">
                <AnimatedText text={data.business_name || 'DOMINATE'} effect={data.textEffect} />
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">THE ARENA</span>
              </h1>
            </div>

            <p className="text-slate-400 font-medium text-base md:text-lg mb-10 max-w-md leading-relaxed">
              {data.tagline || 'Experience unparalleled performance. Bring together the world\'s best to compete for glory, fame, and legendary prizes.'}
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {data.buttonEffect === 'specular' ? (
                <div className="w-full sm:w-auto">
                  <SpecularButton 
                    size="md"
                    baseColor={themeColor}
                    textColor="#ffffff"
                    lineColor="#ffffff"
                    intensity={4}
                    autoAnimate={true}
                    onClick={() => {
                      const el = document.getElementById('contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    REGISTER NOW
                  </SpecularButton>
                </div>
              ) : (
                <a 
                  href="#contact" 
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 font-black text-sm uppercase tracking-widest text-white shadow-[0_0_20px_rgba(255,0,0,0.4)] hover:scale-105 transition-transform"
                  style={{ backgroundColor: themeColor, boxShadow: `0 0 30px ${themeColor}60` }}
                >
                  REGISTER NOW
                </a>
              )}
              
              <a 
                href="#trailer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 font-bold text-sm uppercase tracking-widest text-white border border-white/20 hover:bg-white/5 transition-colors"
              >
                WATCH TRAILER
                <Play className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Hero Visual (Cyberpunk Controller or equivalent) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Hologram frame effect */}
            <div className="absolute -inset-4 border border-white/10 rounded-3xl z-0 transform rotate-2" />
            <div className="absolute -inset-4 border border-white/10 rounded-3xl z-0 transform -rotate-1" />
            
            <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl z-10 bg-slate-900 border border-white/5">
              <img 
                src={data.hero_image || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80'} 
                alt="Gaming Hub Hero"
                className="w-full h-full object-cover mix-blend-screen scale-110 hover:scale-100 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            </div>
          </motion.div>
          
        </div>
      </div>

      {/* Social Proof Bottom Strip */}
      <div className="w-full border-t border-white/10 bg-black/50 py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center sm:justify-start gap-8 opacity-40 hover:opacity-100 transition-opacity duration-500">
          {logos.map((logo, idx) => (
            <div key={idx} className="flex items-center gap-2 grayscale brightness-200">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-white">
                <path d={logo.icon} />
              </svg>
              <span className="font-bold text-white uppercase tracking-widest text-xs">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
