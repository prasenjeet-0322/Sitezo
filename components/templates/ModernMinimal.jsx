"use client";

import { motion } from 'framer-motion';
import { Phone, Mail, ChevronDown } from 'lucide-react';
import Image from 'next/image';

export default function ModernMinimal({ data }) {
  const {
    business_name,
    tagline,
    about_text,
    services = [],
    images = [],
    contact_phone,
    contact_email,
    theme_color = '#3b82f6',
  } = data || {};

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const hasServices = services && services.length > 0 && services[0].name !== '';
  const hasImages = images && images.length > 0 && images[0] !== '';

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <span className="text-xl font-black tracking-tight" style={{ color: theme_color }}>
            {business_name || 'My Business'}
          </span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            {about_text && <a href="#about" className="hover:text-slate-900 transition-colors">About</a>}
            {hasServices && <a href="#services" className="hover:text-slate-900 transition-colors">Services</a>}
            {hasImages && <a href="#gallery" className="hover:text-slate-900 transition-colors">Gallery</a>}
            <a href="#contact" className="hover:text-slate-900 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4" style={{ backgroundColor: theme_color }}>
        <div className="absolute inset-0 bg-black/20" /> 
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 max-w-4xl"
        >
          <motion.h1 
            variants={fadeIn}
            className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6"
          >
            {business_name || 'My Business'}
          </motion.h1>
          <motion.p 
            variants={fadeIn}
            className="text-xl md:text-2xl text-white/90 font-light mb-10 max-w-2xl mx-auto"
          >
            {tagline || 'Welcome to our website'}
          </motion.p>
          {(hasServices || about_text) && (
            <motion.div variants={fadeIn}>
              <a 
                href={hasServices ? "#services" : "#about"}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
                style={{ color: theme_color }}
              >
                Learn More
              </a>
            </motion.div>
          )}
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 z-10 animate-bounce text-white/70"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* About Section */}
      {about_text && (
        <section id="about" className="py-24 px-4 bg-slate-50">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
            >
              <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: theme_color }}>About Us</h2>
              <p className="text-2xl md:text-4xl font-light leading-relaxed text-slate-800">
                {about_text}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Services Section */}
      {hasServices && (
        <section id="services" className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Our Services</h2>
              <div className="w-24 h-1 mx-auto rounded" style={{ backgroundColor: theme_color }} />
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
                  variants={fadeIn}
                  className="bg-slate-50 p-8 rounded-3xl hover:shadow-xl transition-shadow border border-slate-100"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{service.name}</h3>
                    <span className="font-bold text-lg" style={{ color: theme_color }}>{service.price}</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Gallery Section with next/image */}
      {hasImages && (
        <section id="gallery" className="py-24 px-4 bg-slate-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Gallery</h2>
              <div className="w-24 h-1 mx-auto rounded" style={{ backgroundColor: theme_color }} />
            </div>
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {images.map((img, index) => (
                <motion.div key={index} variants={fadeIn} className="relative group overflow-hidden rounded-2xl aspect-square">
                  <Image 
                    src={img} 
                    alt={`${business_name} gallery ${index + 1}`}
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {(contact_phone || contact_email) && (
        <section id="contact" className="py-24 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="bg-slate-50 p-12 rounded-[3rem] border border-slate-100"
            >
              <h2 className="text-4xl md:text-5xl font-extrabold mb-8">Get in Touch</h2>
              <div className="flex flex-col sm:flex-row justify-center gap-8 sm:gap-16 mb-12">
                {contact_phone && (
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${theme_color}15`, color: theme_color }}>
                      <Phone className="w-8 h-8" />
                    </div>
                    <span className="text-lg font-medium">{contact_phone}</span>
                  </div>
                )}
                {contact_email && (
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${theme_color}15`, color: theme_color }}>
                      <Mail className="w-8 h-8" />
                    </div>
                    <span className="text-lg font-medium">{contact_email}</span>
                  </div>
                )}
              </div>
              
              {contact_email && (
                <a 
                  href={`mailto:${contact_email}`}
                  className="inline-flex items-center justify-center px-10 py-5 text-white font-bold rounded-full hover:shadow-lg hover:scale-105 transition-all text-lg"
                  style={{ backgroundColor: theme_color }}
                >
                  Contact Us Today
                </a>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-8 text-center text-slate-500 border-t border-slate-100">
        <p>&copy; {new Date().getFullYear()} {business_name || 'My Business'}. All rights reserved.</p>
        <p className="text-sm mt-2">Powered by TenantPlatform</p>
      </footer>
    </div>
  );
}
