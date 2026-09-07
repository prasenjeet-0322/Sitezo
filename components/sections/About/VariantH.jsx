"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart, Star, Users, ArrowRight } from 'lucide-react';

export default function AboutVariantH({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#A86F5B';
  const badgeText = data.badgeText || 'ABOUT US';
  const heading = data.heading || 'More Than Photos,';
  const headingAccent = data.headingAccent || "It's Your Story";
  const description = data.description || 'We are a passionate team of photographers dedicated to capturing real emotions, genuine smiles and unforgettable moments. Our goal is to create timeless images that you and your loved ones will cherish forever.';
  const aboutImage = data.about_image || 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=800&q=80';
  const buttonText = data.button_text || 'Know Our Story';

  const features = [
    {
      icon: Camera,
      title: 'Professional',
      subtitle: 'Equipment'
    },
    {
      icon: Heart,
      title: 'Personalized',
      subtitle: 'Experience'
    },
    {
      icon: Star,
      title: 'Creative',
      subtitle: 'Approach'
    },
    {
      icon: Users,
      title: 'A Team',
      subtitle: 'That Cares'
    }
  ];

  return (
    <section id="about" className="relative w-full overflow-hidden bg-[#FAF7F2] py-16 sm:py-24 font-serif">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Photographer Portrait with Tilted Polaroid Sticker */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Main Rounded Portrait Frame */}
            <div className="relative w-full max-w-md aspect-[4/4.2] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-[#2D2320]/10 border-4 border-white bg-[#F5ECE1]">
              <img
                src={aboutImage}
                alt="Photographer with camera"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
              />
              
              {/* Hand-drawn heart outline badge top-left */}
              <div className="absolute top-6 left-6 text-[#A86F5B] text-3xl select-none">
                ♡
              </div>
            </div>

            {/* Pinned Polaroid Sticker: "Passion Behind Every Click ♡" */}
            <motion.div
              animate={{ rotate: [-4, -2, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-2 sm:left-4 bg-white p-3.5 pb-5 rounded-2xl shadow-xl border border-[#F0E6DC] text-center -rotate-3 z-20"
            >
              <div className="text-xs sm:text-sm font-serif italic font-bold text-[#2D2320] leading-tight">
                Passion <br /> Behind <br /> Every Click ♡
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Story & 4 Feature Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            {/* Subtitle Badge */}
            <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#A86F5B] mb-3 font-sans">
              {badgeText}
            </span>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2320] tracking-tight leading-[1.15] mb-5">
              {heading} <br />
              <span className="italic font-normal">{headingAccent}</span>
            </h2>

            {/* Body */}
            <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
              {description}
            </p>

            {/* CTA Button & Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center pt-2">
              
              {/* Button */}
              <div className="sm:col-span-5 font-sans">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 bg-[#A86F5B] hover:bg-[#965E4C] text-white font-semibold text-sm rounded-full shadow-lg shadow-[#A86F5B]/20 hover:shadow-[#A86F5B]/35 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span>{buttonText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* 4 Round Icon Feature Pills */}
              <div className="sm:col-span-7 grid grid-cols-2 gap-4 font-sans">
                {features.map((feat, idx) => {
                  const Icon = feat.icon;
                  return (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white border border-[#EFE5DB] flex items-center justify-center text-[#A86F5B] shrink-0 shadow-2xs">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <h4 className="text-xs font-bold text-[#2D2320] leading-tight">
                          {feat.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 leading-tight">
                          {feat.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
