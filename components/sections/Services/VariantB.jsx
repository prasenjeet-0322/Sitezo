"use client";
import { motion } from 'framer-motion';

export default function ServicesVariantB({ data, themeColor }) {
  const services = data.services || [
    { name: 'Core Architecture', description: 'Building the unbreakable foundation of your digital product.', price: '$1k+' },
    { name: 'Visual Identity', description: 'Designing the look, feel, and soul of your brand.', price: '$2k+' },
    { name: 'Performance Tuning', description: 'Optimizing speeds to milliseconds for better conversion.', price: '$500+' },
    { name: 'Cloud Infrastructure', description: 'Scalable deployment setups that grow with you.', price: '$1.5k+' }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#050505] relative overflow-hidden">
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none"
           style={{
             background: `radial-gradient(circle at top, ${themeColor}, transparent 70%)`
           }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl lg:text-4xl font-black text-white tracking-tighter mb-6">
              Engineering <span style={{ color: themeColor }}>Excellence.</span>
            </h2>
            <p className="text-lg text-slate-400 font-light">
              We specialize in deep, technical solutions wrapped in beautiful interfaces. Discover our core capabilities below.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative bg-[#0a0a0a] rounded-3xl p-10 border border-white/5 overflow-hidden hover:border-white/20 transition-colors duration-500"
            >
              {/* Animated Accent Line */}
              <div 
                className="absolute top-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-700 ease-out"
                style={{ backgroundColor: themeColor }}
              />

              <div className="flex items-start justify-between gap-4 mb-16">
                <div 
                  className="text-4xl font-black opacity-5 group-hover:opacity-10 transition-opacity duration-500"
                  style={{ color: themeColor }}
                >
                  0{idx + 1}
                </div>
                <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-white/5 text-slate-300 border border-white/5">
                  {service.price}
                </span>
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:translate-x-2 transition-transform duration-300">
                {service.name}
              </h3>
              <p className="text-slate-400 font-light text-lg leading-relaxed group-hover:translate-x-2 transition-transform duration-300 delay-75">
                {service.description}
              </p>

              {/* Glowing Orb on Hover */}
              <div 
                className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full blur-[80px] opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none"
                style={{ backgroundColor: themeColor }}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}