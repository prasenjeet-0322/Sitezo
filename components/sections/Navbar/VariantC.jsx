"use client";
import React, { useState, useRef } from "react";
import { Search, ShoppingBag, Heart, X, CheckCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NavbarVariantC({ data = {}, themeColor }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState(null);
  const searchNavRef = useRef(null);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const businessName = data.business_name || "YOUR BUSINESS NAME";
  const primaryColor = themeColor || "#8B5CF6";

  return (
    <>
      {/* Sticky Navbar */}
      <div className="w-full bg-white border-b border-stone-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[3.5rem] sm:min-h-[4rem] py-1.5 flex items-center justify-between gap-4">

          {/* Left: Logo + Business Name */}
          <a href="?pageId=home" className="flex items-center gap-2 sm:gap-3 group flex-shrink-0 min-w-0">
            {data.logo_url ? (
              <img
                src={data.logo_url}
                alt={businessName}
                className={`object-contain flex-shrink-0 group-hover:scale-105 transition-all duration-200 ${!data.logo_height ? "h-7 sm:h-8 max-w-[100px] sm:max-w-[130px]" : ""}`}
                style={{
                  height: data.logo_height ? `${data.logo_height}px` : undefined,
                  maxHeight: data.logo_height ? `${data.logo_height}px` : undefined,
                  maxWidth: '100%',
                  width: 'auto'
                }}
              />
            ) : (
              <div className="flex-shrink-0 group-hover:scale-105 transition-transform">
                <svg width="22" height="18" viewBox="0 0 24 20" fill="none" style={{ color: primaryColor }}>
                  <path d="M12 2C12 2 14.5 7 14.5 11C14.5 13 13.5 15 12 16C10.5 15 9.5 13 9.5 11C9.5 7 12 2 12 2Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15" />
                  <path d="M12 16C15 15.5 19 12 19 8C19 8 20 13 17 16C15 18 13 18 12 18C11 18 9 18 7 16C4 13 5 8 5 8C5 12 9 15.5 12 16Z" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12 18C16 18 22 15 22 12C22 15 18 19 14 19.5L12 20L10 19.5C6 19 2 15 2 12C2 15 8 18 12 18Z" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
            )}
            <span
              className={`font-bold tracking-[0.15em] sm:tracking-[0.2em] text-stone-900 uppercase leading-tight truncate transition-all duration-200 ${!data.logo_text_size ? "text-[11px] sm:text-sm" : ""}`}
              style={{ 
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: data.logo_text_size ? `${data.logo_text_size}px` : undefined
              }}
            >
              {businessName}
            </span>
          </a>

          {/* Right: Action Icons */}
          <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">

            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-stone-600 hover:text-stone-900 transition-colors rounded-full hover:bg-stone-50"
              aria-label="Search products"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Wishlist */}
            <a
              href="?pageId=wishlist"
              className="p-2 text-stone-600 hover:text-stone-900 transition-colors relative rounded-full hover:bg-stone-50"
              aria-label="My Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              <span
                className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full text-[8px] font-bold text-white flex items-center justify-center"
                style={{ backgroundColor: primaryColor }}
              >
                3
              </span>
            </a>

            {/* Cart */}
            <a
              href="?pageId=cart"
              className="p-2 text-stone-600 hover:text-stone-900 transition-colors relative rounded-full hover:bg-stone-50"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full text-[8px] font-bold text-white flex items-center justify-center bg-stone-900">
                2
              </span>
            </a>

          </div>
        </div>
      </div>

      {/* Search Modal — outside sticky div to avoid stacking-context issues */}
      <AnimatePresence>
        {searchOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 bg-black/40 z-[9990]"
            />
            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="fixed top-0 inset-x-0 z-[9999] shadow-xl p-4 sm:p-5 border-b border-stone-200"
              style={{ backgroundColor: '#ffffff' }}
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearchOpen(false);
                  searchNavRef.current?.click();
                }}
                className="max-w-2xl mx-auto flex items-center gap-3"
              >
                <Search className="w-4 h-4 text-stone-400 flex-shrink-0" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm border-none outline-none text-stone-900 placeholder:text-stone-400 bg-transparent"
                />
                <a
                  ref={searchNavRef}
                  href={`?pageId=shop${searchQuery.trim() ? `&search=${encodeURIComponent(searchQuery.trim())}` : ''}`}
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 text-stone-500 hover:text-stone-900 rounded-full hover:bg-stone-100 flex-shrink-0"
                  aria-label="Go to search results"
                >
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 text-stone-400 hover:text-stone-900 rounded-full hover:bg-stone-100 flex-shrink-0"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] bg-stone-900 text-white px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-2 text-xs font-medium whitespace-nowrap"
          >
            <CheckCircle className="w-4 h-4 text-purple-400" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
