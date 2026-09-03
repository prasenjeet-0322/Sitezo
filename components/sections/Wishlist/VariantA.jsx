"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Trash2, ShoppingBag, MessageCircle, ArrowRight, Star } from 'lucide-react';

export default function WishlistVariantA({ data = {}, themeColor }) {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Gulabo Carved Coral Jhumkas",
      price: "₹4,200",
      numericPrice: 4200,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
      tag: "NEW ARRIVAL"
    },
    {
      id: 2,
      name: "Mayura Enamel Peacock Earrings",
      price: "₹5,800",
      numericPrice: 5800,
      image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
      tag: "BESTSELLER"
    },
    {
      id: 3,
      name: "Panna Emerald Gemstone Bangle",
      price: "₹7,200",
      numericPrice: 7200,
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80",
      tag: "LIMITED"
    }
  ]);

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleWhatsAppBuy = (name, price) => {
    const message = encodeURIComponent(`Hi, I would like to purchase my saved item from the wishlist: ${name} (${price}).`);
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  const primaryColor = themeColor || '#20B2AA';

  return (
    <section className="py-14 sm:py-20 bg-[#FAF9F6] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase text-teal-700 block mb-2">
            YOUR SAVED HEIRLOOMS
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            My Wishlist ({items.length})
          </h1>
          <p className="text-xs text-stone-500">
            Keep track of the exquisite pieces you love and order them with a single click.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white p-12 sm:p-20 text-center rounded-sm border border-stone-200 shadow-sm max-w-xl mx-auto">
            <Heart className="w-12 h-12 text-stone-300 mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold text-stone-900 mb-2">Your Wishlist is Empty</h3>
            <p className="text-xs text-stone-500 mb-6">Explore our curated collections and save your favorite designs.</p>
            <a
              href="?pageId=shop"
              className="inline-block px-8 py-3.5 bg-stone-900 text-white font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-stone-800 transition-colors"
            >
              DISCOVER JEWELLERY
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {items.map((item) => (
              <div 
                key={item.id}
                className="bg-white rounded-sm border border-stone-200/80 overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-all group"
              >
                {/* Image */}
                <div className="relative aspect-[4/5] bg-stone-100 overflow-hidden">
                  {item.tag && (
                    <span className="absolute top-2 left-2 z-10 text-[9px] font-bold text-white px-2 py-0.5 rounded-xs bg-teal-600 uppercase">
                      {item.tag}
                    </span>
                  )}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-stone-400 hover:text-red-500 flex items-center justify-center shadow-xs transition-colors"
                    title="Remove from Wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>

                {/* Details */}
                <div className="p-3 sm:p-4 flex flex-col flex-grow text-center">
                  <h3 className="font-serif text-xs sm:text-sm font-semibold text-stone-900 mb-1 line-clamp-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {item.name}
                  </h3>
                  <div className="text-xs sm:text-sm font-bold text-stone-900 mb-3">
                    {item.price}
                  </div>

                  <button
                    onClick={() => handleWhatsAppBuy(item.name, item.price)}
                    className="w-full py-2 sm:py-2.5 px-3 bg-stone-900 hover:bg-teal-700 text-white text-[9px] sm:text-[10px] font-bold tracking-widest uppercase transition-all rounded-xs flex items-center justify-center gap-1.5 mt-auto shadow-xs"
                  >
                    <MessageCircle className="w-3 h-3" />
                    <span>ORDER NOW</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
