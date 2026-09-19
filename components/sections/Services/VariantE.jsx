"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function ServicesVariantE({ data, themeColor }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const services = data.services || [
    { name: 'Strategy & Consulting', description: 'We help you define your vision and chart a clear, actionable path to success.', price: '$150/hr' },
    { name: 'Design & Branding', description: 'Crafting stunning visual identities that resonate with your target audience.', price: 'From $2,000' },
    { name: 'Development', description: 'Robust, scalable, and secure engineering for your digital products.', price: 'Custom Quote' },
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-950 text-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-none mb-4 md:mb-6">
              Our <span style={{ color: themeColor }}>Capabilities.</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-400 font-light max-w-lg">
              We bring expertise, precision, and innovation to every project we touch.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800">
          {services.map((service, index) => {
            const isActive = activeIndex === index;
            
            return (
              <div key={index} className="border-b border-slate-800">
                <button 
                  onClick={() => setActiveIndex(isActive ? null : index)}
                  className="w-full py-6 md:py-12 flex items-center justify-between text-left group transition-colors hover:bg-slate-900/50 px-2 sm:px-4 md:px-8 rounded-2xl"
                >
                  <div className="flex items-center gap-4 md:gap-12">
                    <span className="text-base md:text-2xl font-mono text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0">
                      0{index + 1}
                    </span>
                    <h3 className={`text-2xl md:text-5xl font-bold tracking-tight transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                      {service.name}
                    </h3>
                  </div>
                  
                  <div 
                    className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center transition-all duration-300 group-hover:border-white"
                    style={{ backgroundColor: isActive ? themeColor : 'transparent', borderColor: isActive ? themeColor : undefined }}
                  >
                    {isActive ? <Minus className="w-5 h-5 text-white" /> : <Plus className="w-5 h-5 text-slate-400 group-hover:text-white" />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 md:pb-12 px-2 sm:px-4 md:px-8 pt-2 md:pt-4 flex flex-col md:flex-row md:items-start gap-6 md:gap-16">
                        <p className="text-xl text-slate-300 font-light leading-relaxed flex-1">
                          {service.description}
                        </p>
                        <div className="flex-shrink-0 bg-slate-900 px-6 py-4 rounded-xl border border-slate-800">
                          <span className="block text-sm text-slate-500 uppercase tracking-widest font-semibold mb-1">Pricing</span>
                          <span className="text-2xl font-bold text-white">{service.price}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
