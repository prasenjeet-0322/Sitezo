"use client";
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, RotateCcw, Gem } from 'lucide-react';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantG({ data, themeColor }) {
  const trustItems = [
    { icon: <ShieldCheck className="w-5 h-5" />, title: "Premium Quality", desc: "100% Certified" },
    { icon: <Truck className="w-5 h-5" />, title: "Free Shipping", desc: "On all orders" },
    { icon: <RotateCcw className="w-5 h-5" />, title: "Easy Returns", desc: "30-Day Guarantee" },
    { icon: <Gem className="w-5 h-5" />, title: "Luxury Materials", desc: "Crafted to last" }
  ];

  return (
    <section className="relative bg-[#FAF9F6] text-slate-900 font-sans overflow-hidden">
      
      {/* Split Layout Container */}
      <div className="flex flex-col lg:flex-row min-h-[85vh]">
        
        {/* Left Content Area */}
        <div className="w-full lg:w-[45%] flex flex-col justify-center px-6 lg:px-16 py-16 lg:py-0 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl mx-auto lg:mx-0"
          >
            {/* Eyebrow */}
            <span className="text-xs tracking-[0.2em] uppercase font-bold mb-4 block" style={{ color: themeColor }}>
              {data.business_name || 'Timeless Elegance'}
            </span>
            
            {/* Elegant Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-slate-900 tracking-tight leading-[1.1] mb-5 md:mb-6">
              Crafted to Shine, <br/>
              <span className="italic font-light text-slate-600">Made for You.</span>
            </h1>
            
            {/* Tagline */}
            <p className="text-base text-slate-600 font-light leading-relaxed mb-10 max-w-md">
              {data.tagline || 'Discover exquisite designs that celebrate every moment of your life.'}
            </p>
            
            {/* CTA */}
            <motion.div 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              {data.buttonEffect === 'specular' ? (
                <SpecularButton 
                  size="md"
                  baseColor={themeColor}
                  textColor="#ffffff"
                  lineColor="#ffffff"
                  intensity={2}
                  autoAnimate={true}
                  onClick={() => {
                    const el = document.getElementById('shop');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {data.button_text || 'Explore Collection'}
                </SpecularButton>
              ) : (
                <a 
                  href="#shop" 
                  className="flex items-center justify-center px-8 py-4 text-white font-medium text-sm tracking-wider uppercase transition-colors hover:opacity-90"
                  style={{ backgroundColor: themeColor }}
                >
                  {data.button_text || 'Explore Collection'} &rarr;
                </a>
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Right Image Area */}
        <div className="w-full lg:w-[55%] relative h-[50vh] lg:h-auto">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/10 z-10" />
            <img 
              src={data.hero_image || 'https://images.unsplash.com/photo-1599643478524-fb66f7ca3656?auto=format&fit=crop&w=1200&q=80'} 
              alt="Luxury Jewellery"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </div>
      </div>

      {/* Built-in Trust Bar */}
      <div className="w-full border-t border-b border-slate-200 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 py-5 md:py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {trustItems.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1) }}
                className="flex items-center gap-3 md:gap-4 py-2"
              >
                <div className="flex-shrink-0" style={{ color: themeColor }}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-bold text-slate-900">{item.title}</h4>
                  <p className="text-[9px] md:text-[10px] text-slate-500 font-medium uppercase tracking-wider">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
