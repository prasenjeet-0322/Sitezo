"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, User, ShoppingBag, Menu, X, Sparkles, CheckCircle, Heart } from "lucide-react";

export default function NavbarVariantA({ data = {}, themeColor }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const businessName = data.business_name || "YOUR BUSINESS NAME";
  const tagline = data.tagline || "FINE JEWELLERY & LUXURY";
  
  const selectedCategories = data.nav_categories || ["Rings", "Necklaces", "Bracelets", "Earrings", "Watches"];
  
  const links = [
    { name: "ALL PRODUCTS", href: "?pageId=home" },
    ...selectedCategories.map(cat => ({ name: typeof cat === 'string' ? cat.toUpperCase() : cat.name.toUpperCase(), href: "?pageId=shop&category=" + encodeURIComponent(typeof cat === 'string' ? cat : cat.name) })),
    { name: "OUR STORY", href: "?pageId=about" },
    { name: "CONTACT US", href: "?pageId=contact" },
  ];

  const primaryColor = themeColor || "#B58455";
  const topBarColor = data.customColors?.topBar || "#111827";

  return (
    <div className="w-full relative z-50">
      {/* Top Banner */}
      {data.hide_announcement !== true && (
        <div 
          className="w-full py-2 px-4 flex items-center justify-center gap-2 text-[10px] sm:text-xs md:text-sm tracking-widest uppercase font-bold text-white relative z-50"
          style={{ backgroundColor: topBarColor }}
        >
          <Sparkles className="w-3 h-3 md:w-4 md:h-4" style={{ color: primaryColor }} />
          <span>{data.announcement !== undefined ? data.announcement : "FREE SHIPPING ON ALL ORDERS OVER $100"}</span>
          <Sparkles className="w-3 h-3 md:w-4 md:h-4 hidden sm:inline" style={{ color: primaryColor }} />
        </div>
      )}

      {/* Main Navbar */}
      <nav 
        className={`w-full transition-all duration-300 ${isScrolled ? "fixed top-0 bg-white/95 backdrop-blur-md shadow-sm" : "relative bg-white border-b border-slate-100"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[5rem] md:min-h-[6rem] py-2 flex items-center justify-between">
          
          {/* Mobile Burger (Left) */}
          <div className="lg:hidden flex items-center w-1/3">
            <button 
              onClick={() => setMobileMenuOpen(true)} 
              className="p-2 text-slate-900 hover:text-amber-700 transition-colors"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Logo Area (Center on mobile, Left on desktop) */}
          <div className="flex flex-col items-center justify-center w-1/3 lg:w-auto text-center">
            <a href="?pageId=home" className="group flex flex-col items-center max-w-full">
              {data.logo_url ? (
                <div className="flex flex-col items-center">
                  <img 
                    src={data.logo_url} 
                    alt={businessName} 
                    className={`object-contain transition-all duration-200 ${!data.logo_height ? "h-10 md:h-14" : ""}`}
                    style={{
                      height: data.logo_height ? `${data.logo_height}px` : undefined,
                      maxHeight: data.logo_height ? `${data.logo_height}px` : undefined,
                      maxWidth: '100%',
                      width: 'auto'
                    }}
                  />
                  {data.show_logo_text_with_image && (
                    <span 
                      className="font-serif font-bold tracking-widest text-slate-900 text-center uppercase mt-1 transition-all"
                      style={{
                        fontFamily: "Playfair Display, serif",
                        fontSize: data.logo_text_size ? `${data.logo_text_size}px` : undefined
                      }}
                    >
                      {businessName}
                    </span>
                  )}
                </div>
              ) : (
                <h1 
                  className={`font-serif font-black tracking-widest text-slate-900 text-center uppercase transition-all duration-200 ${!data.logo_text_size ? "text-lg sm:text-2xl md:text-3xl" : ""}`} 
                  style={{ 
                    fontFamily: "Playfair Display, serif",
                    fontSize: data.logo_text_size ? `${data.logo_text_size}px` : undefined,
                    lineHeight: 1.2
                  }}
                >
                  {businessName}
                </h1>
              )}
            </a>
          </div>

          {/* Desktop Links (Center) */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link, idx) => (
              <a 
                key={idx} 
                href={link.href}
                className="text-xs font-semibold tracking-wider text-slate-600 hover:text-slate-900 transition-colors uppercase relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full" style={{ backgroundColor: primaryColor }} />
              </a>
            ))}
          </div>

          {/* Icons Area (Right) */}
          <div className="flex items-center justify-end gap-3 sm:gap-5 w-1/3 lg:w-auto">
            <button 
              onClick={() => setSearchOpen(!searchOpen)} 
              className="p-1 text-slate-600 hover:text-slate-900 transition-colors"
              title="Search"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <a 
              href="?pageId=wishlist" 
              className="p-1 text-slate-600 hover:text-slate-900 transition-colors relative"
              title="View Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center shadow-xs" style={{ backgroundColor: primaryColor }}>
                2
              </span>
            </a>

            <a 
              href="?pageId=cart" 
              className="p-1 text-slate-600 hover:text-slate-900 transition-colors relative"
              title="View Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center bg-slate-900 shadow-xs">
                2
              </span>
            </a>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent layout shift when navbar becomes fixed */}
      {isScrolled && <div className="h-20 sm:h-24 w-full"></div>}

      {/* Full Screen Slide-Over Mobile Menu Drawer */}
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
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <span className="font-serif font-bold tracking-widest text-base text-slate-900">{businessName}</span>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-500 hover:text-slate-900">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Nav Links */}
                <div className="flex flex-col py-6 space-y-1">
                  {links.map((link, idx) => (
                    <a 
                      key={idx} 
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs font-bold tracking-widest text-slate-800 hover:text-amber-700 uppercase py-3 border-b border-slate-50 flex items-center justify-between"
                    >
                      <span>{link.name}</span>
                      <span className="text-slate-400 text-xs">→</span>
                    </a>
                  ))}
                  <a 
                    href="?pageId=wishlist" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-bold tracking-widest text-slate-800 hover:text-amber-700 uppercase py-3 border-b border-slate-50 flex items-center justify-between"
                  >
                    <span>MY WISHLIST (2)</span>
                    <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                  </a>
                  <a 
                    href="?pageId=cart" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-bold tracking-widest text-slate-800 hover:text-amber-700 uppercase py-3 border-b border-slate-50 flex items-center justify-between"
                  >
                    <span>MY SHOPPING CART (2)</span>
                    <ShoppingBag className="w-3.5 h-3.5 text-slate-700" />
                  </a>
                </div>
              </div>

              {/* Bottom Quick Contact */}
              <div className="pt-6 border-t border-slate-100">
                <a
                  href="?pageId=contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs tracking-widest uppercase rounded-sm flex items-center justify-center text-center shadow-md"
                >
                  CONTACT / BOOK APPOINTMENT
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
            className="fixed top-0 inset-x-0 bg-white z-[130] shadow-xl p-4 sm:p-6 border-b border-slate-200"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchOpen(false);
                e.currentTarget.querySelector('a')?.click();
              }}
              className="max-w-3xl mx-auto flex items-center gap-3"
            >
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                autoFocus
                placeholder="Search jewellery, collections, rings, necklaces..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm sm:text-base border-none outline-none text-slate-900 placeholder:text-slate-400"
              />
              <a
                href={`?pageId=shop${searchQuery.trim() ? `&search=${encodeURIComponent(searchQuery.trim())}` : ''}`}
                onClick={() => setSearchOpen(false)}
                className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-slate-900 text-white rounded-sm hover:bg-slate-800 flex-shrink-0"
              >
                Search
              </a>
              <button type="button" onClick={() => setSearchOpen(false)} className="p-2 text-slate-400 hover:text-slate-900">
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
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-sm font-medium"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}