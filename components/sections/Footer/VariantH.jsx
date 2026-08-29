"use client";
import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone } from 'lucide-react';

export default function FooterVariantH({ businessName, tagline, phone, email, address, themeColor }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111827] text-white font-sans rounded-t-[3rem] mt-12 px-6 py-16 md:px-12 md:py-20 max-w-[1400px] mx-auto border-t-4" style={{ borderColor: themeColor || '#3B82F6' }}>
      
      {/* Top CTA Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 md:mb-0">
          Still hesitating? <span className="text-white/60">Unnecessarily.</span>
        </h2>
        <button 
          className="px-8 py-3 rounded-full border border-white/30 text-white font-bold hover:bg-white hover:text-[#111827] transition-all"
        >
          Get in touch
        </button>
      </div>

      <div className="w-full h-px bg-white/10 mb-16"></div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        
        {/* Left: Brand & Partner Logos */}
        <div className="md:col-span-5 flex flex-col">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-black text-xl" style={{ backgroundColor: themeColor || '#EF4444' }}>
              {businessName.charAt(0)}
            </div>
            <span className="text-2xl font-bold tracking-widest uppercase">{businessName}</span>
          </div>
          
          <div className="flex items-center gap-6 text-white/50 mb-10 text-sm font-medium">
            <span>I issue invoices</span>
            <span className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-white/20"></span> happybank.org</span>
            <span>everyday</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-6 mt-auto text-white/70">
            <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5 fill-current" /></a>
            <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5 fill-current" /></a>
            <a href="#" className="hover:text-white transition-colors"><Youtube className="w-6 h-6 fill-current" /></a>
          </div>
        </div>

        {/* Center: Contact Info */}
        <div className="md:col-span-4 flex flex-col gap-6 pt-2">
          <h4 className="text-lg font-bold mb-4">Contact</h4>
          
          <div className="flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:text-white group-hover:border-white/30 transition-all">
              <Phone className="w-4 h-4" />
            </div>
            <span className="text-sm text-white/80 font-medium">{phone}</span>
          </div>
          
          <div className="flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:text-white group-hover:border-white/30 transition-all">
              <Mail className="w-4 h-4" />
            </div>
            <span className="text-sm text-white/80 font-medium">{email}</span>
          </div>
        </div>

        {/* Right: Quick Links */}
        <div className="md:col-span-3 flex flex-col pt-2">
          <ul className="flex flex-col gap-5 text-sm font-medium text-white/70">
            <li><a href="#" className="hover:text-white transition-colors">Portfolio</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#" className="hover:text-white transition-colors">About Me</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
          </ul>
        </div>

      </div>

      <div className="w-full h-px bg-white/10 mb-8"></div>
      
      <div className="text-center md:text-left text-xs font-medium text-white/40">
        © {currentYear} {businessName}. All rights reserved.
      </div>

    </footer>
  );
}
