"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { auth } from '../../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  return (
    <>
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl transition-all duration-300">
        <div className={`rounded-2xl px-6 py-3 flex items-center justify-between border transition-all duration-300 ${
          scrolled ? 'bg-white/60 backdrop-blur-md border-slate-200/80 shadow-lg' : 'bg-white/20 backdrop-blur-[2px] border-slate-200/50 shadow-sm'
        }`}>
          {/* Logo */}
          <Link href="/" className="z-10 flex items-center">
            <Image src="/logo-transparent.png" alt="Sitezo" width={180} height={64} className="h-7 md:h-9 w-auto object-contain origin-left" priority />
          </Link>

          {/* Desktop Nav & CTA - Right aligned */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 z-10">
            <Link href="/" className="text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors">
              Home
            </Link>
            <Link href="/plans" className="text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors">
              Plans
            </Link>
            {currentUser ? (
              <Link href="/dashboard" className="px-6 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 hover:scale-105 transition-all shadow-sm hover:shadow-indigo-200 hover:shadow-lg">
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-all shadow-sm">
                  Sign In
                </Link>
                <Link 
                  href="/create" 
                  className="px-6 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 hover:scale-105 transition-all shadow-sm hover:shadow-indigo-200 hover:shadow-lg"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-900 z-10"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full mt-2 left-0 right-0 bg-white/95 backdrop-blur-xl border border-slate-200 shadow-xl rounded-2xl p-4 md:hidden flex flex-col gap-2"
            >
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-base font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors">
                Home
              </Link>
              <Link href="/plans" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-base font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors">
                Plans
              </Link>
              {currentUser ? (
                <div className="pt-2 mt-2 border-t border-slate-100">
                  <Link 
                    href="/dashboard" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 bg-indigo-600 text-white text-center font-semibold rounded-xl shadow-md"
                  >
                    Dashboard
                  </Link>
                </div>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-base font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors">
                    Sign In
                  </Link>
                  <div className="pt-2 mt-2 border-t border-slate-100">
                    <Link 
                      href="/create" 
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 bg-indigo-600 text-white text-center font-semibold rounded-xl shadow-md"
                    >
                      Get Started
                    </Link>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
