"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle, Calendar, Sparkles } from 'lucide-react';

export default function ContactVariantD({ data = {}, themeColor }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: 'bridal', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: 'bridal', message: '' });
    }, 4000);
  };

  const primaryColor = themeColor || '#20B2AA';
  const businessName = data.business_name || "YOUR BUSINESS NAME";
  const address = data.address || data.contactAddress || "123 Luxury Avenue, Design District, City, State - 000000";
  const phone = data.phone || data.contactPhone || "+91 XXXXXXXXXX";
  const email = data.email || data.contactEmail || "contact@yourbusiness.com";

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <span 
            className="text-[11px] sm:text-xs font-bold tracking-[0.3em] uppercase block mb-3"
            style={{ color: primaryColor }}
          >
            ATELIER & BESPOKE INQUIRIES
          </span>
          <h1 
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-stone-900 tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Get In Touch With Our Stylists
          </h1>
          <p className="text-sm text-stone-500 max-w-lg mx-auto">
            Book a private bridal consultation, request custom customizations, or ask our stylists anything.
          </p>
          <div className="w-16 h-[2px] mx-auto mt-4" style={{ backgroundColor: primaryColor }} />
        </div>

        {/* 2-Column Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Contact Info & Boutique Hours */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-sm border border-stone-200/80">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Flagship Boutique & Atelier
              </h3>

              <div className="space-y-6 text-sm text-stone-700">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-sm" style={{ backgroundColor: primaryColor }}>
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">Address</span>
                    <p className="font-medium text-stone-900 mt-0.5">{address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-sm" style={{ backgroundColor: primaryColor }}>
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">Phone & WhatsApp</span>
                    <p className="font-medium text-stone-900 mt-0.5">{phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-sm" style={{ backgroundColor: primaryColor }}>
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">Email</span>
                    <p className="font-medium text-stone-900 mt-0.5">{email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-sm" style={{ backgroundColor: primaryColor }}>
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block">Visiting Hours</span>
                    <p className="font-medium text-stone-900 mt-0.5">Monday – Saturday: 11:00 AM – 8:00 PM<br/>Sunday by Appointment</p>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Concierge Button */}
              <div className="mt-8 pt-6 border-t border-stone-200">
                <a
                  href={`https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=Hi,%20I'd%20like%20to%20speak%20with%20a%20bridal%20stylist`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 px-4 rounded-sm bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 shadow-md transition-all hover:scale-102"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp VIP</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Appointment & Message Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-sm border border-stone-200 shadow-sm">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Book an Atelier Appointment / Send Message
            </h3>
            <p className="text-xs text-stone-500 mb-8">
              Fill in your details below and our lead stylist will contact you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm text-xs text-stone-900 focus:outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. eleanor@example.com"
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm text-xs text-stone-900 focus:outline-none focus:border-stone-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase mb-1">Phone / WhatsApp Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm text-xs text-stone-900 focus:outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase mb-1">Inquiry Type</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm text-xs text-stone-900 focus:outline-none focus:border-stone-900"
                  >
                    <option value="bridal">Bridal Consultation</option>
                    <option value="custom">Custom Jewelry Design</option>
                    <option value="order">Order Status / Tracking</option>
                    <option value="general">General Inquiries</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold tracking-wider text-stone-700 uppercase mb-1">Message / Requirements *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your wedding date, preferred jewellery style, or questions..."
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm text-xs text-stone-900 focus:outline-none focus:border-stone-900 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs tracking-[0.2em] uppercase rounded-sm transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-4 h-4" />
                <span>{submitted ? "MESSAGE SENT SUCCESSFULLY!" : "SUBMIT INQUIRY"}</span>
              </button>
            </form>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-teal-50 border border-teal-200 text-teal-800 text-xs rounded-sm flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4 text-teal-600" />
                <span>Thank you! Your message has been received. Our team will contact you shortly.</span>
              </motion.div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
