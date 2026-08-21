"use client";

import { motion } from 'framer-motion';
import { Phone, Mail, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function BoldVibrant({ data }) {
  const {
    business_name,
    tagline,
    about_text,
    services = [],
    images = [],
    contact_phone,
    contact_email,
    theme_color = '#ec4899', // Default to a vibrant pink if missing
  } = data || {};

  const popIn = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", bounce: 0.5, duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const hasServices = services && services.length > 0 && services[0].name !== '';
  const hasImages = images && images.length > 0 && images[0] !== '';

  // Hex to rgba helper for glowing effects
  const hexToRgba = (hex, alpha = 1) => {
    const r = parseInt(hex.slice(1, 3), 16) || 0;
    const g = parseInt(hex.slice(3, 5), 16) || 0;
    const b = parseInt(hex.slice(5, 7), 16) || 0;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-black selection:text-white overflow-x-hidden">
      
      {/* Dynamic Header */}
      <nav className="absolute top-0 left-0 right-0 z-50 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl rounded-full px-6 py-4 flex justify-between items-center shadow-lg" style={{ boxShadow: `0 10px 30px ${hexToRgba(theme_color, 0.1)}` }}>
          <span className="text-2xl font-black tracking-tighter" style={{ color: theme_color }}>
            {business_name || 'My Business'}
          </span>
          <div className="hidden md:flex gap-6 text-sm font-bold text-slate-700">
            {about_text && <a href="#about" className="hover:text-black transition-colors">About</a>}
            {hasServices && <a href="#services" className="hover:text-black transition-colors">Services</a>}
            {hasImages && <a href="#gallery" className="hover:text-black transition-colors">Gallery</a>}
            <a href="#contact" className="hover:text-black transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-52 lg:pb-32 px-4 overflow-hidden">
        {/* Animated Background blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[100px] opacity-40 mix-blend-multiply animate-pulse" style={{ backgroundColor: theme_color }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-30 mix-blend-multiply" style={{ backgroundColor: theme_color }} />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div variants={popIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md mb-8 font-bold text-sm" style={{ color: theme_color }}>
              <Sparkles className="w-4 h-4" /> Welcome to {business_name}
            </motion.div>
            
            <motion.h1 variants={popIn} className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-slate-900 mb-8 leading-[1.1]">
              {tagline || 'Experience something amazing.'}
            </motion.h1>
            
            {about_text && (
              <motion.p variants={popIn} className="text-xl sm:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto font-medium">
                {about_text.substring(0, 120)}...
              </motion.p>
            )}
            
            <motion.div variants={popIn}>
              <a 
                href={hasServices ? "#services" : "#contact"}
                className="inline-flex items-center gap-2 px-10 py-5 text-white font-black text-xl rounded-full shadow-2xl hover:scale-105 transition-all"
                style={{ backgroundColor: theme_color, boxShadow: `0 20px 40px ${hexToRgba(theme_color, 0.4)}` }}
              >
                Explore More <ArrowRight className="w-6 h-6" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      {hasServices && (
        <section id="services" className="py-24 px-4 bg-white relative z-20 rounded-[3rem] shadow-2xl mx-4 sm:mx-8 -mt-10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-black mb-4">Our Services</h2>
              <p className="text-xl text-slate-500 font-medium">What we offer to make your life better.</p>
            </div>
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              {services.map((service, index) => (
                <motion.div 
                  key={index}
                  variants={popIn}
                  className="bg-slate-50 p-8 rounded-3xl hover:bg-white transition-all duration-300 border-2 border-transparent hover:border-current group relative overflow-hidden"
                  style={{ '--tw-border-opacity': 1, borderColor: 'transparent' }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = theme_color}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
                >
                  <div className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-transform" style={{ backgroundColor: theme_color, color: 'white' }}>
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black mb-2">{service.name}</h3>
                  <div className="text-3xl font-black mb-4" style={{ color: theme_color }}>{service.price}</div>
                  <p className="text-slate-600 font-medium leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* About Full Section */}
      {about_text && (
        <section id="about" className="py-32 px-4 relative">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={popIn}
              className="bg-white p-12 md:p-20 rounded-[3rem] shadow-2xl border-4"
              style={{ borderColor: hexToRgba(theme_color, 0.2) }}
            >
              <h2 className="text-4xl md:text-5xl font-black mb-8">About {business_name}</h2>
              <p className="text-xl md:text-2xl font-medium leading-relaxed text-slate-700">
                {about_text}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {hasImages && (
        <section id="gallery" className="py-24 px-4 bg-slate-900 text-white rounded-t-[3rem] mt-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-5xl md:text-6xl font-black mb-4">Gallery</h2>
                <p className="text-xl text-slate-400 font-medium">A visual journey of our work.</p>
              </div>
            </div>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            >
              {images.map((img, index) => (
                <motion.div key={index} variants={popIn} className="relative group overflow-hidden rounded-3xl aspect-[4/5]">
                  <Image 
                    src={img} 
                    alt={`Gallery ${index + 1}`}
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {(contact_phone || contact_email) && (
        <section id="contact" className="py-32 px-4 bg-slate-900 text-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-20" style={{ background: `radial-gradient(circle at 50% 50%, ${theme_color} 0%, transparent 70%)` }} />
          
          <div className="max-w-5xl mx-auto relative z-10 text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={popIn}>
              <h2 className="text-6xl md:text-8xl font-black mb-12">Let's Talk.</h2>
              <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
                {contact_phone && (
                  <a href={`tel:${contact_phone}`} className="group flex flex-col items-center gap-4">
                    <div className="w-24 h-24 rounded-full flex items-center justify-center bg-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                      <Phone className="w-10 h-10" />
                    </div>
                    <span className="text-2xl font-bold">{contact_phone}</span>
                  </a>
                )}
                {contact_email && (
                  <a href={`mailto:${contact_email}`} className="group flex flex-col items-center gap-4">
                    <div className="w-24 h-24 rounded-full flex items-center justify-center bg-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                      <Mail className="w-10 h-10" />
                    </div>
                    <span className="text-2xl font-bold">{contact_email}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <footer className="py-12 bg-black text-center text-slate-500 font-medium">
        <p>&copy; {new Date().getFullYear()} {business_name || 'My Business'}. All rights reserved.</p>
        <p className="text-sm mt-2 opacity-50">Powered by Sitezo</p>
      </footer>
    </div>
  );
}
