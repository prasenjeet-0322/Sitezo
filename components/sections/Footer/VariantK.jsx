"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, CheckCircle, Mail, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export default function FooterVariantK({
  data = {},
  themeColor,
  businessName = "YOUR BUSINESS NAME",
  tagline = "HANDCRAFTED CRYSTALS & FINE GEMSTONES",
  phone = "+91 XXXXXXXXXX",
  email = "orders@yourbusiness.com",
  address = "123 Gemstone Street, City, State - 000000"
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

  const primaryColor = themeColor || '#8B5CF6';

  // Auto-detect dynamic category list from the site's live products section or pages
  let autoCategories = [];
  if (data?.pages && Array.isArray(data.pages)) {
    data.pages.forEach(p => {
      p.sections?.forEach(s => {
        const typeStr = (s.type || '').toLowerCase();
        if ((typeStr === 'products' || typeStr === 'shop' || typeStr === 'featured_products' || typeStr === 'gallery') && s.data) {
          if (Array.isArray(s.data.categories) && s.data.categories.length > 0) {
            const list = s.data.categories.filter(c => c && c.id !== 'all' && (c.name || typeof c === 'string')).map(c => typeof c === 'string' ? c : c.name).filter(Boolean);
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

  const defaultLinks = autoCategories.length > 0 
    ? autoCategories 
    : ['All Products', 'Featured Collection', 'New Arrivals', 'Bestsellers', 'Gift Sets'];

  const quickLinks = (Array.isArray(data.col1_links) && data.col1_links.length > 0) ? data.col1_links : (typeof data.col1_links === 'string' && data.col1_links.trim() !== '' ? data.col1_links.split(',').map(s => s.trim()).filter(Boolean) : defaultLinks);
  const columnTitle = data.col1_title || 'QUICK LINKS';

  return (
    <footer className="w-full bg-[#FAF9F6] border-t border-stone-200/80 text-stone-700">
      {/* 3 Quick Features */}
      <div className="border-b border-stone-200/60 py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center">
            <Truck className="w-5 h-5 text-purple-600 mb-1" />
            <span className="text-xs font-bold uppercase tracking-wider text-stone-900">Direct Express Shipping</span>
            <span className="text-[10px] text-stone-500">Fast delivery across all pin codes</span>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-5 h-5 text-purple-600 mb-1" />
            <span className="text-xs font-bold uppercase tracking-wider text-stone-900">100% Authentic Quality</span>
            <span className="text-[10px] text-stone-500">Certified premium materials</span>
          </div>
          <div className="flex flex-col items-center">
            <RefreshCw className="w-5 h-5 text-purple-600 mb-1" />
            <span className="text-xs font-bold uppercase tracking-wider text-stone-900">Instant WhatsApp Support</span>
            <span className="text-[10px] text-stone-500">Quick help & order tracking</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-2 pr-0 md:pr-8">
            <h2 className="text-lg font-serif font-bold tracking-[0.2em] text-stone-900 uppercase mb-2">
              {businessName}
            </h2>
            <p className="text-xs text-stone-500 leading-relaxed max-w-sm mb-4">
              {tagline}. Crafted with care and quality.
            </p>
            <div className="text-xs text-stone-600 space-y-1">
              <div>📍 {address}</div>
              <div>📞 {phone}</div>
              <div>✉️ {email}</div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-stone-900 mb-3">
              {columnTitle}
            </h4>
            <ul className="space-y-2 text-xs text-stone-500">
              {quickLinks.map((link, idx) => {
                const label = typeof link === 'string' ? link : link?.name || link?.title || '';
                const lower = label.toLowerCase();
                const href = lower.includes('about')
                  ? '?pageId=about'
                  : lower.includes('contact')
                    ? '?pageId=contact'
                    : lower.includes('cart') || lower.includes('bag')
                      ? '?pageId=cart'
                      : lower.includes('wish')
                        ? '?pageId=wishlist'
                        : lower.includes('home')
                          ? '?pageId=home'
                          : '?pageId=shop';
                return (
                  <li key={idx}><a href={href} className="hover:text-stone-900">{label}</a></li>
                );
              })}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-stone-900 mb-3">
              NEWSLETTER
            </h4>
            <p className="text-[11px] text-stone-500 mb-3">
              Subscribe for new crystal drops & exclusive VIP discounts.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white border border-stone-200 text-stone-900 text-xs rounded-sm focus:outline-none focus:border-purple-600"
              />
              <button
                type="submit"
                className="w-full py-2 bg-stone-900 hover:bg-purple-700 text-white text-[10px] font-bold tracking-widest uppercase rounded-sm transition-colors"
              >
                {subscribed ? "Subscribed!" : "Subscribe"}
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-200/60 py-4 px-4 text-center text-[10px] text-stone-400">
        © {new Date().getFullYear()} {businessName}. All rights reserved.
      </div>

      {/* Floating WhatsApp Bubble */}
      <a
        href={`https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=Hi,%20I'm%20interested%20in%20your%20crystal%20products`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[100] w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all cursor-pointer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </footer>
  );
}
