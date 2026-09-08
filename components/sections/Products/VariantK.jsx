"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, MessageCircle, ArrowRight } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantK({ data = {}, themeColor }) {
  const [likedMap, setLikedMap] = useState({});

  const toggleLike = (idx, e) => {
    e.stopPropagation();
    setLikedMap(prev => ({ ...prev, [idx]: !prev[idx] }));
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

  const primaryColor = themeColor || '#20B2AA';

  const defaultProducts = [
    {
      name: "Meenakari Lotus Tassel Danglers",
      price: "₹3,450",
      tag: "NEW",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Parijat Floral Emerald Studs",
      price: "₹4,100",
      tag: "HOT",
      image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Nazar Silver Thread Bracelet",
      price: "₹2,200",
      tag: "POPULAR",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Chandrika Pearl Charm Payal",
      price: "₹3,800",
      tag: "TRENDING",
      image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const products = data.products || defaultProducts;

  return (
    <section className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase block mb-3 text-teal-700">
            {data.tagline || "HANDCRAFTED DELICACIES"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-stone-900 tracking-tight mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            {data.heading || "Fresh Off The Workbench"}
          </h2>
          <div className="w-16 h-[2px] bg-teal-600 mx-auto" />
        </div>

        {/* 4 Cards: 2 on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {products.map((item, idx) => (
            <div key={idx} className="group bg-stone-50 rounded-sm border border-stone-200/60 overflow-hidden flex flex-col hover:shadow-lg transition-all">
              <div className="relative aspect-square w-full bg-stone-100 overflow-hidden">
                {item.tag && (
                  <span className="absolute top-2 left-2 z-10 text-[9px] font-bold text-white px-2 py-0.5 rounded-sm bg-teal-600 uppercase">
                    {item.tag}
                  </span>
                )}
                <button
                  onClick={(e) => toggleLike(idx, e)}
                  className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-stone-600 hover:text-red-500 shadow-sm"
                >
                  <Heart className={`w-3.5 h-3.5 ${likedMap[idx] ? "fill-red-500 text-red-500" : ""}`} />
                </button>
                <a href="?pageId=product-detail" className="block w-full h-full">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </a>
              </div>

              <div className="p-3 sm:p-4 flex flex-col flex-grow text-center">
                <a href="?pageId=product-detail" className="hover:text-teal-700 transition-colors">
                  <h3 className="font-serif text-xs sm:text-sm font-semibold text-stone-900 mb-1 min-h-[32px] line-clamp-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {item.name}
                  </h3>
                </a>
                <span className="text-xs sm:text-sm font-bold text-stone-900 mb-3">{item.price}</span>
                <button
                  onClick={() => handleWhatsAppBuy(item.name, item.price)}
                  className="w-full py-2 px-3 bg-stone-900 hover:bg-teal-700 text-white text-[9px] sm:text-[10px] font-bold tracking-widest uppercase transition-all rounded-sm flex items-center justify-center gap-1 mt-auto"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>BUY NOW</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="?pageId=shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold tracking-[0.2em] uppercase rounded-sm transition-all shadow-md"
          >
            <span>VIEW ALL NEW ARRIVALS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
