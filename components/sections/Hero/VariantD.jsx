"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantD({ data, themeColor }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col lg:flex-row bg-white overflow-hidden">
      {/* Left Content Area */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl w-full space-y-8"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-4">
            <div className="h-[1px] w-12" style={{ backgroundColor: themeColor }}></div>
            <span 
              className="text-sm font-medium tracking-[0.2em] uppercase"
              style={{ color: themeColor }}
            >
              Welcome to
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tighter leading-[1.05]">
            <AnimatedText text={data.business_name || 'Your Business Name'} effect={data.textEffect} />
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-500 font-light leading-relaxed max-w-lg">
            {data.tagline || 'Your catchy tagline goes here. Make it memorable and impactful.'}
          </motion.p>
          
          <motion.div variants={itemVariants} className="pt-8">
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
                {data.button_text || 'Get in Touch'}
              </SpecularButton>
            ) : (
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-8 py-4 text-white font-semibold text-lg transition-all duration-300 hover:opacity-90 hover:scale-105"
                style={{ backgroundColor: themeColor }}
              >
                {data.button_text || 'Get in Touch'}
              </a>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Right Image Area */}
      <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-full relative overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-slate-900/10 z-10" />
          <img 
            src={data.hero_image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80'} 
            alt={data.business_name || 'Hero Image'}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </div>
    </section>
  );
}
