"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantD({ data = {}, themeColor }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const products = data.products || [
    { name: 'Signature Series X', price: '₹2,999', description: 'The ultimate expression of our craftsmanship.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80' },
    { name: 'Minimalist Edition Y', price: '₹1,499', description: 'Sleek, refined, and perfectly balanced.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' },
    { name: 'Core Essentials Z', price: '₹899', description: 'Everything you need, nothing you don\'t.', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80' }
  ];

  const handleBuy = (product) => {
    const waNumber = data.whatsapp_number || data.whatsapp || "918445232346";
    const url = getWhatsAppOrderUrl(waNumber, {
      businessName: data.business_name || "",
      items: [{ name: product.name, price: product.price, quantity: 1 }],
      total: product.price
    });
    if (url) {
      window.open(url, '_blank');
    }
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Featured Collection
            </h2>
            <p className="text-slate-500 font-light max-w-lg text-lg">
              Discover our most popular pieces, carefully curated for you.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors bg-white shadow-sm"
            >
              <ChevronLeft className="w-6 h-6 text-slate-600" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105 shadow-md"
              style={{ backgroundColor: themeColor }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="relative w-full h-[600px] flex items-center justify-center perspective-[1000px]">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100, scale: 0.9, rotateY: -10 }}
              animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, x: -100, scale: 0.9, rotateY: 10 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-full max-w-4xl h-[500px] bg-white rounded-3xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] overflow-hidden flex flex-col md:flex-row"
            >
              <div className="w-full md:w-1/2 h-64 md:h-full relative bg-slate-100">
                <img 
                  src={products[currentIndex].image} 
                  alt={products[currentIndex].name}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-multiply"
                />
              </div>
              
              <div className="w-full md:w-1/2 p-8 md:p-8 flex flex-col justify-center">
                <span 
                  className="text-xs font-bold tracking-[0.2em] uppercase mb-4"
                  style={{ color: themeColor }}
                >
                  Top Pick
                </span>
                <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 leading-tight">
                  {products[currentIndex].name}
                </h3>
                <p className="text-slate-500 font-light mb-8 leading-relaxed">
                  {products[currentIndex].description}
                </p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-3xl font-bold text-slate-900">{products[currentIndex].price}</span>
                  <button 
                    onClick={() => handleBuy(products[currentIndex])}
                    className="flex items-center gap-2 px-6 py-3 rounded-full text-white font-bold text-sm hover:scale-105 transition-transform shadow-lg"
                    style={{ backgroundColor: themeColor }}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{products[currentIndex].buttonText || data.buttonText || 'Order on WhatsApp'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
