"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Mail, Send, CheckCircle, Phone, MapPin } from 'lucide-react';

export default function FooterVariantJ({ 
  data = {}, 
  themeColor,
  businessName = "YOUR BUSINESS NAME", 
  tagline = "FINE JEWELLERY & HANDCRAFTED LUXURY", 
  phone = "+91 XXXXXXXXXX", 
  email = "contact@yourbusiness.com", 
  address = "123 Luxury Avenue, Design District, City, State - 000000" 
}) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 4000);
  };

  const primaryColor = themeColor || '#1A9E9E'; // Rich Teal
  const deepTeal = '#0E5C5C';

  return (
    <footer className="w-full text-white relative" style={{ backgroundColor: deepTeal }}>
      
      {/* 1. VIP Newsletter Banner */}
      <div className="border-b border-white/10 py-14 sm:py-18 bg-black/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase text-teal-300 block mb-2">
            JOIN THE ROYAL CIRCLE
          </span>

          <h3 
            className="text-2xl sm:text-3xl lg:text-4xl font-serif text-white tracking-tight mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Receive 10% Off Your First Bridal Order
          </h3>

          <p className="text-xs sm:text-sm text-stone-300 font-light max-w-md mx-auto mb-8">
            Be the first to access private trunk shows, new couture drops, and bespoke bridal styling consultations.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center justify-center gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address..."
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
              className="w-full px-5 py-3.5 bg-white/10 border border-white/20 text-white placeholder:text-stone-300 text-xs rounded-sm focus:outline-none focus:border-teal-300 transition-colors"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 bg-teal-400 hover:bg-teal-300 text-stone-950 text-xs font-bold tracking-widest uppercase transition-all rounded-sm whitespace-nowrap shadow-lg flex items-center justify-center gap-2"
            >
              <span>{subscribed ? "JOINED!" : "JOIN"}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {subscribed && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-teal-300 text-xs mt-3 flex items-center justify-center gap-1.5 font-medium"
            >
              <CheckCircle className="w-4 h-4" />
              Welcome to the Royal Circle! Check your inbox for your code.
            </motion.p>
          )}
        </div>
      </div>

      {/* 2. Main Footer Navigation Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 flex flex-col pr-0 lg:pr-8">
            <h2 
              className="text-2xl sm:text-3xl font-serif font-bold tracking-[0.25em] text-white uppercase mb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {businessName}
            </h2>
            <span className="text-[9px] tracking-[0.35em] text-teal-200 uppercase font-light mb-6">
              {tagline}
            </span>
            
            <p className="text-stone-300 text-xs leading-relaxed font-light mb-6 max-w-sm">
              Handcrafting royal heirlooms in certified 92.5 Sterling Silver, uncut Polki, and 22kt micro gold polish for unforgettable weddings across the globe.
            </p>

            <div className="flex items-center gap-4 text-stone-300">
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-teal-400 hover:text-stone-900 transition-colors flex items-center justify-center" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-teal-400 hover:text-stone-900 transition-colors flex items-center justify-center" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-teal-400 hover:text-stone-900 transition-colors flex items-center justify-center" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><polygon points="10 15 15 12 10 9 10 15"/></svg>
              </a>
            </div>
          </div>

          {/* Column 1: Shop */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.25em] uppercase text-teal-200 mb-5">
              SHOP BRIDAL
            </h4>
            <ul className="space-y-3 text-xs text-stone-300 font-light">
              <li><a href="?pageId=shop" className="hover:text-white transition-colors">Chokers & Necklaces</a></li>
              <li><a href="?pageId=shop" className="hover:text-white transition-colors">Earrings & Chandbalis</a></li>
              <li><a href="?pageId=shop" className="hover:text-white transition-colors">Kadas & Bangles</a></li>
              <li><a href="?pageId=shop" className="hover:text-white transition-colors">Mathapatti & Passa</a></li>
              <li><a href="?pageId=shop" className="hover:text-white transition-colors">Haathphools & Rings</a></li>
              <li><a href="?pageId=shop" className="hover:text-white transition-colors">Bespoke Gift Boxes</a></li>
            </ul>
          </div>

          {/* Column 2: The Atelier */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.25em] uppercase text-teal-200 mb-5">
              THE ATELIER
            </h4>
            <ul className="space-y-3 text-xs text-stone-300 font-light">
              <li><a href="#story" className="hover:text-white transition-colors">Our Royal Heritage</a></li>
              <li><a href="#story" className="hover:text-white transition-colors">Master Karigars</a></li>
              <li><a href="#celebrity" className="hover:text-white transition-colors">Celebrity Closet</a></li>
              <li><a href="#press" className="hover:text-white transition-colors">As Seen In Vogue</a></li>
              <li><a href="#press" className="hover:text-white transition-colors">Hallmark & Certification</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Book Atelier Visit</a></li>
            </ul>
          </div>

          {/* Column 3: Atelier & Concierge */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.25em] uppercase text-teal-200 mb-5">
              VIP CONCIERGE
            </h4>
            <div className="space-y-3 text-xs text-stone-300 font-light">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-300 flex-shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-teal-300 flex-shrink-0" />
                <span>{phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-teal-300 flex-shrink-0" />
                <span>{email}</span>
              </div>
              <div className="pt-2">
                <span className="text-[10px] text-teal-300 block font-medium">OPENING HOURS:</span>
                <span className="text-[11px]">Mon – Sat: 11:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 3. Bottom Bar */}
      <div className="border-t border-white/10 py-6 bg-black/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-400">
          <div className="flex items-center gap-2">
            <span>🇮🇳 INDIA (INR ₹)</span>
            <span>•</span>
            <span>ENGLISH</span>
          </div>
          <div>
            © {new Date().getFullYear()} {businessName}. All rights reserved. Handcrafted in India.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Shipping Policy</a>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Bubble */}
      <a
        href={`https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=Hi,%20I'd%20like%20to%20inquire%20about%20your%20jewellery%20collection`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all cursor-pointer"
        aria-label="Chat on WhatsApp"
        title="Chat with Royal Concierge"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </footer>
  );
}
