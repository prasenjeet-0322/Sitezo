"use client";
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function FooterVariantG({ businessName, tagline, phone, email, address, themeColor }) {
  const currentYear = new Date().getFullYear();
  // Ensure the themeColor isn't too light for white text. If no themeColor, default to a deep green.
  const bgColor = themeColor || '#166534'; // default tailwind green-800

  return (
    <footer className="relative font-sans overflow-hidden" style={{ backgroundColor: bgColor }}>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-16 text-white">
          
          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4 text-sm font-medium text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">About us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Products</h4>
            <ul className="space-y-4 text-sm font-medium text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Personal Savings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Group Savings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Savings Goals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Progress Tracking</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Resources</h4>
            <ul className="space-y-4 text-sm font-medium text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Newsletter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Media</a></li>
              <li><a href="#" className="hover:text-white transition-colors">White paper</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Legal</h4>
            <ul className="space-y-4 text-sm font-medium text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of use</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-sm font-medium text-white/70">
              <li>{email}</li>
              <li>{phone}</li>
            </ul>
          </div>

        </div>

        <div className="w-full h-px bg-white/20 mb-10"></div>

        {/* Bottom Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-white/80">
          <div className="text-sm max-w-sm leading-relaxed">
            <p className="mb-2 font-medium">{address}</p>
            <p>© {currentYear} {businessName}. All rights reserved.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <a href="#" className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"><Linkedin className="w-5 h-5 fill-current" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"><Twitter className="w-5 h-5 fill-current" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"><Facebook className="w-5 h-5 fill-current" /></a>
          </div>
        </div>
      </div>

      {/* Massive Watermark Text bleeding off the bottom */}
      <div className="absolute -bottom-12 md:-bottom-24 left-0 w-full overflow-hidden flex justify-center pointer-events-none z-0">
        <h1 className="text-[120px] md:text-[250px] font-black text-white/10 tracking-tighter leading-none whitespace-nowrap select-none">
          {businessName}
        </h1>
      </div>

    </footer>
  );
}
