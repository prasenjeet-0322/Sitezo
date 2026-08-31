"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Leaf, ShieldCheck, Gift } from 'lucide-react';

export default function ServicesVariantI({ data, themeColor }) {
  const primaryColor = themeColor || '#B58455';
  
  const defaultServices = [
    { name: 'EXPERT CRAFTSMANSHIP', description: 'Precision in every detail', icon: Gem },
    { name: 'ETHICALLY SOURCED', description: 'Conflict-free diamonds & gems', icon: Leaf },
    { name: 'CERTIFIED QUALITY', description: 'Authenticity you can trust', icon: ShieldCheck },
    { name: 'LUXURY PACKAGING', description: 'Perfect for gifting', icon: Gift },
  ];

  const services = data.services || defaultServices;

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {services.map((service, idx) => {
            // Using default icons if custom not mapped, or fallback to Gem
            const Icon = service.icon || defaultServices[idx % defaultServices.length].icon || Gem;
            
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="mb-6 relative transition-transform duration-500 group-hover:-translate-y-2">
                  <Icon className="w-10 h-10 stroke-[1.5]" style={{ color: primaryColor }} />
                  <div className="absolute -inset-4 border border-transparent group-hover:border-slate-100 rounded-full transition-colors duration-500"></div>
                </div>
                
                <h3 className="text-xs font-bold tracking-widest text-slate-900 uppercase mb-3">
                  {service.name}
                </h3>
                
                <p className="text-sm text-slate-500 font-light leading-relaxed max-w-[200px]">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
