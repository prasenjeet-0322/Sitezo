"use client";
import React from 'react';
import Link from 'next/link';

export default function FooterVariantM({ businessName, tagline, themeColor, data, currentSlug }) {
  const primaryColor = themeColor || '#A86F5B';
  const name = businessName || 'Moments';
  const subTagline = tagline || 'PHOTOGRAPHY';

  const defaultLinks = [
    { id: 'home', title: 'Home' },
    { id: 'about', title: 'About' },
    { id: 'services', title: 'Services' },
    { id: 'portfolio', title: 'Portfolio' },
    { id: 'testimonials', title: 'Testimonials' },
    { id: 'contact', title: 'Contact' }
  ];

  const links = data?.pages && data.pages.length > 0 ? data.pages : defaultLinks;

  return (
    <footer className="w-full bg-[#FAF7F2] text-[#2D2320] border-t border-[#F0E6DC] pt-12 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 3-Part Row: Brand + Nav Links + Social Icons */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#EFE5DB]">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-serif font-normal text-[#2D2320] tracking-tight">
              {name}
            </span>
            <span className="text-[#A86F5B] text-lg font-serif">
              ♡
            </span>
            <span className="text-[9px] uppercase font-bold tracking-[0.25em] text-[#A86F5B] pl-1 border-l border-[#E5D7C9]">
              {subTagline}
            </span>
          </div>

          {/* Centered Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-[#5A4842]">
            {links.map((link) => (
              <React.Fragment key={link.id}>
                {currentSlug ? (
                  <Link
                    href={`/site/${currentSlug}/${link.id === 'home' ? '' : link.id}`}
                    className="hover:text-[#A86F5B] transition-colors"
                  >
                    {link.title}
                  </Link>
                ) : (
                  <a
                    href={`#${link.id}`}
                    className="hover:text-[#A86F5B] transition-colors"
                  >
                    {link.title}
                  </a>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {/* Instagram */}
            <a
              href="#"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-white hover:bg-[#A86F5B] text-[#7A645D] hover:text-white flex items-center justify-center transition-all duration-200 border border-[#EFE5DB] shadow-2xs"
            >
              <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="#"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full bg-white hover:bg-[#A86F5B] text-[#7A645D] hover:text-white flex items-center justify-center transition-all duration-200 border border-[#EFE5DB] shadow-2xs"
            >
              <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="#"
              aria-label="YouTube"
              className="w-8 h-8 rounded-full bg-white hover:bg-[#A86F5B] text-[#7A645D] hover:text-white flex items-center justify-center transition-all duration-200 border border-[#EFE5DB] shadow-2xs"
            >
              <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            {/* Pinterest */}
            <a
              href="#"
              aria-label="Pinterest"
              className="w-8 h-8 rounded-full bg-white hover:bg-[#A86F5B] text-[#7A645D] hover:text-white flex items-center justify-center transition-all duration-200 border border-[#EFE5DB] shadow-2xs font-extrabold text-[11px]"
            >
              P
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} {name} Photography. All rights reserved.</p>
          <p className="flex items-center gap-1 text-[#7A645D]">
            <span>Made with</span>
            <span className="text-[#A86F5B] text-xs">♥</span>
            <span>for your special moments.</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
