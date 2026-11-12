"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, Menu, X, Sparkles, CheckCircle, MessageCircle } from "lucide-react";

export default function NavbarVariantB({ data = {}, themeColor }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState(null);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const businessName = data.business_name || "YOUR BUSINESS NAME";
  const tagline = data.tagline || "FINE JEWELLERY & HANDCRAFTED LUXURY";
  const announcement = data.announcement || "COMPLIMENTARY WORLDWIDE EXPRESS SHIPPING ON ORDERS ABOVE ₹5,000";

  const primaryColor = themeColor || "#20B2AA"; // Turquoise / Teal

  const selectedCategories = data.nav_categories || ["Bridal", "Collections", "Celebrity Closet", "As Seen In"];
  
  const links = [
    { name: "ALL PRODUCTS", href: "?pageId=home" },
    ...selectedCategories.map(cat => ({ name: typeof cat === 'string' ? cat.toUpperCase() : cat.name.toUpperCase(), href: "?pageId=shop&category=" + encodeURIComponent(typeof cat === 'string' ? cat : cat.name) })),
    { name: "OUR STORY", href: "?pageId=about" },
    { name: "CONTACT US", href: "?pageId=contact" },
  ];

  return (
    <div className="w-full relative z-50">
      {/* 1. Turquoise Announcement Top Banner */}
      <div 
        className="w-full py-2 px-4 flex items-center justify-center text-center text-[10px] sm:text-xs font-semibold tracking-widest text-white uppercase shadow-sm"
        style={{ backgroundColor: primaryColor }}
      >
        <div className="flex items-center gap-2 max-w-5xl mx-auto overflow-hidden text-ellipsis whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 flex-shrink-0 animate-pulse" />
          <span>{announcement}</span>
          <Sparkles className="w-3.5 h-3.5 flex-shrink-0 animate-pulse hidden sm:inline" />
        </div>
      </div>

      {/* 2. Main Luxury Header */}
      <header className={`w-full bg-white transition-all duration-300 ${isScrolled ? "fixed top-0 shadow-md backdrop-blur-md bg-white/95" : "border-b border-stone-200/80"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 sm:h-24 flex items-center justify-between">
          
          {/* Left: Mobile Menu Toggle / Brand Logo Option */}
          <div className="flex items-center gap-3 sm:gap-4 w-1/3">
            <button 
              onClick={() => setMobileMenuOpen(true)} 
              className="lg:hidden p-2 text-stone-800 hover:text-teal-700 transition-colors"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            {/* Logo Option on Left */}
            <a href="?pageId=home" className="flex items-center gap-2 group">
              {data.logo_url ? (
                <img 
                  src={data.logo_url} 
                  alt={businessName} 
                  className={`object-contain transition-all duration-200 ${!data.logo_height ? "h-8 sm:h-11 max-w-[130px] sm:max-w-[170px]" : ""}`}
                  style={{
                    height: data.logo_height ? `${data.logo_height}px` : undefined,
                    maxHeight: data.logo_height ? `${data.logo_height}px` : undefined,
                    maxWidth: '100%',
                    width: 'auto'
                  }}
                />
              ) : (
                <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-sm border border-stone-200/80 bg-stone-50/80 group-hover:border-teal-600 transition-all shadow-xs">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-teal-600/10 text-teal-700 flex items-center justify-center font-serif font-bold text-[10px] sm:text-xs">
                    {businessName.charAt(0) || 'L'}
                  </div>
                  <span className="text-[9px] sm:text-[11px] font-bold tracking-widest uppercase text-stone-700 group-hover:text-teal-700 transition-colors hidden sm:inline">
                    {data.logo_text || "BRAND LOGO"}
                  </span>
                </div>
              )}
            </a>
          </div>

          {/* Center: Brand Crest & Name */}
          <div className="flex flex-col items-center justify-center text-center w-1/3">
            {/* Ornamental Logo Crest Icon */}
            <div className="flex items-center justify-center gap-1 mb-1">
              <span className="h-[1px] w-4 bg-teal-600/40"></span>
              <svg width="18" height="14" viewBox="0 0 24 20" fill="none" className="text-teal-600">
                <path d="M12 2L15 8L21 9L16.5 13.5L18 19.5L12 16L6 19.5L7.5 13.5L3 9L9 8L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="h-[1px] w-4 bg-teal-600/40"></span>
            </div>
            
            <a href="?pageId=home" className="group text-center">
              <h1 
                className={`font-serif font-bold tracking-[0.18em] sm:tracking-[0.25em] text-stone-900 group-hover:text-teal-700 transition-colors uppercase leading-tight ${!data.logo_text_size ? "text-lg sm:text-2xl lg:text-[28px]" : ""}`}
                style={{ 
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: data.logo_text_size ? `${data.logo_text_size}px` : undefined
                }}
              >
                {businessName}
              </h1>
              <span className="text-[7.5px] sm:text-[9.5px] tracking-[0.25em] sm:tracking-[0.35em] text-stone-500 font-medium block uppercase mt-0.5">
                {tagline}
              </span>
            </a>
          </div>

          {/* Right: Search, Wishlist, Cart */}
          <div className="flex items-center justify-end gap-3 sm:gap-5 w-1/3">
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-1.5 text-stone-700 hover:text-teal-700 transition-colors"
              title="Search"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <a 
              href="?pageId=wishlist"
              className="p-1.5 text-stone-700 hover:text-teal-700 transition-colors relative"
              title="Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              <span 
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center shadow-xs"
                style={{ backgroundColor: primaryColor }}
              >
                3
              </span>
            </a>

            <a 
              href="?pageId=cart"
              className="p-1.5 text-stone-700 hover:text-teal-700 transition-colors relative"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center bg-stone-900 shadow-xs">
                2
              </span>
            </a>
          </div>

        </div>

        {/* 3. Secondary Navigation Links (Desktop) */}
        <div className="hidden lg:flex items-center justify-center border-t border-stone-100 py-3 bg-stone-50/50">
          <div className="flex items-center gap-10">
            {links.map((link, idx) => (
              <a 
                key={idx} 
                href={link.href}
                className="text-[11px] font-bold tracking-[0.2em] text-stone-700 hover:text-teal-700 transition-all uppercase relative group py-1"
              >
                {link.name}
                <span 
                  className="absolute bottom-0 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: primaryColor }}
                />
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Spacer when scrolled */}
      {isScrolled && <div className="h-20 sm:h-24 w-full"></div>}

      {/* 4. Full Slide-Over Mobile Drawer Menu */}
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

            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-[120] w-[85%] max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                  <span className="font-serif font-bold tracking-widest text-base text-stone-900">{businessName}</span>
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
                      className="text-xs font-bold tracking-widest text-stone-800 hover:text-teal-700 uppercase py-3 border-b border-stone-50 flex items-center justify-between"
                    >
                      <span>{link.name}</span>
                      <span className="text-teal-600 text-xs">→</span>
                    </a>
                  ))}
                  <a 
                    href="?pageId=wishlist"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-bold tracking-widest text-stone-800 hover:text-teal-700 uppercase py-3 border-b border-stone-50 flex items-center justify-between"
                  >
                    <span>MY WISHLIST (3)</span>
                    <Heart className="w-3.5 h-3.5 text-teal-600" />
                  </a>
                  <a 
                    href="?pageId=cart"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-bold tracking-widest text-stone-800 hover:text-teal-700 uppercase py-3 border-b border-stone-50 flex items-center justify-between"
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
                  className="w-full py-3.5 px-4 rounded-sm bg-stone-900 text-white font-bold text-xs tracking-widest uppercase flex items-center justify-center text-center shadow-md"
                >
                  BOOK BRIDAL CONSULTATION
                </a>
                <a 
                  href="https://wa.me/919876543210?text=Hello%20Jewellery%20Stylist" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full py-3 px-4 rounded-sm flex items-center justify-center gap-2 text-white font-bold text-xs tracking-wider uppercase shadow-md"
                  style={{ backgroundColor: primaryColor }}
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Concierge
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
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(false);
                e.currentTarget.querySelector('a')?.click();
              }}
              className="max-w-3xl mx-auto flex items-center gap-3"
            >
              <Search className="w-5 h-5 text-stone-400" />
              <input
                type="text"
                autoFocus
                placeholder="Search Polki chokers, kadas, jhumkas, bridal sets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm sm:text-base border-none outline-none text-stone-900 placeholder:text-stone-400"
              />
              <a
                href={`?pageId=shop${searchQuery.trim() ? `&search=${encodeURIComponent(searchQuery.trim())}` : ''}`}
                onClick={() => setSearchOpen(false)}
                className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-stone-900 text-white rounded-sm hover:bg-stone-800 flex-shrink-0"
              >
                Search
              </a>
              <button type="button" onClick={() => setSearchOpen(false)} className="p-2 text-stone-400 hover:text-stone-900">
                <X className="w-5 h-5" />
              </button>
            </form>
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
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] bg-stone-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-xs font-medium tracking-wide"
          >
            <CheckCircle className="w-4 h-4 text-teal-400" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
