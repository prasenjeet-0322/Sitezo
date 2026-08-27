"use client";
import { motion } from 'framer-motion';
import AnimatedText from '../../ui/AnimatedText';
import dynamic from 'next/dynamic';
import { ArrowUpRight } from 'lucide-react';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantA({ data, themeColor }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-[#fafafa] overflow-hidden">
      {/* Abstract decorative shape */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ opacity: 0.05, scale: 1, rotate: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute -top-1/4 -right-1/4 w-[120%] h-[120%] rounded-full blur-[100px] pointer-events-none"
        style={{ backgroundColor: themeColor }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 pt-20 pb-12 lg:py-32"
        >
          <motion.div variants={itemVariants} className="mb-6 flex items-center gap-4">
            <span className="w-12 h-[2px]" style={{ backgroundColor: themeColor }} />
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-800">
              Welcome
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 tracking-tighter leading-[1.05] mb-8">
            <AnimatedText text={data.business_name || 'Your Business Name'} effect={data.textEffect} />
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-2xl text-slate-500 font-light leading-relaxed max-w-2xl mb-12">
            {data.tagline || 'We craft elegant, powerful, and scalable solutions tailored precisely for your unique vision.'}
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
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
                {data.button_text || 'Get Started'}
              </SpecularButton>
            ) : (
              <a 
                href="#contact" 
                className="group relative inline-flex items-center justify-center px-8 py-4 text-white font-medium text-lg rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-xl"
                style={{ backgroundColor: themeColor }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {data.button_text || 'Get Started'}
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </a>
            )}
            
            <a href="#about" className="text-slate-500 font-medium hover:text-slate-900 transition-colors px-4 py-2">
              Learn more
            </a>
          </motion.div>
        </motion.div>

        {/* Floating Image / Graphics */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="lg:col-span-5 relative hidden lg:block"
        >
          <div className="relative w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-slate-900/10 z-10" />
            <img 
              src={data.hero_image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'} 
              alt="Hero Presentation"
              className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
            />
          </div>
          {/* Decor */}
          <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-full border border-slate-200/50 backdrop-blur-3xl -z-10" />
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20" style={{ backgroundColor: themeColor }} />
        </motion.div>
      </div>
    </section>
  );
}
