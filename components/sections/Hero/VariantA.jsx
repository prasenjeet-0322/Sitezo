"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantA({ data, themeColor }) {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="relative min-h-[70vh] flex items-center bg-[#fafafa] overflow-hidden py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div 
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
          className="max-w-lg"
        >
          {/* Headline */}
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
            <AnimatedText text={data.business_name || 'Your Business Name'} effect={data.textEffect} />
          </motion.h1>
          
          {/* Subheadline */}
          <motion.p variants={itemVariants} className="text-base md:text-lg text-slate-500 font-light leading-relaxed mb-8">
            {data.tagline || 'We craft elegant, powerful, and scalable solutions tailored precisely for your unique vision.'}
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
                {data.button_text || 'Get Started'}
              </SpecularButton>
            ) : (
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-6 py-3 text-white font-medium text-sm rounded-lg transition-all hover:opacity-90 shadow-md hover:shadow-lg"
                style={{ backgroundColor: themeColor }}
              >
                {data.button_text || 'Get Started'}
              </a>
            )}
          </motion.div>
        </motion.div>

        {/* Visual Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl"
        >
          <img 
            src={data.hero_image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'} 
            alt="Hero Presentation"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
