"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, Star, ShoppingBag, MessageCircle, ShieldCheck, 
  Truck, RefreshCw, ChevronDown, ChevronUp, Share2, 
  Sparkles, Check, ArrowRight, CheckCircle, Award
} from 'lucide-react';

export default function ProductDetailVariantA({ data = {}, themeColor }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedMetal, setSelectedMetal] = useState('gold');
  const [selectedSize, setSelectedSize] = useState('16');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [wishlisted, setWishlisted] = useState(false);
  const [notification, setNotification] = useState(null);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const showMetalSelector = data.show_metal_selector !== false;
  const showSizeSelector = data.show_size_selector !== false;
  const showRatings = data.show_ratings !== false;
  const showCartButton = data.show_cart_button !== false;
  const showWhatsappButton = data.show_whatsapp_button !== false;
  const showTrustBadges = data.show_trust_badges !== false;
  const showAccordions = data.show_accordions !== false;
  const showRelatedProducts = data.show_related_products !== false;
  const showDiscountBadge = data.show_discount_badge !== false;

  const rawMetals = Array.isArray(data.metals_list)
    ? data.metals_list
    : (typeof data.metals_list === 'string'
      ? data.metals_list.split(',').map(s => s.trim()).filter(Boolean)
      : (data.metals || ['22KT Gold Polish', '92.5 Sterling Silver', 'Rose Gold Finish']));
  
  const parsedMetals = rawMetals.map((m, i) => typeof m === 'string' ? { id: `m_${i}`, name: m } : m);

  const rawSizes = Array.isArray(data.sizes_list)
    ? data.sizes_list
    : (typeof data.sizes_list === 'string'
      ? data.sizes_list.split(',').map(s => s.trim()).filter(Boolean)
      : (data.sizes || ['14 inch (Choker)', '16 inch (Standard)', '18 inch (Princess)', '20 inch (Matinee)']));

  const product = {
    name: data.product_name || data.name || "Lumina Solitaire Gemstone Pendant",
    subtitle: data.subtitle || data.tagline || "HANDCRAFTED HERITAGE PIECE IN 92.5 STERLING SILVER",
    price: data.price || "₹4,800",
    originalPrice: data.originalPrice || "₹6,200",
    rating: data.rating || 4.9,
    reviewsCount: data.reviewsCount || 142,
    sku: data.sku || "LUM-PD-2026",
    inStock: data.inStock !== false,
    images: data.images || [
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80"
    ],
    metals: parsedMetals,
    sizes: rawSizes,
    description: data.description || "An heirloom-grade masterpiece designed with hand-cut faceted emerald and brilliant-cut moissanites encased in hallmarked 92.5 sterling silver. Handcrafted by master artisans with over 40 hours of meticulous filigree craftsmanship.",
    specifications: data.specifications || [
      { label: "Metal", value: "92.5 Sterling Silver (Hallmarked)" },
      { label: "Plating", value: "Micron Heavy 22KT Gold Polish (Anti-Tarnish)" },
      { label: "Gemstone", value: "Hand-Cut Hydrothermal Emerald & Moissanite" },
      { label: "Weight", value: "14.8 grams" },
      { label: "Closure", value: "Adjustable S-Hook with 2-inch extender chain" },
      { label: "Packaging", value: "Signature Velvet Box with Authenticity Certificate" }
    ]
  };

  const relatedProducts = data.relatedProducts || [
    {
      id: 1,
      name: "Gulabo Carved Coral Jhumkas",
      price: "₹4,200",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      name: "Noor Turquoise Filigree Kada",
      price: "₹8,500",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      name: "Panna Emerald Gemstone Bangle",
      price: "₹7,200",
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 4,
      name: "Eternity Diamond Solitaire Ring",
      price: "₹3,900",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80"
    }
  ];

  const handleWhatsAppBuy = () => {
    const metalObj = product.metals.find(m => m.id === selectedMetal);
    let messageText = `Hi! I would like to purchase the ${product.name}.\n\n• Price: ${product.price}\n`;
    if (showMetalSelector && product.metals.length > 0) {
      messageText += `• Metal Finish: ${metalObj ? metalObj.name : selectedMetal}\n`;
    }
    if (showSizeSelector && product.sizes.length > 0) {
      messageText += `• Size: ${selectedSize}\n`;
    }
    messageText += `• Quantity: ${quantity}\n\nPlease confirm availability and dispatch timeline.`;
    const message = encodeURIComponent(messageText);
    const waNumber = data.whatsapp_number || "919876543210";
    window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank');
  };

  return (
    <section className="py-8 sm:py-14 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[11px] text-stone-400 uppercase tracking-wider mb-6 sm:mb-8">
          <a href="?pageId=home" className="hover:text-stone-900 transition-colors">Home</a>
          <span>/</span>
          <a href="?pageId=shop" className="hover:text-stone-900 transition-colors">Shop</a>
          <span>/</span>
          <a href="?pageId=collections" className="hover:text-stone-900 transition-colors">Fine Jewellery</a>
          <span>/</span>
          <span className="text-stone-800 font-medium truncate">{product.name}</span>
        </nav>

        {/* 2-Column Product Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left: Gallery & Zoom Showcase */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto max-h-[550px] pb-2 sm:pb-0 custom-scrollbar flex-shrink-0">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-20 sm:w-20 sm:h-24 rounded-sm overflow-hidden border-2 transition-all flex-shrink-0 ${selectedImage === idx ? 'border-teal-600 scale-102 shadow-sm' : 'border-stone-200 opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Stage Display */}
            <div className="relative flex-grow aspect-[4/5] bg-[#FAF8F5] rounded-sm overflow-hidden border border-stone-200 shadow-xs group">
              <span className="absolute top-3 left-3 z-10 text-[9px] font-bold text-white px-2.5 py-1 rounded-xs uppercase tracking-widest bg-stone-900">
                BESTSELLER
              </span>
              
              <button
                onClick={() => {
                  setWishlisted(!wishlisted);
                  showNotification(wishlisted ? "Removed from Wishlist" : "Saved to Wishlist!");
                }}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-stone-600 hover:text-red-500 shadow-md transition-all"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-red-500 text-red-500' : ''}`} />
              </button>

              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>

          </div>

          {/* Right: Product Buy Box & Details */}
          <div className="lg:col-span-5 flex flex-col">
            
            {/* Subtitle / Tag */}
            <span className="text-[10px] font-bold tracking-[0.25em] text-teal-700 uppercase mb-1.5 block">
              {product.subtitle}
            </span>

            {/* Title */}
            <h1 
              className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 tracking-tight mb-3"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {product.name}
            </h1>

            {/* Rating & Reviews */}
            {showRatings && (
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-stone-100">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-stone-800">{product.rating}</span>
                <span className="text-xs text-stone-400">({product.reviewsCount} verified reviews)</span>
                <span className="text-xs text-stone-300">|</span>
                <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                  <Check className="w-3 h-3" /> In Stock
                </span>
              </div>
            )}

            {/* Pricing */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl sm:text-3xl font-bold text-stone-900">
                {product.price}
              </span>
              {product.originalPrice && (
                <span className="text-base text-stone-400 line-through">
                  {product.originalPrice}
                </span>
              )}
              {data.discount_tag && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-xs">
                  {data.discount_tag}
                </span>
              )}
              <span className="text-[10px] text-stone-400 block sm:inline mt-1">Inclusive of all taxes</span>
            </div>

            {/* Metal Finish Option Selector */}
            {showMetalSelector && product.metals.length > 0 && (
              <div className="mb-5">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[11px] font-bold tracking-wider text-stone-800 uppercase">
                    Metal Finish: <span className="text-teal-700">{product.metals.find(m => m.id === selectedMetal)?.name || product.metals[0]?.name}</span>
                  </label>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {product.metals.map((metal) => (
                    <button
                      key={metal.id}
                      onClick={() => setSelectedMetal(metal.id)}
                      className={`py-2 px-2 text-[11px] font-bold tracking-wider uppercase rounded-xs border transition-all text-center ${selectedMetal === metal.id ? 'border-teal-600 bg-teal-50/50 text-teal-800 shadow-xs' : 'border-stone-200 text-stone-600 hover:border-stone-400'}`}
                    >
                      {metal.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size / Chain Length Selector */}
            {showSizeSelector && product.sizes.length > 0 && (
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[11px] font-bold tracking-wider text-stone-800 uppercase">
                    {data.sizes_label || "Length / Size:"}
                  </label>
                  <button onClick={() => showNotification("Standard size fits comfortably with extender.")} className="text-[10px] text-teal-700 font-medium underline">
                    Size Guide
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-2 px-3 text-[11px] font-medium rounded-xs border transition-all text-left truncate ${selectedSize === size ? 'border-teal-600 bg-teal-50/50 text-teal-800 font-bold' : 'border-stone-200 text-stone-600 hover:border-stone-400'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector + Actions */}
            <div className="space-y-3 mb-8">
              
              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-stone-200 rounded-xs h-12 bg-stone-50">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 text-stone-500 hover:text-stone-900 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-stone-900">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 text-stone-500 hover:text-stone-900 transition-colors"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag */}
                {showCartButton && (
                  <a
                    href="?pageId=cart"
                    className="flex-grow h-12 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs tracking-[0.2em] uppercase rounded-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>ADD TO SHOPPING BAG</span>
                  </a>
                )}
              </div>

              {/* Instant WhatsApp Order CTA */}
              {showWhatsappButton && (
                <button
                  onClick={handleWhatsAppBuy}
                  className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs tracking-[0.18em] uppercase rounded-xs flex items-center justify-center gap-2 shadow-md transition-all hover:scale-101"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>BUY VIA WHATSAPP CONCIERGE</span>
                </button>
              )}
            </div>

            {/* Trust Assurance Grid */}
            {showTrustBadges && (
              <div className="grid grid-cols-2 gap-3 py-4 border-y border-stone-100 text-[11px] text-stone-600 mb-6">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>Free Express Shipping (2-4 Days)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>100% BIS Hallmarked Silver</span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>7-Day Easy Exchange</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>Lifetime Polishing Warranty</span>
                </div>
              </div>
            )}

            {/* Accordion Info Tabs */}
            {showAccordions && (
              <div className="space-y-2 text-xs">
                
                {/* Tab 1: Details */}
                <div className="border border-stone-200 rounded-xs overflow-hidden">
                  <button
                    onClick={() => setActiveTab(activeTab === 'details' ? '' : 'details')}
                    className="w-full p-3.5 bg-stone-50/60 font-bold uppercase tracking-wider text-stone-900 flex items-center justify-between"
                  >
                    <span>Product Details & Craftsmanship</span>
                    {activeTab === 'details' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {activeTab === 'details' && (
                    <div className="p-4 bg-white space-y-3 text-stone-600 leading-relaxed border-t border-stone-100">
                      <p>{product.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-[11px]">
                        {product.specifications.map((spec, i) => (
                          <div key={i} className="flex justify-between py-1 border-b border-stone-50">
                            <span className="font-bold text-stone-700">{spec.label}:</span>
                            <span className="text-stone-500">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Tab 2: Shipping */}
                <div className="border border-stone-200 rounded-xs overflow-hidden">
                  <button
                    onClick={() => setActiveTab(activeTab === 'shipping' ? '' : 'shipping')}
                    className="w-full p-3.5 bg-stone-50/60 font-bold uppercase tracking-wider text-stone-900 flex items-center justify-between"
                  >
                    <span>Shipping & Luxury Gifting Packaging</span>
                    {activeTab === 'shipping' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {activeTab === 'shipping' && (
                    <div className="p-4 bg-white text-stone-600 space-y-2 border-t border-stone-100 leading-relaxed">
                      <p>• Complimentary tamper-proof luxury packaging with branded jewelry velvet box, authenticity certificate, and gift bag.</p>
                      <p>• Dispatched within 24 hours with live express courier tracking link sent via WhatsApp & SMS.</p>
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>

        </div>

        {/* You May Also Like Section */}
        {showRelatedProducts && (
          <div className="mt-20 pt-12 border-t border-stone-200">
            <div className="text-center mb-10">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-teal-700 block mb-1">
                COMPLETE THE LOOK
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                You May Also Adore
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
              {relatedProducts.map((item) => (
                <a 
                  key={item.id} 
                  href="?pageId=product-detail"
                  className="group bg-white rounded-xs border border-stone-200 overflow-hidden flex flex-col hover:shadow-md transition-all"
                >
                  <div className="relative aspect-[4/5] bg-stone-100 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-3 sm:p-4 text-center flex flex-col flex-grow">
                    <h3 className="font-serif text-xs sm:text-sm font-semibold text-stone-900 mb-1 line-clamp-1">
                      {item.name}
                    </h3>
                    <div className="text-xs sm:text-sm font-bold text-stone-900 mb-3">
                      {item.price}
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-teal-700 group-hover:underline mt-auto">
                      VIEW DETAILS →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Toast Notification */}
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
