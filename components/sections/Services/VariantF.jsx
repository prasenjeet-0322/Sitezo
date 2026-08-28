"use client";
import { motion } from 'framer-motion';

export default function ServicesVariantF({ data, themeColor }) {
  const services = data.services && data.services.length >= 2 
    ? data.services.slice(0, 2) 
    : [
        { name: 'Ethereal Collection', description: 'Discover our newest arrivals', price: 'Explore Now', bg: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80', isDark: false },
        { name: 'Special Offer: Flat 20% Off', description: 'On all Diamond Jewellery', price: 'Shop Diamond', bg: 'https://images.unsplash.com/photo-1605100804763-247f6612719c?auto=format&fit=crop&w=800&q=80', isDark: true }
      ];

  return (
    <section className="py-8 bg-[#FAF9F6] text-slate-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-6">
          {services.map((service, idx) => {
            const isDark = idx % 2 !== 0; // Alternate dark/light
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="relative w-full md:w-1/2 h-64 md:h-80 rounded-sm overflow-hidden group flex flex-col justify-center"
              >
                {/* Background Image & Overlay */}
                <div className="absolute inset-0 z-0">
                  <div className={`absolute inset-0 z-10 ${isDark ? 'bg-gradient-to-r from-slate-900/90 to-slate-900/40' : 'bg-gradient-to-r from-white/90 to-white/40'}`} />
                  <img 
                    src={service.image || (idx === 0 ? 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80' : 'https://images.unsplash.com/photo-1605100804763-247f6612719c?auto=format&fit=crop&w=800&q=80')}
                    alt={service.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Content */}
                <div className="relative z-20 px-8 md:px-12 w-full max-w-sm">
                  <span className={`text-[10px] font-bold tracking-widest uppercase block mb-3 ${isDark ? 'text-white/70' : 'text-slate-500'}`}>
                    {service.description || 'Special Offer'}
                  </span>
                  
                  <h3 className={`text-2xl md:text-3xl font-serif leading-tight mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {service.name}
                  </h3>
                  
                  <button 
                    className={`px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                      isDark 
                        ? 'bg-transparent border border-white/30 text-white hover:bg-white hover:text-slate-900'
                        : 'bg-transparent border border-slate-300 text-slate-900 hover:bg-slate-900 hover:text-white'
                    }`}
                    style={!isDark && themeColor ? { borderColor: themeColor, color: themeColor } : {}}
                  >
                    {service.price || 'Shop Now'} &rarr;
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
