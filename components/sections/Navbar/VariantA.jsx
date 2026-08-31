"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, User, ShoppingBag, Menu, X, Sparkles, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function NavbarVariantA({ data, themeColor }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState(null);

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

  const businessName = data.business_name || "L U M I N A";
  const tagline = data.tagline || "J E W E L R Y";
  
  const links = data.links || [
    { name: "HOME", href: "?pageId=home" },
    { name: "SHOP", href: "?pageId=shop" },
    { name: "COLLECTIONS", href: "?pageId=collections" },
    { name: "ABOUT US", href: "#" },
    { name: "CONTACT", href: "#" },
  ];

  const primaryColor = themeColor || "#B58455";
  const topBarColor = data.customColors?.topBar || "#111827";

  return (
    <div className="w-full relative z-50">
      {/* Top Banner */}
      {/* Top Banner - Hidden on mobile */}
      <div 
        className="hidden md:flex w-full py-2 px-4 items-center justify-center gap-2 text-xs md:text-sm tracking-widest uppercase font-bold text-white relative z-50"
        style={{ backgroundColor: topBarColor }}
      >
        <Sparkles className="w-3 h-3 md:w-4 md:h-4" style={{ color: primaryColor }} />
        {data.announcement || "FREE SHIPPING ON ALL ORDERS OVER $100"}
        <Sparkles className="w-3 h-3 md:w-4 md:h-4" style={{ color: primaryColor }} />
      </div>

      {/* Main Navbar */}
      <nav 
        className={`w-full transition-all duration-300 ${isScrolled ? "fixed top-0 bg-white/95 backdrop-blur-md shadow-sm" : "relative bg-white border-b border-slate-100"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 md:h-24 flex items-center justify-between">
          
          {/* Mobile Burger (Left) */}
          <div className="lg:hidden flex items-center w-1/3">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-900">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo Area (Center on mobile, Left on desktop) */}
          <div className="flex flex-col items-center justify-center w-1/3 lg:w-auto">
            <h1 className="font-serif text-2xl md:text-3xl font-black tracking-widest text-slate-900 text-center whitespace-nowrap" style={{ fontFamily: "Playfair Display, serif" }}>
              {businessName}
            </h1>
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] font-light text-slate-500 uppercase mt-0.5 text-center whitespace-nowrap">
              {tagline}
            </span>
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
          <div className="flex items-center justify-end gap-4 lg:gap-6 w-1/3 lg:w-auto">
            <button onClick={() => showNotification('Search coming soon!')} className="text-slate-600 hover:text-slate-900 transition-colors hidden sm:block">
              <Search className="w-5 h-5 font-light" />
            </button>
            <button onClick={() => showNotification('Account coming soon!')} className="text-slate-600 hover:text-slate-900 transition-colors hidden sm:block">
              <User className="w-5 h-5 font-light" />
            </button>
            <button onClick={() => showNotification('Cart is currently empty')} className="text-slate-600 hover:text-slate-900 transition-colors relative">
              <ShoppingBag className="w-5 h-5 font-light" />
              <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center bg-slate-900">0</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent layout shift when navbar becomes fixed */}
      {isScrolled && <div className="h-24 w-full"></div>}

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden w-full bg-white shadow-xl overflow-hidden border-b border-slate-100 ${isScrolled ? "fixed top-20 left-0" : "absolute top-24 left-0"} z-40`}
          >
            <div className="flex flex-col py-6 px-6 gap-6">
              {links.map((link, idx) => (
                <a 
                  key={idx} 
                  href={link.href}
                  className="text-sm font-bold tracking-widest text-slate-800 uppercase"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center gap-6 pt-6 border-t border-slate-100">
                <button onClick={() => { setMobileMenuOpen(false); showNotification('Search coming soon!'); }} className="flex items-center gap-2 text-sm font-bold text-slate-600 uppercase tracking-wider">
                  <Search className="w-4 h-4" /> Search
                </button>
                <button onClick={() => { setMobileMenuOpen(false); showNotification('Account coming soon!'); }} className="flex items-center gap-2 text-sm font-bold text-slate-600 uppercase tracking-wider">
                  <User className="w-4 h-4" /> Account
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Custom Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-sm font-medium"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            {notification}
            <button onClick={() => setNotification(null)} className="ml-2 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}