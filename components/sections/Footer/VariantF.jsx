"use client";
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

export default function FooterVariantF({ businessName, tagline, phone, email, address, themeColor }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 font-sans pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center text-center md:text-left">
          
          {/* Left Links */}
          <div className="flex flex-col gap-4 text-sm font-bold text-slate-500 uppercase tracking-widest mx-auto md:mx-0">
            <a href="#" className="hover:text-slate-900 transition-colors">About Us</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Our Services</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Portfolio</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Contact</a>
          </div>

          {/* Center Brand & Newsletter */}
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase mb-6">
              {businessName}
            </h2>
            
            <div className="flex items-center gap-6 mb-8 text-slate-900">
              <a href="#" className="hover:opacity-70 transition-opacity"><Facebook className="w-5 h-5 fill-current" /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Twitter className="w-5 h-5 fill-current" /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Linkedin className="w-5 h-5 fill-current" /></a>
            </div>

            <div className="flex w-full max-w-sm">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-l-md focus:outline-none focus:border-slate-500 text-sm"
              />
              <button className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-r-md hover:bg-black transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          {/* Right Links */}
          <div className="flex flex-col gap-4 text-sm font-bold text-slate-500 uppercase tracking-widest mx-auto md:ml-auto md:mr-0 text-center md:text-right">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Careers</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Support</a>
          </div>

        </div>
      </div>

      {/* Bottom Black Bar */}
      <div className="bg-slate-900 py-6 text-center">
        <p className="text-sm font-medium text-slate-400">
          {businessName} © {currentYear} — All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
