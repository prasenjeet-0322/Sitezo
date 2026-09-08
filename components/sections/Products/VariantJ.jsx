"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, CheckCircle, MessageCircle, ArrowRight } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantJ({ data = {}, themeColor }) {
  const [notification, setNotification] = useState(null);
  const [likedMap, setLikedMap] = useState({});

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const toggleLike = (idx, e) => {
    e.stopPropagation();
    setLikedMap(prev => ({ ...prev, [idx]: !prev[idx] }));
    showNotification(likedMap[idx] ? "Removed from Wishlist" : "Added to Wishlist");
  };

  const handleWhatsAppBuy = (name, price) => {
    const waNumber = data.whatsapp_number || data.whatsapp || "918445232346";
    const url = getWhatsAppOrderUrl(waNumber, {
      businessName: data.business_name || "",
      items: [{ name, price, quantity: 1 }],
      total: price
    });
    if (url) {
      window.open(url, '_blank');
    }
  };

  const primaryColor = themeColor || '#20B2AA'; // Teal
  const darkTeal = '#134E4D';

  const defaultProducts = [
    {
      name: "Gulabo Carved Coral Jhumkas",
      category: "EARRINGS",
      price: "₹4,200",
      originalPrice: "₹5,500",
      tag: "NEW ARRIVAL",
      tagColor: "bg-teal-600",
      reviews: 48,
      rating: 5,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Mayura Enamel Peacock Earrings",
      category: "STUD EARRINGS",
      price: "₹5,800",
      originalPrice: "₹7,200",
      tag: "BESTSELLER",
      tagColor: "bg-teal-700",
      reviews: 64,
      rating: 5,
      image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Noor Turquoise Filigree Kada",
      category: "BANGLES & BRACELETS",
      price: "₹8,500",
      originalPrice: "₹10,500",
      tag: "EXCLUSIVE",
      tagColor: "bg-teal-600",
      reviews: 92,
      rating: 5,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Panna Emerald Gemstone Bangle",
      category: "KUNDAN BRACELETS",
      price: "₹7,200",
      originalPrice: "₹8,900",
      tag: "LIMITED",
      tagColor: "bg-teal-800",
      reviews: 53,
      rating: 5,
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const products = data.products || defaultProducts;
  const heading = data.heading || "Stories of Eternal Romance";
  const tagline = data.tagline || "HANDCRAFTED IN 92.5 STERLING SILVER";

  return (
    <section className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase block mb-3"
            style={{ color: primaryColor }}
          >
            {tagline}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-stone-900 tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {heading}
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-[2px] mx-auto"
            style={{ backgroundColor: primaryColor }}
          />
        </div>

        {/* Products Grid: 2 per row on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {products.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-stone-50/50 rounded-sm border border-stone-200/60 overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300"
            >
              {/* Image Container with Badge & Wishlist */}
              <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full bg-stone-100 overflow-hidden">
                {/* Turquoise Badge */}
                {item.tag && (
                  <span className={`absolute top-2 left-2 sm:top-3 sm:left-3 z-10 text-[9px] sm:text-[10px] font-bold text-white px-2 py-0.5 rounded-sm tracking-wider uppercase shadow-sm ${item.tagColor || 'bg-teal-600'}`}>
                    {item.tag}
                  </span>
                )}

                {/* Wishlist Heart */}
                <button
                  onClick={(e) => toggleLike(idx, e)}
                  className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-stone-600 hover:text-red-500 hover:bg-white shadow-sm transition-all"
                  aria-label="Wishlist"
                >
                  <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${likedMap[idx] ? "fill-red-500 text-red-500" : ""}`} />
                </button>

                {/* Image */}
                <a href="?pageId=product-detail" className="block w-full h-full">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                  />
                </a>
              </div>

              {/* Product Info */}
              <div className="p-3 sm:p-5 flex flex-col flex-grow text-center">
                <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.15em] text-teal-700 uppercase mb-1">
                  {item.category || "ROYAL HERITAGE"}
                </span>

                <a href="?pageId=product-detail" className="hover:text-teal-700 transition-colors">
                  <h3 className="font-serif text-xs sm:text-sm font-semibold text-stone-900 mb-1.5 min-h-[34px] line-clamp-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {item.name}
                  </h3>
                </a>

                {/* Star rating */}
                <div className="flex items-center justify-center gap-1 mb-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[9px] text-stone-400 font-medium">({item.reviews || 42})</span>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-center gap-2 mb-3 mt-auto">
                  <span className="text-xs sm:text-base font-bold text-stone-900">{item.price}</span>
                  {item.originalPrice && (
                    <span className="text-[10px] sm:text-xs text-stone-400 line-through">{item.originalPrice}</span>
                  )}
                </div>

                {/* Action CTA: WhatsApp Buy */}
                <button
                  onClick={() => handleWhatsAppBuy(item.name, item.price)}
                  className="w-full py-2 sm:py-2.5 px-3 bg-stone-900 hover:bg-teal-700 text-white text-[9px] sm:text-[10px] font-bold tracking-widest uppercase transition-all duration-300 rounded-sm flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>BUY NOW</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 sm:mt-16 text-center">
          <a
            href="?pageId=shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold tracking-[0.2em] uppercase rounded-sm transition-all hover:scale-105 shadow-md"
          >
            <span>EXPLORE FULL COLLECTION</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] bg-stone-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-xs font-medium"
          >
            <CheckCircle className="w-4 h-4 text-teal-400" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
