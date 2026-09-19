"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, RefreshCw, ShoppingBag, MessageCircle } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function CartVariantA({ data = {}, themeColor }) {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Gulabo Carved Coral Jhumkas",
      category: "EARRINGS",
      price: 4200,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=400&q=80",
      quantity: 1,
      metal: "92.5 Sterling Silver / 22KT Gold Polish"
    },
    {
      id: 2,
      name: "Noor Turquoise Filigree Kada",
      category: "BANGLES",
      price: 8500,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=400&q=80",
      quantity: 1,
      metal: "Hallmarked 92.5 Silver"
    }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  const updateQuantity = (id, delta) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);
  const discount = discountApplied ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const handleWhatsAppCheckout = () => {
    const waNumber = data.whatsapp_number || data.whatsapp || "918445232346";
    const orderItems = items.map(i => ({
      name: i.name,
      quantity: i.quantity,
      price: i.price,
      variant: i.metal || i.category
    }));

    const url = getWhatsAppOrderUrl(waNumber, {
      businessName: data.business_name || "",
      items: orderItems,
      total: total
    });

    if (url) {
      window.open(url, '_blank');
    }
  };

  const primaryColor = themeColor || '#20B2AA';

  return (
    <section className="py-14 sm:py-20 bg-[#FAF9F6] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="mb-10 text-center sm:text-left">
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase text-stone-400 block mb-1">
            SHOPPING BAG
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Your Selected Heirlooms ({items.length})
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="bg-white p-8 sm:p-12 md:p-20 text-center rounded-sm border border-stone-200 shadow-sm max-w-xl mx-auto">
            <ShoppingBag className="w-10 h-10 sm:w-12 sm:h-12 text-stone-300 mx-auto mb-4" />
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 mb-2">Your Shopping Bag is Empty</h3>
            <p className="text-xs text-stone-500 mb-6">Discover our royal handcrafted collections to add your dream pieces.</p>
            <a
              href="?pageId=shop"
              className="inline-block px-6 sm:px-8 py-3.5 bg-stone-900 text-white font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-stone-800 transition-colors"
            >
              EXPLORE COLLECTIONS
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Items List */}
            <div className="lg:col-span-8 bg-white rounded-sm border border-stone-200 p-4 sm:p-6 shadow-sm divide-y divide-stone-100">
              {items.map((item) => (
                <div key={item.id} className="py-6 first:pt-2 last:pb-2 flex flex-col sm:flex-row items-center gap-6">
                  {/* Image */}
                  <div className="w-24 h-28 sm:w-28 sm:h-32 bg-stone-100 rounded-sm overflow-hidden flex-shrink-0 border border-stone-200">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Info */}
                  <div className="flex-grow text-center sm:text-left">
                    <span className="text-[9px] font-bold tracking-widest text-teal-700 uppercase block mb-0.5">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-base font-bold text-stone-900 mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-stone-500 mb-3">{item.metal}</p>
                    
                    <div className="text-sm font-bold text-stone-900">
                      ₹{item.price.toLocaleString('en-IN')}
                    </div>
                  </div>

                  {/* Quantity Counter */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-stone-200 rounded-sm">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-50 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-stone-900">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-50 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-stone-400 hover:text-red-500 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4 bg-white rounded-sm border border-stone-200 p-6 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-6 pb-4 border-b border-stone-100" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Order Summary
              </h3>

              <div className="space-y-3 text-xs text-stone-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-stone-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Worldwide Express Shipping</span>
                  <span className="text-teal-700 font-bold uppercase">FREE</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>VIP Welcome Discount (10%)</span>
                    <span>-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-stone-900 pt-4 border-t border-stone-100">
                  <span>Estimated Total</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Promo Code Input */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter PROMO CODE (e.g. ROYAL10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-sm text-xs uppercase"
                  />
                  <button
                    onClick={() => {
                      if (promoCode.trim().toUpperCase() === 'ROYAL10') {
                        setDiscountApplied(true);
                      }
                    }}
                    className="px-4 py-2 bg-stone-900 text-white text-[10px] font-bold tracking-wider uppercase rounded-sm"
                  >
                    Apply
                  </button>
                </div>
                {discountApplied && (
                  <p className="text-[10px] text-emerald-600 mt-1 font-medium">✓ Promo code ROYAL10 applied successfully!</p>
                )}
              </div>

              {/* Checkout Button */}
              <div className="space-y-3">
                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs tracking-widest uppercase rounded-sm flex items-center justify-center gap-2 shadow-md transition-all hover:scale-102"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>CHECKOUT VIA WHATSAPP</span>
                </button>

                <a
                  href="?pageId=shop"
                  className="w-full py-3 px-4 border border-stone-200 hover:bg-stone-50 text-stone-700 font-bold text-[11px] tracking-wider uppercase rounded-sm flex items-center justify-center text-center transition-colors"
                >
                  CONTINUE SHOPPING
                </a>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 pt-6 border-t border-stone-100 space-y-2 text-[11px] text-stone-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  <span>100% Certified 92.5 Silver & Gold</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-teal-600" />
                  <span>Complimentary Insured Express Delivery</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
