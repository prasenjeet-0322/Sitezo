"use client";
import { motion } from 'framer-motion';
import { Layers, Shield, Zap, Target } from 'lucide-react';

const icons = [Layers, Shield, Zap, Target];

export default function ServicesVariantA({ data, themeColor }) {
  const services = data.services || [
    { name: 'Strategic Planning', description: 'Comprehensive roadmaps tailored to your vision.', price: 'Starting at $500' },
    { name: 'Creative Design', description: 'Visually stunning assets that capture attention.', price: 'Starting at $800' },
    { name: 'Technical Execution', description: 'Flawless engineering for scalable platforms.', price: 'Starting at $1200' },
    { name: 'Growth Optimization', description: 'Data-driven improvements for maximum ROI.', price: 'Custom Quote' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-24 md:py-16 bg-slate-50 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-to-b from-slate-100 to-transparent -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 mx-auto mb-8 rounded-full"
            style={{ backgroundColor: themeColor }}
          />
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6"
          >
            What We Do
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-500 font-light"
          >
            Expertise delivered with precision. We offer a suite of services designed to elevate your brand.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div 
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-300 border border-slate-100 group relative overflow-hidden"
              >
                {/* Hover Glow Effect */}
                <div 
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ backgroundColor: themeColor }}
                />

                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-slate-50 group-hover:scale-110 transition-transform duration-500"
                  style={{ color: themeColor }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.name}</h3>
                <p className="text-slate-500 font-light leading-relaxed mb-8 h-20">
                  {service.description}
                </p>
                
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">{service.price}</span>
                  <span 
                    className="w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300"
                    style={{ backgroundColor: `${themeColor}15`, color: themeColor }}
                  >
                    →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}