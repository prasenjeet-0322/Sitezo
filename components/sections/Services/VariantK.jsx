"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart, Star, Compass, ArrowRight, Sparkles, Check } from 'lucide-react';

export default function ServicesVariantK({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#E06A7C';
  const heading = data.heading || 'Our Photoshoot Packages';
  const subHeading = data.subHeading || 'Beautiful memories for every little milestone';

  const defaultBadges = [
    {
      icon: Camera,
      title: 'Creative Concepts',
      desc: 'Unique & customized themes',
      bg: 'bg-pink-50 text-[#E06A7C] border-pink-100'
    },
    {
      icon: Heart,
      title: 'Safe & Comfortable',
      desc: 'Baby-friendly environment',
      bg: 'bg-rose-50 text-rose-600 border-rose-100'
    },
    {
      icon: Star,
      title: 'High-Quality Photos',
      desc: 'Timeless memories',
      bg: 'bg-amber-50 text-amber-600 border-amber-100'
    },
    {
      icon: Compass,
      title: 'Indoor & Outdoor',
      desc: 'At your preferred location',
      bg: 'bg-sky-50 text-sky-600 border-sky-100'
    }
  ];

  const defaultPackages = [
    {
      title: 'Newborn Shoot',
      age: '0 – 3 Months',
      price: '₹7,999',
      desc: 'Gentle, warm, and peaceful poses capturing the purest first days of your baby.',
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=600&q=80',
      bgColor: 'bg-[#FDF0F2] hover:bg-[#FCE5E9]',
      borderColor: 'border-pink-200/80',
      btnColor: 'bg-[#E06A7C] text-white hover:bg-[#D4596B]',
      accentBadge: 'bg-pink-100/80 text-pink-700'
    },
    {
      title: 'Baby Shoot',
      age: '4 – 12 Months',
      price: '₹8,999',
      desc: 'Playful smiles, tummy time, sitting milestones, and curious giggles.',
      image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80',
      bgColor: 'bg-[#FEF9E7] hover:bg-[#FDF2CD]',
      borderColor: 'border-amber-200/80',
      btnColor: 'bg-amber-500 text-white hover:bg-amber-600',
      accentBadge: 'bg-amber-100 text-amber-800'
    },
    {
      title: 'Birthday Shoot',
      age: '1st, 2nd, 3rd Year',
      price: '₹9,999',
      desc: 'Cake smash celebrations, balloon decor, and energetic milestone portraits.',
      image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
      bgColor: 'bg-[#EBF5FB] hover:bg-[#D9ECF8]',
      borderColor: 'border-sky-200/80',
      btnColor: 'bg-sky-500 text-white hover:bg-sky-600',
      accentBadge: 'bg-sky-100 text-sky-800'
    },
    {
      title: 'Theme Shoots',
      age: 'Creative & Customized',
      price: '₹11,999',
      desc: 'Fairy gardens, vintage tubs, little chef, pilot, and storybook concepts.',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80',
      bgColor: 'bg-[#E8F8F5] hover:bg-[#D1F2EB]',
      borderColor: 'border-emerald-200/80',
      btnColor: 'bg-emerald-500 text-white hover:bg-emerald-600',
      accentBadge: 'bg-emerald-100 text-emerald-800'
    }
  ];

  const packages = (data.services && data.services.length > 0) ? data.services : defaultPackages;

  return (
    <section id="packages" className="py-20 lg:py-28 bg-[#FFFDF9] relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. TOP 4 FEATURE PILL BADGES ROW */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {defaultBadges.map((badge, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5"
            >
              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${badge.bg}`}>
                <badge.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-sm">{badge.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{badge.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 2. SECTION HEADER WITH PLAYFUL SQUIGGLES */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-[#E06A7C] text-lg select-none">〰️</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 tracking-tight">
              {heading}
            </h2>
            <span className="text-[#E06A7C] text-lg select-none">〰️</span>
          </div>
          <p className="text-base sm:text-lg text-slate-600">
            {subHeading}
          </p>
        </div>

        {/* 3. 4-COLUMN PACKAGES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {packages.map((pkg, idx) => {
            const bgClass = pkg.bgColor || defaultPackages[idx % defaultPackages.length].bgColor;
            const borderClass = pkg.borderColor || defaultPackages[idx % defaultPackages.length].borderColor;
            const btnClass = pkg.btnColor || defaultPackages[idx % defaultPackages.length].btnColor;
            const badgeClass = pkg.accentBadge || defaultPackages[idx % defaultPackages.length].accentBadge;
            const imageSrc = pkg.image || defaultPackages[idx % defaultPackages.length].image;
            const ageText = pkg.age || defaultPackages[idx % defaultPackages.length].age;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className={`rounded-[2rem] p-5 sm:p-6 border ${borderClass} ${bgClass} transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between group`}
              >
                <div>
                  {/* Photo Frame */}
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/60 mb-5 shadow-xs relative">
                    <img 
                      src={imageSrc} 
                      alt={pkg.title || pkg.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=600&q=80";
                      }}
                    />
                  </div>

                  {/* Title & Age Range */}
                  <div className="mb-3">
                    <h3 className="text-xl font-black text-slate-800 mb-1 group-hover:text-[#E06A7C] transition-colors">
                      {pkg.title || pkg.name}
                    </h3>
                    <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${badgeClass}`}>
                      {ageText}
                    </span>
                  </div>

                  {/* Description */}
                  {pkg.desc && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {pkg.desc}
                    </p>
                  )}
                </div>

                {/* Price & Action Button */}
                <div className="pt-4 border-t border-black/5 flex items-center justify-between mt-auto">
                  {pkg.price && (
                    <span className="text-lg font-black text-slate-900">
                      {pkg.price}
                    </span>
                  )}
                  <a
                    href="#contact"
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all group-hover:scale-110 ml-auto ${btnClass}`}
                    title="Book this package"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
