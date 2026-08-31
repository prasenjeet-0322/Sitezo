"use client";
import React from 'react';
import { ArrowRight } from 'lucide-react';

// Custom SVG components for Social Brands
const Instagram = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Facebook = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const Twitter = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const Youtube = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

export default function FooterVariantI({ data, themeColor, businessName, tagline, phone, email, address, currentSlug }) {
  const primaryColor = themeColor || '#B58455';
  
  const currentYear = new Date().getFullYear();
  const brandName = data?.business_name || businessName || 'L U M I N A';

  return (
    <footer className="bg-white text-slate-800 pt-20 pb-10 border-t border-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <div className="mb-6 flex flex-col items-start">
              <h2 className="font-serif text-2xl font-black tracking-widest text-slate-900 mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                {brandName}
              </h2>
              <span className="text-[8px] tracking-[0.3em] font-light text-slate-500 uppercase">
                {data?.tagline || tagline || 'J E W E L R Y'}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-6 max-w-xs">
              Fine jewelry crafted with passion and precision. Made to shine, made to last.
            </p>
            <div className="flex gap-4 items-center">
              <a href="#" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-white transition-colors" style={{ hover: { backgroundColor: primaryColor, borderColor: primaryColor } }}>
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-white transition-colors" style={{ hover: { backgroundColor: primaryColor, borderColor: primaryColor } }}>
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-white transition-colors" style={{ hover: { backgroundColor: primaryColor, borderColor: primaryColor } }}>
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-white transition-colors" style={{ hover: { backgroundColor: primaryColor, borderColor: primaryColor } }}>
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase mb-6">Shop</h4>
            <ul className="flex flex-col gap-3">
              {['All Jewelry', 'Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Watches', 'Gift Cards'].map(item => (
                <li key={item}>
                  <a href="#" className="text-xs text-slate-500 hover:text-slate-900 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Collections */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase mb-6">Collections</h4>
            <ul className="flex flex-col gap-3">
              {['New Arrivals', 'Best Sellers', 'Diamond Collection', 'Gold Collection', 'Luxury Collection', 'Bridal Collection'].map(item => (
                <li key={item}>
                  <a href="#" className="text-xs text-slate-500 hover:text-slate-900 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer Care */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase mb-6">Customer Care</h4>
            <ul className="flex flex-col gap-3">
              {['About Us', 'FAQs', 'Shipping & Delivery', 'Returns & Exchanges', 'Size Guide', 'Contact Us'].map(item => (
                <li key={item}>
                  <a href="#" className="text-xs text-slate-500 hover:text-slate-900 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase mb-6">Newsletter</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-4 max-w-[200px]">
              Join our newsletter for exclusive offers and updates.
            </p>
            <div className="flex w-full mt-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-transparent border border-slate-200 border-r-0 rounded-l-sm px-4 py-2.5 text-xs focus:outline-none focus:border-slate-300"
              />
              <button 
                className="px-4 py-2.5 rounded-r-sm text-white flex items-center justify-center transition-opacity hover:opacity-90"
                style={{ backgroundColor: data.customColors?.primaryButton || '#14281D' }}
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-400">
          <p>&copy; {currentYear} {brandName}. All Rights Reserved.</p>
          <div className="flex gap-4 items-center">
            <a href="#" className="hover:text-slate-700 transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-slate-700 transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
