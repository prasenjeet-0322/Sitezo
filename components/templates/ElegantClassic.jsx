"use client";

import { motion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import Image from 'next/image';
import { Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({ subsets: ['latin'] });

export default function ElegantClassic({ data }) {
  const {
    business_name,
    tagline,
    about_text,
    services = [],
    images = [],
    contact_phone,
    contact_email,
    theme_color = '#b45309', // Default to a sophisticated bronze/gold if missing
  } = data || {};

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.25, 0.1, 0.25, 1] } }
  };

  const staggerSlow = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
  };

  const hasServices = services && services.length > 0 && services[0].name !== '';
  const hasImages = images && images.length > 0 && images[0] !== '';

  return (
    <div className="min-h-screen bg-[#faf9f6] font-sans text-slate-800 selection:bg-slate-200 selection:text-slate-900 overflow-x-hidden">
      
      {/* Refined Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 py-8 px-4 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <span className={`text-3xl tracking-widest uppercase ${playfair.className}`} style={{ color: theme_color }}>
            {business_name || 'My Business'}
          </span>
          <div className="flex gap-8 text-sm tracking-widest uppercase text-slate-500">
            {about_text && <a href="#about" className="hover:text-slate-900 transition-colors">About</a>}
            {hasServices && <a href="#services" className="hover:text-slate-900 transition-colors">Services</a>}
            {hasImages && <a href="#gallery" className="hover:text-slate-900 transition-colors">Gallery</a>}
            <a href="#contact" className="hover:text-slate-900 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-4 min-h-screen flex flex-col justify-center items-center text-center">
        {/* Subtle decorative line */}
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-slate-200 -z-10 -translate-x-1/2" />
        
        <motion.div initial="hidden" animate="visible" variants={staggerSlow} className="max-w-4xl mx-auto relative z-10 bg-[#faf9f6] px-8 py-16">
          <motion.h1 
            variants={fadeUp} 
            className={`text-6xl md:text-8xl font-medium text-slate-900 mb-8 leading-tight ${playfair.className}`}
          >
            {tagline || 'Elegance & Excellence.'}
          </motion.h1>
          
          <motion.div variants={fadeUp} className="w-24 h-px mx-auto mb-12" style={{ backgroundColor: theme_color }} />
          
          {about_text && (
            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-slate-500 font-light max-w-2xl mx-auto leading-relaxed italic">
              "{about_text.substring(0, 100)}..."
            </motion.p>
          )}
        </motion.div>
      </section>

      {/* About Section */}
      {about_text && (
        <section id="about" className="py-32 px-4 bg-white border-y border-slate-100">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
              <h2 className={`text-4xl md:text-5xl text-slate-900 mb-10 ${playfair.className}`}>The Story</h2>
              <p className="text-lg md:text-xl font-light leading-loose text-slate-600">
                {about_text}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Services Section */}
      {hasServices && (
        <section id="services" className="py-32 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-24">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-slate-400 mb-4 block">Offerings</span>
              <h2 className={`text-4xl md:text-5xl text-slate-900 ${playfair.className}`}>Our Services</h2>
            </div>
            
            <motion.div 
              className="space-y-16"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerSlow}
            >
              {services.map((service, index) => (
                <motion.div 
                  key={index}
                  variants={fadeUp}
                  className="flex flex-col md:flex-row justify-between items-baseline gap-4 md:gap-16 border-b border-slate-200 pb-8"
                >
                  <div className="flex-1">
                    <h3 className={`text-3xl text-slate-900 mb-4 ${playfair.className}`}>{service.name}</h3>
                    <p className="text-slate-500 font-light leading-relaxed">{service.description}</p>
                  </div>
                  <div className={`text-2xl ${playfair.className}`} style={{ color: theme_color }}>
                    {service.price}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {hasImages && (
        <section id="gallery" className="py-32 px-4 bg-slate-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <h2 className={`text-4xl md:text-5xl text-white ${playfair.className}`}>Portfolio</h2>
              <div className="w-12 h-px mx-auto mt-8" style={{ backgroundColor: theme_color }} />
            </div>
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-12"
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerSlow}
            >
              {images.map((img, index) => (
                <motion.div 
                  key={index} 
                  variants={fadeUp} 
                  className={`relative overflow-hidden aspect-[3/4] ${index % 2 === 1 ? 'md:mt-24' : ''}`}
                >
                  <Image 
                    src={img} 
                    alt={`Gallery ${index + 1}`}
                    fill 
                    className="object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {(contact_phone || contact_email) && (
        <section id="contact" className="py-32 px-4 bg-white border-t border-slate-100">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <h2 className={`text-5xl md:text-7xl mb-16 ${playfair.className}`}>Inquiries</h2>
              
              <div className="flex flex-col sm:flex-row justify-center gap-12 sm:gap-24">
                {contact_phone && (
                  <div className="flex flex-col items-center gap-6">
                    <Phone className="w-6 h-6 text-slate-400" />
                    <a href={`tel:${contact_phone}`} className="text-xl md:text-2xl text-slate-800 hover:opacity-70 transition-opacity font-light tracking-wide">
                      {contact_phone}
                    </a>
                  </div>
                )}
                {contact_email && (
                  <div className="flex flex-col items-center gap-6">
                    <Mail className="w-6 h-6 text-slate-400" />
                    <a href={`mailto:${contact_email}`} className="text-xl md:text-2xl text-slate-800 hover:opacity-70 transition-opacity font-light tracking-wide">
                      {contact_email}
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <footer className="py-16 text-center text-slate-400 border-t border-slate-100 font-light tracking-widest uppercase text-xs">
        <p>&copy; {new Date().getFullYear()} {business_name || 'My Business'}. All rights reserved.</p>
        <p className="mt-4 opacity-50">Powered by Sitezo</p>
      </footer>
    </div>
  );
}
