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

export default function FooterVariantI({ data = {}, themeColor, businessName, tagline, phone, email, address, currentSlug }) {
  const primaryColor = themeColor || '#B58455';
  
  const currentYear = new Date().getFullYear();
  const brandName = data.business_name || businessName || 'L U M I N A';
  const brandTagline = data.tagline || tagline || 'J E W E L R Y';
  const brandDesc = data.description || data.footer_description || data.about_text || 'Fine products crafted with passion and precision. Made to shine, made to last.';

  const instagramLink = data.instagram || data.social_links?.instagram || '';
  const facebookLink = data.facebook || data.social_links?.facebook || '';
  const twitterLink = data.twitter || data.social_links?.twitter || '';
  const youtubeLink = data.youtube || data.social_links?.youtube || '';

  // Auto-detect dynamic category list from the site's live products section or pages
  let autoCategories = [];
  if (data?.pages && Array.isArray(data.pages)) {
    data.pages.forEach(p => {
      p.sections?.forEach(s => {
        if ((s.type === 'Products' || s.type === 'products') && s.data) {
          if (Array.isArray(s.data.categories) && s.data.categories.length > 0) {
            const list = s.data.categories.filter(c => c.id !== 'all' && c.name).map(c => c.name);
            if (list.length > 0) autoCategories = list;
          } else if (Array.isArray(s.data.products) && s.data.products.length > 0) {
            const set = new Set(s.data.products.map(pr => pr.category).filter(Boolean));
            if (set.size > 0) autoCategories = Array.from(set);
          }
        }
      });
    });
  }
  if (autoCategories.length === 0 && Array.isArray(data?.nav_categories) && data.nav_categories.length > 0) {
    autoCategories = data.nav_categories;
  }

  const defaultCol1Links = autoCategories.length > 0 
    ? autoCategories 
    : ['All Products', 'Featured Collection', 'New Arrivals', 'Bestsellers', 'Gift Sets'];

  const defaultCol2Links = ['New Arrivals', 'Best Sellers', 'Trending Items', 'Special Editions', 'Gift Bundles'];
  const defaultCol3Links = ['About Us', 'FAQs', 'Shipping & Delivery', 'Returns & Exchanges', 'Size Guide', 'Contact Us'];

  const col1Title = data.col1_title || 'Shop';
  const col1Links = (Array.isArray(data.col1_links) && data.col1_links.length > 0) ? data.col1_links : (typeof data.col1_links === 'string' && data.col1_links.trim() !== '' ? data.col1_links.split(',').map(s => s.trim()).filter(Boolean) : defaultCol1Links);

  const col2Title = data.col2_title || 'Collections';
  const col2Links = (Array.isArray(data.col2_links) && data.col2_links.length > 0) ? data.col2_links : (typeof data.col2_links === 'string' && data.col2_links.trim() !== '' ? data.col2_links.split(',').map(s => s.trim()).filter(Boolean) : defaultCol2Links);

  const col3Title = data.col3_title || 'Customer Care';
  const col3Links = (Array.isArray(data.col3_links) && data.col3_links.length > 0) ? data.col3_links : (typeof data.col3_links === 'string' && data.col3_links.trim() !== '' ? data.col3_links.split(',').map(s => s.trim()).filter(Boolean) : defaultCol3Links);

  const newsletterHeading = data.newsletter_heading || 'Newsletter';
  const newsletterDesc = data.newsletter_desc || 'Join our newsletter for exclusive offers and updates.';
  const copyrightText = data.copyright || `© ${currentYear} ${brandName}. All Rights Reserved.`;
  const privacyUrl = data.privacy_url || data.privacy_policy_url || '#';
  const termsUrl = data.terms_url || data.terms_conditions_url || '#';

  const hasAnySocial = (instagramLink && instagramLink.trim() !== '') || 
                       (facebookLink && facebookLink.trim() !== '') || 
                       (twitterLink && twitterLink.trim() !== '') || 
                       (youtubeLink && youtubeLink.trim() !== '');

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
                {brandTagline}
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-6 max-w-xs">
              {brandDesc}
            </p>
            {hasAnySocial && (
              <div className="flex gap-4 items-center">
                {instagramLink && instagramLink.trim() !== '' && (
                  <a href={instagramLink} target={instagramLink.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-white hover:bg-[#B58455] transition-colors" title="Instagram">
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {facebookLink && facebookLink.trim() !== '' && (
                  <a href={facebookLink} target={facebookLink.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-white hover:bg-[#B58455] transition-colors" title="Facebook">
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
                {twitterLink && twitterLink.trim() !== '' && (
                  <a href={twitterLink} target={twitterLink.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-white hover:bg-[#B58455] transition-colors" title="Twitter / X">
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
                {youtubeLink && youtubeLink.trim() !== '' && (
                  <a href={youtubeLink} target={youtubeLink.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-white hover:bg-[#B58455] transition-colors" title="YouTube">
                    <Youtube className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Shop */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase mb-6">{col1Title}</h4>
            <ul className="flex flex-col gap-3">
              {col1Links.map((item, idx) => (
                <li key={idx}>
                  <a href="?pageId=shop" className="text-xs text-slate-500 hover:text-slate-900 transition-colors">{typeof item === 'string' ? item : item.name || item.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Collections */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase mb-6">{col2Title}</h4>
            <ul className="flex flex-col gap-3">
              {col2Links.map((item, idx) => (
                <li key={idx}>
                  <a href="?pageId=collections" className="text-xs text-slate-500 hover:text-slate-900 transition-colors">{typeof item === 'string' ? item : item.name || item.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer Care */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase mb-6">{col3Title}</h4>
            <ul className="flex flex-col gap-3">
              {col3Links.map((item, idx) => {
                const label = typeof item === 'string' ? item : item.name || item.title || '';
                const lower = label.toLowerCase();
                const href = lower.includes('about') ? '?pageId=about' : lower.includes('cart') ? '?pageId=cart' : lower.includes('wish') ? '?pageId=wishlist' : '?pageId=contact';
                return (
                  <li key={idx}>
                    <a href={href} className="text-xs text-slate-500 hover:text-slate-900 transition-colors">{label}</a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div className="lg:col-span-3 flex flex-col">
            <h4 className="text-[10px] font-bold tracking-widest text-slate-900 uppercase mb-6">{newsletterHeading}</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-4 max-w-[200px]">
              {newsletterDesc}
            </p>
            <div className="flex w-full mt-2">
              <input 
                type="email" 
                placeholder={data.newsletter_placeholder || "Enter your email"} 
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
          <p>{copyrightText}</p>
          <div className="flex gap-4 items-center">
            <a href={privacyUrl} className="hover:text-slate-700 transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href={termsUrl} className="hover:text-slate-700 transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
