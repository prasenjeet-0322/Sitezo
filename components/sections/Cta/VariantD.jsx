"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Truck, ShieldCheck, HeartHandshake, CheckCircle, X } from 'lucide-react';

export default function CtaVariantD({ data, themeColor }) {
  const primaryColor = themeColor || '#B58455';
  const buttonColor = data.customColors?.primaryButton || '#14281D';
  const bgColor = data.customColors?.background || '#F7F4F0';
  const [notification, setNotification] = useState(null);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const defaultFeatures = [
    { name: 'EASY RETURNS', description: '30-day hassle free returns', icon: RotateCcw },
    { name: 'FREE SHIPPING', description: 'On orders over ', icon: Truck },
    { name: 'SECURE PAYMENT', description: '100% secure & encrypted', icon: ShieldCheck },
    { name: 'LIFETIME WARRANTY', description: 'We stand behind our jewelry', icon: HeartHandshake },
  ];

  const features = data.features || defaultFeatures;

  return (
    <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: bgColor }}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Left Features Area */}
          <div className="w-full lg:w-3/5 grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon || defaultFeatures[idx % defaultFeatures.length].icon || RotateCcw;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <div className="mb-4">
                    <Icon className="w-6 h-6 stroke-[1.5]" style={{ color: primaryColor }} />
                  </div>
                  <h3 className="text-[10px] font-bold tracking-widest text-slate-800 uppercase mb-1">
                    {feature.name}
                  </h3>
                  <p className="text-[10px] text-slate-500 font-medium leading-relaxed max-w-[120px]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right CTA Box */}
          <div className="w-full lg:w-2/5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full rounded-[2rem] overflow-hidden bg-[#14281D] min-h-[250px] md:min-h-[260px] flex items-center p-8 sm:p-10 md:p-10 lg:p-10 shadow-2xl"
            >
              <div className="relative z-10 w-full sm:max-w-[75%] lg:max-w-[75%] flex flex-col items-start justify-center gap-5">
                <h2 className="text-xl md:text-2xl font-serif text-white leading-snug tracking-normal" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {data.heading || 'LUXURY PACKAGING PERFECT FOR GIFTING'}
                </h2>
                <button 
                  onClick={() => showNotification("Redirecting to shop...")}
                  className="px-6 py-3 font-bold text-xs tracking-widest uppercase text-[#14281D] bg-white transition-all hover:bg-white/90 shadow-md"
                >
                  {data.button_text || 'SHOP NOW'}
                </button>
              </div>

              {/* Decorative Right Image */}
              <div className="absolute right-0 bottom-0 top-0 w-1/2 md:w-3/5 z-0 flex justify-end pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-[#14281D] via-[#14281D]/80 to-transparent z-10 hidden sm:block"></div>
                <img 
                  src={data.image || 'https://images.unsplash.com/photo-1599643478514-4a4e030238e8?auto=format&fit=crop&w=800&q=80'} 
                  alt="Packaging" 
                  className="w-full h-full object-cover object-left opacity-80 sm:opacity-100 mix-blend-luminosity"
                />
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Custom Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-sm font-medium"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            {notification}
            <button onClick={() => setNotification(null)} className="ml-2 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
