"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantD({ data, themeColor }) {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="relative bg-white overflow-hidden py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col-reverse lg:flex-row items-center gap-12">
        
        {/* Left Content Area */}
        <motion.div 
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
          className="w-full lg:w-1/2 flex flex-col justify-center relative z-10"
        >
          {/* Headline */}
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
            <AnimatedText text={data.business_name || 'Your Business Name'} effect={data.textEffect} />
          </motion.h1>
          
          {/* Subheadline */}
          <motion.p variants={itemVariants} className="text-base md:text-lg text-slate-500 font-light leading-relaxed max-w-md mb-8">
            {data.tagline || 'Your catchy tagline goes here. Make it memorable and impactful.'}
          </motion.p>
          
          {/* CTA */}
          <motion.div variants={itemVariants}>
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
                {data.button_text || 'Get in Touch'}
              </SpecularButton>
            ) : (
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-6 py-3 text-white font-medium text-sm rounded-lg transition-all hover:opacity-90 shadow-md hover:shadow-lg"
                style={{ backgroundColor: themeColor }}
              >
                {data.button_text || 'Get in Touch'}
              </a>
            )}
          </motion.div>
        </motion.div>

        {/* Right Image Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 relative"
        >
          <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-slate-900/5 z-10" />
            <img 
              src={data.hero_image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80'} 
              alt={data.business_name || 'Hero Image'}
              className="w-full h-full object-cover object-center"
            />
          </div>
          
          {/* Minimal Decor */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full -z-10 opacity-20" style={{ backgroundColor: themeColor }} />
        </motion.div>

      </div>
    </section>
  );
}
