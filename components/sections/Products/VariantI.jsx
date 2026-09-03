"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, CheckCircle, X } from 'lucide-react';

export default function ProductsVariantI({ data, themeColor }) {
  const [notification, setNotification] = useState(null);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };
  
  const handleWhatsAppClick = (productName) => {
    if (!data.whatsapp_number) {
      showNotification("Add your WhatsApp number to start your business here!");
      return;
    }
    const message = encodeURIComponent(`Hi, I'm interested in buying ${productName}.`);
    window.open(`https://wa.me/${data.whatsapp_number}?text=${message}`, '_blank');
  };

  const primaryColor = themeColor || '#B58455';
  const buttonColor = data.customColors?.primaryButton || '#14281D';
  const textColor = data.customColors?.text || '#1F2924';
  const checkoutType = data.checkout_type || 'both'; // 'cart', 'whatsapp', 'both'

  const defaultProducts = [
    { name: 'LUMINA SOLITAIRE PENDANT', price: '$800', reviews: 128, image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80' },
    { name: 'ETERNITY DIAMOND RING', price: '$1,250', reviews: 94, image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80' },
    { name: 'CLASSIC TENNIS BRACELET', price: '$1,800', reviews: 75, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80' },
    { name: 'HALO DIAMOND EARRINGS', price: '$1,150', reviews: 87, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80' },
  ];

  const products = data.products || defaultProducts;

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8">
          
          {/* Left Text Content */}
          <div className="w-full lg:w-1/4 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4"
            >
              <span className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase" style={{ color: primaryColor }}>
                {data.tagline || 'OUR FAVORITE PICKS'}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif leading-[1.2] tracking-tight mb-6"
              style={{ fontFamily: 'Playfair Display, serif', color: textColor }}
            >
              {data.heading || 'Timeless Pieces, Unforgettable You'}
            </motion.h2>

            <div className="w-12 h-0.5 bg-slate-200 mb-6" />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-sm text-slate-600 mb-10 leading-relaxed"
            >
              {data.description || 'Handpicked designs that speak elegance and celebrate every moment.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <a 
                href="?pageId=shop"
                className="inline-block text-center w-full sm:w-auto px-8 py-4 font-bold text-xs tracking-widest uppercase text-white transition-all hover:opacity-90"
                style={{ backgroundColor: buttonColor }}
              >
                {data.button_text || 'VIEW ALL COLLECTION'}
              </a>
            </motion.div>
          </div>

          {/* Right Products Grid */}
          <div className="w-full lg:w-3/4 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {products.slice(0, 4).map((product, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + (idx * 0.1) }}
                className="group flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[3/4] w-full mb-3 sm:mb-4 overflow-hidden bg-[#F7F4F0] p-2 sm:p-4 rounded-sm">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      showNotification("Saved to Wishlist!");
                    }}
                    className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 bg-white/60 backdrop-blur-md rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-white transition-all"
                  >
                    <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <a href="?pageId=product-detail" className="block w-full h-full">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
                    />
                  </a>
                </div>
                
                <div className="text-center flex flex-col items-center flex-grow">
                  <a href="?pageId=product-detail" className="hover:text-amber-700 transition-colors">
                    <h3 className="text-[10px] sm:text-[11px] font-bold tracking-wider text-slate-800 uppercase mb-1 sm:mb-2 min-h-[28px] sm:min-h-[32px] line-clamp-2">
                      {product.name}
                    </h3>
                  </a>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 mb-1 sm:mb-2">
                    {product.price}
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[9px] sm:text-[10px] text-slate-400 font-medium ml-1">({product.reviews})</span>
                  </div>
                  
                  <div className="mt-3 sm:mt-4 w-full mt-auto">
                    <a 
                      href="?pageId=product-detail"
                      className="w-full flex items-center justify-center py-2 sm:py-2.5 px-2 sm:px-3 transition-all hover:opacity-90 rounded-sm"
                      style={{ backgroundColor: buttonColor }}
                      title="View Details"
                    >
                      <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-white">BUY NOW</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
      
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
    </section>
  );
}
