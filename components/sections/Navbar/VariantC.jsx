"use client";
import React, { useState } from "react";
import { Search, User, ShoppingBag, Menu, X, Heart, CheckCircle, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NavbarVariantC({ data = {}, themeColor }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState(null);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const businessName = data.business_name || "YOUR BUSINESS NAME";
  const primaryColor = themeColor || "#8B5CF6"; // Purple / Amethyst accent

  const selectedCategories = data.nav_categories || ["Crystals & Rings", "Gemstone Trees"];
  
  const links = [
    { name: "ALL PRODUCTS", href: "?pageId=home" },
    ...selectedCategories.map(cat => ({ name: typeof cat === 'string' ? cat.toUpperCase() : cat.name.toUpperCase(), href: "?pageId=shop&category=" + encodeURIComponent(typeof cat === 'string' ? cat : cat.name) })),
    { name: "OUR STORY", href: "?pageId=about" },
    { name: "CONTACT US", href: "?pageId=contact" },
  ];

  return (
    <div className="w-full bg-white border-b border-stone-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        
        {/* Left: Mobile Menu */}
        <div className="flex items-center w-1/4">
          <button 
            onClick={() => setMobileMenuOpen(true)} 
            className="p-2 text-stone-700 hover:text-stone-950 transition-colors"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Center: Brand Lotus / Logo */}
        <div className="flex flex-col items-center justify-center text-center w-2/4">
          <a href="?pageId=home" className="flex flex-col items-center group">
            {data.logo_url ? (
              <img 
                src={data.logo_url} 
                alt={businessName} 
                className="h-7 sm:h-9 max-w-[140px] sm:max-w-[180px] object-contain mb-1 group-hover:scale-105 transition-transform" 
              />
            ) : (
              <div className="text-purple-600 mb-0.5 group-hover:scale-105 transition-transform">
                <svg width="24" height="20" viewBox="0 0 24 20" fill="none" className="mx-auto" style={{ color: primaryColor }}>
                  <path d="M12 2C12 2 14.5 7 14.5 11C14.5 13 13.5 15 12 16C10.5 15 9.5 13 9.5 11C9.5 7 12 2 12 2Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15" />
                  <path d="M12 16C15 15.5 19 12 19 8C19 8 20 13 17 16C15 18 13 18 12 18C11 18 9 18 7 16C4 13 5 8 5 8C5 12 9 15.5 12 16Z" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12 18C16 18 22 15 22 12C22 15 18 19 14 19.5L12 20L10 19.5C6 19 2 15 2 12C2 15 8 18 12 18Z" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
            )}
            <span 
              className="text-xs sm:text-base font-serif font-bold tracking-[0.2em] sm:tracking-[0.25em] text-stone-900 uppercase leading-none"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {businessName}
            </span>
          </a>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-3 sm:gap-5 w-1/4">
          <button 
            onClick={() => setSearchOpen(!searchOpen)} 
            className="p-1.5 text-stone-700 hover:text-stone-950 transition-colors"
            title="Search Products"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <a 
            href="?pageId=wishlist" 
            className="p-1.5 text-stone-700 hover:text-stone-950 transition-colors relative"
            title="My Wishlist"
          >
            <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center bg-purple-600">
              3
            </span>
          </a>

          <a 
            href="?pageId=cart" 
            className="p-1.5 text-stone-700 hover:text-stone-950 transition-colors relative"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center bg-stone-900">
              2
            </span>
          </a>
        </div>

      </div>

      {/* Full Mobile Slide Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-[110] backdrop-blur-xs"
            />

            {/* Slide Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[85%] max-w-sm bg-white z-[120] p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                  <span className="font-serif font-bold tracking-widest text-sm text-stone-900">{businessName}</span>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-stone-500 hover:text-stone-900">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex flex-col py-6 space-y-1">
                  {links.map((link, idx) => (
                    <a 
                      key={idx} 
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs font-bold tracking-widest text-stone-800 hover:text-purple-700 uppercase py-3 border-b border-stone-50 flex items-center justify-between"
                    >
                      <span>{link.name}</span>
                      <span className="text-purple-600 text-xs">→</span>
                    </a>
                  ))}
                  <a 
                    href="?pageId=wishlist" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-bold tracking-widest text-stone-800 hover:text-purple-700 uppercase py-3 border-b border-stone-50 flex items-center justify-between"
                  >
                    <span>MY WISHLIST (3)</span>
                    <Heart className="w-3.5 h-3.5 text-purple-600" />
                  </a>
                  <a 
                    href="?pageId=cart" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-bold tracking-widest text-stone-800 hover:text-purple-700 uppercase py-3 border-b border-stone-50 flex items-center justify-between"
                  >
                    <span>SHOPPING BAG (2)</span>
                    <ShoppingBag className="w-3.5 h-3.5 text-stone-900" />
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100 space-y-2">
                <a
                  href="?pageId=contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 px-4 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs tracking-widest uppercase rounded-sm flex items-center justify-center text-center shadow-md"
                >
                  CONTACT & SUPPORT
                </a>
                <a
                  href="https://wa.me/919876543210?text=Hello,%20I'd%20like%20to%20inquire%20about%20crystals"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs tracking-widest uppercase rounded-sm flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Support</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 inset-x-0 bg-white z-[130] shadow-xl p-4 sm:p-6 border-b border-stone-200"
          >
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <Search className="w-5 h-5 text-stone-400" />
              <input
                type="text"
                autoFocus
                placeholder="Search raw crystals, bracelets, statement rings, gem trees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm sm:text-base border-none outline-none text-stone-900 placeholder:text-stone-400"
              />
              <button onClick={() => setSearchOpen(false)} className="p-2 text-stone-400 hover:text-stone-900">
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] bg-stone-900 text-white px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-2 text-xs font-medium"
          >
            <CheckCircle className="w-4 h-4 text-purple-400" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
