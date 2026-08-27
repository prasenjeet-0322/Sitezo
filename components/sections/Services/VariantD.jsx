"use client";
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';

export default function ServicesVariantD({ data, themeColor }) {
  const services = data.services || [
    { name: 'Premium Service 1', description: 'Experience unparalleled quality and dedication.', price: 'Custom' },
    { name: 'Premium Service 2', description: 'Tailored solutions designed specifically for your needs.', price: 'Custom' },
    { name: 'Premium Service 3', description: 'Innovative approaches that guarantee exceptional results.', price: 'Custom' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="py-24 bg-slate-50 overflow-hidden relative">
      {/* Decorative Blob */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 bg-opacity-20 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3"
        style={{ backgroundColor: themeColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-[0.2em] uppercase mb-4 block"
            style={{ color: themeColor }}
          >
            What We Do
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight"
          >
            Elevating your standards
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="bg-white/70 backdrop-blur-xl border border-slate-200/50 p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 relative group overflow-hidden"
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                style={{ backgroundColor: themeColor }}
              />
              
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-slate-100 bg-white group-hover:scale-110 transition-transform duration-500">
                <Layers className="w-6 h-6" style={{ color: themeColor }} />
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.name}</h3>
              <p className="text-slate-500 leading-relaxed font-light mb-8">
                {service.description}
              </p>
              
              <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-100">
                <span className="text-sm text-slate-400 font-medium uppercase tracking-wider">Starting at</span>
                <span className="text-lg font-bold text-slate-900">{service.price}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
