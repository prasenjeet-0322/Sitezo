import React from 'react';
import Link from 'next/link';
import { Camera, Heart, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function FooterVariantL({ businessName, tagline, phone, email, address, themeColor, data, currentSlug }) {
  const primaryColor = themeColor || '#E06A7C';
  const name = businessName || 'Little Moments';
  const subTagline = tagline || 'Tiny moments. Timeless memories.';
  const contactPhone = phone || '+91 98765 43210';
  const contactEmail = email || 'hello@littlemoments.in';
  const contactAddress = address || 'New Delhi, India';

  const defaultServices = [
    'Newborn Shoot',
    'Baby Shoot',
    'Birthday Shoot',
    'Theme Shoots',
    'Maternity Shoot',
    'Family Shoot'
  ];

  const quickLinks = data?.pages && data.pages.length > 0 
    ? data.pages 
    : [
        { id: 'home', title: 'Home' },
        { id: 'about', title: 'About' },
        { id: 'packages', title: 'Packages' },
        { id: 'gallery', title: 'Gallery' },
        { id: 'testimonials', title: 'Testimonials' },
        { id: 'contact', title: 'Contact' }
      ];

  return (
    <footer className="w-full bg-[#FFFDF9] text-slate-700 border-t border-pink-100/80 pt-16 pb-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          
          {/* Brand Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-pink-100 flex items-center justify-center text-[#E06A7C] shadow-xs">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight leading-none">
                  {name}
                </h3>
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#E06A7C]">
                  Baby Photography
                </span>
              </div>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
              {subTagline}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-pink-50 hover:bg-[#E06A7C] text-[#E06A7C] hover:text-white flex items-center justify-center transition-all duration-200 shadow-2xs"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-pink-50 hover:bg-[#E06A7C] text-[#E06A7C] hover:text-white flex items-center justify-center transition-all duration-200 shadow-2xs"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-pink-50 hover:bg-[#E06A7C] text-[#E06A7C] hover:text-white flex items-center justify-center transition-all duration-200 shadow-2xs"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Pinterest"
                className="w-9 h-9 rounded-full bg-pink-50 hover:bg-[#E06A7C] text-[#E06A7C] hover:text-white flex items-center justify-center transition-all duration-200 shadow-2xs font-extrabold text-xs"
              >
                P
              </a>
            </div>
          </div>

          {/* Quick Links (2.5 Cols) */}
          <div className="lg:col-span-2 sm:col-span-1">
            <h4 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((page) => (
                <li key={page.id}>
                  {currentSlug ? (
                    <Link
                      href={`/site/${currentSlug}/${page.id === 'home' ? '' : page.id}`}
                      className="text-slate-500 hover:text-[#E06A7C] transition-colors text-sm font-medium"
                    >
                      {page.title}
                    </Link>
                  ) : (
                    <a
                      href={`#${page.id}`}
                      className="text-slate-500 hover:text-[#E06A7C] transition-colors text-sm font-medium"
                    >
                      {page.title}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services (3 Cols) */}
          <div className="lg:col-span-3 sm:col-span-1">
            <h4 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {defaultServices.map((service, index) => (
                <li key={index}>
                  <a
                    href="#packages"
                    className="text-slate-500 hover:text-[#E06A7C] transition-colors text-sm font-medium"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info (3.5 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-[#E06A7C] shrink-0 mt-0.5" />
                <span>{contactAddress}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-[#E06A7C] shrink-0" />
                <a href={`tel:${contactPhone}`} className="hover:text-[#E06A7C] transition-colors">
                  {contactPhone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-[#E06A7C] shrink-0" />
                <a href={`mailto:${contactEmail}`} className="hover:text-[#E06A7C] transition-colors">
                  {contactEmail}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-600">
                <Clock className="w-4 h-4 text-[#E06A7C] shrink-0" />
                <span>Mon - Sun: 9:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-pink-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
          <div className="flex items-center gap-1 text-slate-600">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 fill-[#E06A7C] text-[#E06A7C] inline mx-0.5" />
            <span>for little hearts.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
