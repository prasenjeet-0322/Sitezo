"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, Heart } from 'lucide-react';

export default function TestimonialsVariantF({ data = {}, themeColor }) {
  const primaryColor = themeColor || '#E06A7C';
  const heading = data.heading || 'What Parents Say';
  const subtitle = data.subtitle || 'Real stories. Real smiles.';

  const defaultReviews = [
    {
      id: 1,
      quote: "Such a wonderful experience! They made our little one so comfortable and the pictures are just magical.",
      author: "Rohan & Sneha",
      role: "Parents of Anaya (3 Months)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      rating: 5
    },
    {
      id: 2,
      quote: "The photos are absolutely beautiful! The team was so patient and loving with our baby. Highly recommend to any parents looking for keepsake photos.",
      author: "Priya Sharma",
      role: "Aarav's Mom",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      isFeatured: true
    },
    {
      id: 3,
      quote: "Professional, creative and so gentle with newborns. We will cherish these memories forever and definitely return for his 1st birthday!",
      author: "Neha Verma",
      role: "Mom to Kabir (6 Months)",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      rating: 5
    }
  ];

  const reviews = data.reviews || defaultReviews;
  const [currentIndex, setCurrentIndex] = useState(1);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#FFFDF9] py-16 sm:py-24 font-sans">
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-pink-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <span className="text-pink-400 font-bold text-xl select-none">〰️</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
              {heading}
            </h2>
            <span className="text-pink-400 font-bold text-xl select-none">〰️</span>
          </div>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            {subtitle}
          </p>
        </div>

        {/* Testimonials Carousel / Cards Area with Left & Right Arrows */}
        <div className="relative flex items-center justify-center max-w-5xl mx-auto">
          
          {/* Left Arrow Button */}
          <button
            onClick={prevReview}
            aria-label="Previous Testimonial"
            className="absolute -left-2 sm:-left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-pink-50 text-slate-700 border border-slate-200/80 shadow-md hover:shadow-lg transition-all flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center w-full px-8 sm:px-12">
            {reviews.map((rev, idx) => {
              const isMiddle = idx === 1;
              return (
                <motion.div
                  key={rev.id || idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`relative p-6 sm:p-8 rounded-3xl transition-all duration-300 ${
                    isMiddle
                      ? 'bg-white shadow-xl shadow-pink-950/8 border-2 border-pink-200/80 md:-translate-y-2 z-10'
                      : 'bg-white/70 backdrop-blur-xs shadow-sm border border-pink-100/60 hover:bg-white hover:shadow-md'
                  }`}
                >
                  {/* Big Pink Quote Symbol for Center Card */}
                  {isMiddle && (
                    <div className="flex justify-center mb-3">
                      <span className="text-4xl font-serif text-[#E06A7C] font-black leading-none">
                        “
                      </span>
                    </div>
                  )}

                  {/* Rating Stars */}
                  <div className={`flex items-center gap-1 mb-4 ${isMiddle ? 'justify-center' : 'justify-start'}`}>
                    {[...Array(rev.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote Body */}
                  <p className={`text-slate-600 mb-6 leading-relaxed ${isMiddle ? 'text-center text-sm sm:text-base font-semibold text-slate-800' : 'text-xs sm:text-sm'}`}>
                    "{rev.quote}"
                  </p>

                  {/* Author Meta */}
                  <div className={`flex items-center gap-3 ${isMiddle ? 'justify-center' : 'justify-start'}`}>
                    {rev.avatar && (
                      <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-pink-200 shadow-2xs shrink-0">
                        <img
                          src={rev.avatar}
                          alt={rev.author}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className={isMiddle ? 'text-left' : ''}>
                      <h4 className="text-sm font-extrabold text-slate-800">
                        {rev.author}
                      </h4>
                      <p className="text-xs text-pink-600 font-medium">
                        {rev.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={nextReview}
            aria-label="Next Testimonial"
            className="absolute -right-2 sm:-right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-pink-50 text-slate-700 border border-slate-200/80 shadow-md hover:shadow-lg transition-all flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        {/* Carousel Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {[0, 1, 2].map((dot) => (
            <button
              key={dot}
              onClick={() => setCurrentIndex(dot)}
              className={`h-2 rounded-full transition-all duration-300 ${
                dot === 1 ? 'w-6 bg-[#E06A7C]' : 'w-2 bg-pink-200'
              }`}
              aria-label={`Slide ${dot + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
