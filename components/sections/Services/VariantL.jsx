"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function ServicesVariantL({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#A86F5B';
  const badgeText = data.badgeText || 'OUR SERVICES';
  const heading = data.heading || 'Every Story Deserves to be Captured';
  const subtitle = data.subtitle || 'From the first heartbeat to a lifetime of togetherness — we turn your special moments into timeless memories.';

  const defaultServices = [
    {
      id: 1,
      title: 'Baby Photoshoot',
      description: 'Tiny smiles, big memories',
      icon: '👶',
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=600&q=80',
      link: '#contact'
    },
    {
      id: 2,
      title: 'Maternity',
      description: 'Celebrating the journey of you',
      icon: '🤰',
      image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=600&q=80',
      link: '#contact'
    },
    {
      id: 3,
      title: 'Pre Wedding',
      description: 'Love stories before forever',
      icon: '💍',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80',
      link: '#contact'
    },
    {
      id: 4,
      title: 'Wedding',
      description: 'From rituals to real emotions',
      icon: '🪷',
      image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80',
      link: '#contact'
    },
    {
      id: 5,
      title: 'Family Shoot',
      description: 'Because family is everything',
      icon: '👨‍👩‍👧',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80',
      link: '#contact'
    }
  ];

  const services = data.services || defaultServices;

  return (
    <section id="services" className="relative w-full overflow-hidden bg-[#FAF7F2] py-16 sm:py-24 font-serif border-t border-[#F0E6DC]">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#A86F5B] mb-3 font-sans">
            {badgeText}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2320] tracking-tight leading-tight mb-4">
            {heading}
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* 5-Column Curved Arch Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
          {services.map((item, idx) => (
            <motion.div
              key={item.id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#A86F5B]/10 border border-[#EFE5DB] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Arch Shaped Photo Top */}
              <div className="relative aspect-[3/3.8] w-full overflow-hidden bg-[#F5ECE1]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity" />
              </div>

              {/* Service Details & Bottom Pill Action */}
              <div className="p-5 font-sans flex-1 flex flex-col justify-between bg-white">
                <div>
                  <div className="w-8 h-8 rounded-full bg-[#FAF7F2] border border-[#EFE5DB] flex items-center justify-center text-sm mb-2.5 shadow-2xs">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-[#2D2320] group-hover:text-[#A86F5B] transition-colors mb-1 font-serif">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-snug line-clamp-2">
                    {item.description}
                  </p>
                </div>

                {/* Arrow Button */}
                <div className="pt-4 mt-2 border-t border-[#F5EDE4] flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400 group-hover:text-[#A86F5B] transition-colors">
                    Explore
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#FAF7F2] group-hover:bg-[#A86F5B] text-slate-500 group-hover:text-white flex items-center justify-center transition-all duration-200">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
