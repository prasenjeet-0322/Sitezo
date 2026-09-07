"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function TestimonialsVariantG({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#A86F5B';
  const badgeText = data.badgeText || 'KIND WORDS';
  const heading = data.heading || 'From Our Happy Clients';

  const defaultReviews = [
    {
      id: 1,
      quote: "The photos are absolutely beautiful! You captured our little one's personality so perfectly. We will cherish these forever!",
      author: "Priya Sharma",
      role: "Baby Photoshoot",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      rating: 5
    },
    {
      id: 2,
      quote: "Our maternity and newborn shoot felt so comfortable and calm. The candid emotions captured in every frame brought tears to our eyes!",
      author: "Ananya & Rohit",
      role: "Maternity & Newborn",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      rating: 5
    },
    {
      id: 3,
      quote: "The pre-wedding shots look like scenes straight out of a fairy tale. The team is so patient and creative with lighting!",
      author: "Meera & Siddharth",
      role: "Pre Wedding & Wedding",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      rating: 5
    }
  ];

  const reviews = data.reviews || defaultReviews;
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const current = reviews[currentIndex];

  return (
    <section id="testimonials" className="relative w-full overflow-hidden bg-[#FAF7F2] py-16 sm:py-24 font-serif border-t border-[#F0E6DC]">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#A86F5B] mb-2 font-sans">
            {badgeText}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2320] tracking-tight">
            {heading}
          </h2>
        </div>

        {/* 2-Column Split: Left Quote Card + Right Polaroid Duo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Client Testimonial */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-[#A86F5B]/5 border border-[#EFE5DB] flex flex-col justify-between"
          >
            <div>
              {/* Quote Text */}
              <p className="text-lg sm:text-xl font-normal italic text-[#2D2320] leading-relaxed mb-6">
                "{current.quote}"
              </p>

              {/* 5 Stars Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(current.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            {/* Author Meta & Carousel Nav Arrows */}
            <div className="pt-6 border-t border-[#F5EDE4] flex items-center justify-between font-sans">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#A86F5B]/30 shadow-xs">
                  <img
                    src={current.avatar}
                    alt={current.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#2D2320]">
                    {current.author}
                  </h4>
                  <p className="text-xs text-[#A86F5B] font-medium">
                    {current.role}
                  </p>
                </div>
              </div>

              {/* Prev / Next Navigation Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevReview}
                  aria-label="Previous Review"
                  className="w-9 h-9 rounded-full bg-[#FAF7F2] hover:bg-[#A86F5B] text-slate-600 hover:text-white border border-[#EFE5DB] flex items-center justify-center transition-all duration-200 cursor-pointer shadow-2xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextReview}
                  aria-label="Next Review"
                  className="w-9 h-9 rounded-full bg-[#FAF7F2] hover:bg-[#A86F5B] text-slate-600 hover:text-white border border-[#EFE5DB] flex items-center justify-center transition-all duration-200 cursor-pointer shadow-2xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Overlapping Polaroids with Handwritten Quote */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            <div className="relative w-full max-w-md h-[340px] sm:h-[380px] flex items-center justify-center">
              
              {/* Polaroid 1 (Tilted Left) */}
              <motion.div
                initial={{ opacity: 0, rotate: -10 }}
                whileInView={{ opacity: 1, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ scale: 1.05, rotate: -2, zIndex: 30 }}
                className="absolute top-2 left-4 sm:left-10 w-44 sm:w-52 bg-white p-3 pb-8 rounded-2xl shadow-xl shadow-[#2D2320]/10 border border-[#F0E6DC] transition-all cursor-pointer z-10"
              >
                <div className="w-full aspect-[4/4.5] rounded-xl overflow-hidden bg-[#F5ECE1]">
                  <img
                    src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=600&q=80"
                    alt="Mother with baby"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              {/* Polaroid 2 (Tilted Right) */}
              <motion.div
                initial={{ opacity: 0, rotate: 10 }}
                whileInView={{ opacity: 1, rotate: 5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ scale: 1.05, rotate: 1, zIndex: 30 }}
                className="absolute bottom-2 right-4 sm:right-10 w-44 sm:w-52 bg-white p-3 pb-8 rounded-2xl shadow-2xl shadow-[#2D2320]/15 border border-[#F0E6DC] transition-all cursor-pointer z-20"
              >
                <div className="w-full aspect-[4/4.5] rounded-xl overflow-hidden bg-[#F5ECE1]">
                  <img
                    src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80"
                    alt="Baby portrait"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>

            {/* Handwritten Note Text Below */}
            <div className="mt-4 text-center">
              <span className="text-base sm:text-lg font-serif italic font-bold text-[#A86F5B] tracking-wide">
                Real Families • Real Stories • Real Happiness ♡
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
