"use client";
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, SlidersHorizontal, ChevronDown, Check, MessageCircle, LayoutGrid, Grid2X2, Sparkles, X, CheckCircle } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantL({ data = {}, themeColor }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSort, setSelectedSort] = useState('featured');
  const [availabilityFilter, setAvailabilityFilter] = useState('all'); // 'all' | 'in_stock'
  const [gridCols, setGridCols] = useState(4); // 4 or 2
  const [likedMap, setLikedMap] = useState({});
  const [notification, setNotification] = useState(null);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const toggleLike = (id, e) => {
    e.stopPropagation();
    setLikedMap(prev => ({ ...prev, [id]: !prev[id] }));
    showNotification(likedMap[id] ? "Removed from Wishlist" : "Added to Wishlist");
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

  const primaryColor = themeColor || '#8B5CF6';

  // 1. Categories for the circular story bar
  const defaultCategories = [
    { id: 'all', name: 'All Items', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=200&q=80' },
    { id: 'rings', name: 'Rings', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=200&q=80' },
    { id: 'necklaces', name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=200&q=80' },
    { id: 'bracelets', name: 'Bracelets', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=200&q=80' },
    { id: 'anklets', name: 'Anklets', image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=200&q=80' },
    { id: 'zodiac', name: 'Zodiac', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=200&q=80' },
    { id: 'trees', name: 'Gem Trees', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80' },
    { id: 'coasters', name: 'Coasters', image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=200&q=80' },
    { id: 'decor', name: 'Frames', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=200&q=80' },
    { id: 'combos', name: 'Combos', image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=200&q=80' },
    { id: 'charms', name: 'Charms', image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=200&q=80' },
  ];

  // 2. Comprehensive Product Catalog
  const defaultProducts = [
    {
      id: 1,
      name: "Amethyst Silver Wire Chain",
      category: "necklaces",
      price: "Rs. 1,450.00",
      numericPrice: 1450,
      inStock: true,
      tag: "BESTSELLER",
      image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      name: "Natural Fluorite Statement Ring",
      category: "rings",
      price: "Rs. 950.00",
      numericPrice: 950,
      inStock: true,
      tag: "NEW",
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      name: "Magnetic Hematite Energy Bracelet",
      category: "bracelets",
      price: "Rs. 650.00",
      numericPrice: 650,
      inStock: true,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      name: "Zodiac Manifestation Citrine Bracelet",
      category: "zodiac",
      price: "Rs. 1,200.00",
      numericPrice: 1200,
      inStock: true,
      tag: "POPULAR",
      image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      name: "Raw Amethyst Beaded Choker",
      category: "necklaces",
      price: "Rs. 1,650.00",
      numericPrice: 1650,
      inStock: true,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 6,
      name: "Rose Quartz Crystal Bonsai Tree",
      category: "trees",
      price: "Rs. 1,850.00",
      numericPrice: 1850,
      inStock: true,
      tag: "LIMITED",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 7,
      name: "Amazonite Silver Bead Anklet",
      category: "anklets",
      price: "Rs. 750.00",
      numericPrice: 750,
      inStock: true,
      image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 8,
      name: "Indigo Blue Agate Coaster Set (Pair)",
      category: "coasters",
      price: "Rs. 1,350.00",
      numericPrice: 1350,
      inStock: true,
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 9,
      name: "Gratitude Oak Tree Botanical Frame",
      category: "decor",
      price: "Rs. 1,100.00",
      numericPrice: 1100,
      inStock: true,
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 10,
      name: "Rhodonite Love & Healing Bracelet",
      category: "bracelets",
      price: "Rs. 850.00",
      numericPrice: 850,
      inStock: true,
      image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 11,
      name: "Moss Agate Earth Connection Bracelet",
      category: "bracelets",
      price: "Rs. 890.00",
      numericPrice: 890,
      inStock: true,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 12,
      name: "Snowflake Obsidian Protection Bangle",
      category: "bracelets",
      price: "Rs. 920.00",
      numericPrice: 920,
      inStock: false,
      tag: "SOLD OUT",
      image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 13,
      name: "7 Chakra Balance Gemstone Bracelet",
      category: "bracelets",
      price: "Rs. 1,250.00",
      numericPrice: 1250,
      inStock: true,
      tag: "POPULAR",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 14,
      name: "Tiger Eye Courage & Vitality Bracelet",
      category: "bracelets",
      price: "Rs. 780.00",
      numericPrice: 780,
      inStock: true,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 15,
      name: "White Chalcedony Glow Necklace",
      category: "necklaces",
      price: "Rs. 1,800.00",
      numericPrice: 1800,
      inStock: true,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 16,
      name: "Rose Quartz Solitaire Silk Ring",
      category: "rings",
      price: "Rs. 750.00",
      numericPrice: 750,
      inStock: true,
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 17,
      name: "Natural Green Jade Oval Ring",
      category: "rings",
      price: "Rs. 950.00",
      numericPrice: 950,
      inStock: true,
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 18,
      name: "Yellow Citrine Prosperity Ring",
      category: "rings",
      price: "Rs. 1,150.00",
      numericPrice: 1150,
      inStock: true,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 19,
      name: "Smoky Quartz Grounding Ring",
      category: "rings",
      price: "Rs. 890.00",
      numericPrice: 890,
      inStock: true,
      image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 20,
      name: "Aura Opalite Silver Beaded Chain",
      category: "necklaces",
      price: "Rs. 1,550.00",
      numericPrice: 1550,
      inStock: true,
      image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const categories = data.categories || defaultCategories;
  const rawProducts = data.products || defaultProducts;

  const parseNumericPrice = (item) => {
    if (typeof item.numericPrice === 'number') return item.numericPrice;
    if (typeof item.price === 'number') return item.price;
    if (!item.price) return 0;
    const num = parseFloat(String(item.price).replace(/[^0-9.]/g, ''));
    return isNaN(num) ? 0 : num;
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = rawProducts.filter(item => {
      if (activeCategory && activeCategory !== 'all') {
        const itemCat = String(item.category || '').toLowerCase().trim();
        const activeCat = String(activeCategory).toLowerCase().trim();
        if (itemCat !== activeCat) return false;
      }
      if (availabilityFilter === 'in_stock' && item.inStock === false) return false;
      return true;
    });

    if (selectedSort === 'price_asc') {
      result.sort((a, b) => parseNumericPrice(a) - parseNumericPrice(b));
    } else if (selectedSort === 'price_desc') {
      result.sort((a, b) => parseNumericPrice(b) - parseNumericPrice(a));
    } else if (selectedSort === 'name_asc') {
      result.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }
    return result;
  }, [rawProducts, activeCategory, availabilityFilter, selectedSort]);

  return (
    <section className="py-6 sm:py-10 bg-white relative">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* 1. Horizontal Circular Category Stories Bar */}
        <div className="w-full mb-8 overflow-x-auto custom-scrollbar pb-2">
          <div className="flex items-center gap-4 sm:gap-6 min-w-max px-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer focus:outline-none transition-transform active:scale-95"
                >
                  {/* Circle Image Frame with Active Ring */}
                  <div className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full p-0.5 transition-all duration-300 ${isActive ? 'ring-2 ring-purple-600 ring-offset-2 scale-105' : 'border border-stone-200 group-hover:border-stone-400'}`}>
                    <img
                      src={cat.image || 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=200&q=80'}
                      alt={cat.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=200&q=80";
                      }}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  {/* Category Name */}
                  <span className={`text-[10px] sm:text-[11px] tracking-wider uppercase font-medium transition-colors ${isActive ? 'text-purple-700 font-bold' : 'text-stone-600 group-hover:text-stone-900'}`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Filter & Sort Utility Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-stone-100 mb-6 text-xs text-stone-700">
          
          {/* Left: Availability & Filter dropdowns */}
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-2">
              <span className="text-stone-400 text-[11px]">Availability:</span>
              <select
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                className="bg-transparent font-medium border-b border-stone-200 focus:outline-none cursor-pointer text-xs"
              >
                <option value="all">All Items</option>
                <option value="in_stock">In Stock</option>
              </select>
            </div>
          </div>

          {/* Right: Product Count, Sort & View Toggle */}
          <div className="flex items-center gap-4 sm:gap-6 ml-auto">
            <span className="text-stone-400 text-[11px] hidden sm:inline">
              {filteredProducts.length} products
            </span>

            <div className="flex items-center gap-2">
              <span className="text-stone-400 text-[11px]">Sort:</span>
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="bg-transparent font-medium border-b border-stone-200 focus:outline-none cursor-pointer text-xs"
              >
                <option value="featured">Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name_asc">Name: A to Z</option>
              </select>
            </div>

            {/* Desktop Grid Switcher */}
            <div className="hidden sm:flex items-center gap-1 border border-stone-200 p-0.5 rounded-sm">
              <button
                onClick={() => setGridCols(2)}
                className={`p-1 rounded-sm ${gridCols === 2 ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-stone-800'}`}
                title="2 Columns View"
              >
                <Grid2X2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-1 rounded-sm ${gridCols === 4 ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-stone-800'}`}
                title="4 Columns View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* 3. Direct High-Density Product Grid */}
        <div className={`grid grid-cols-2 ${gridCols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-2'} gap-2.5 sm:gap-5 lg:gap-6`}>
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="group bg-white rounded-sm border border-stone-100 flex flex-col hover:shadow-md transition-all duration-300"
            >
              {/* Product Image Frame */}
              <div className="relative aspect-square w-full bg-[#FAF7F2] overflow-hidden">
                {/* Badge (Sold out / Sale / Bestseller) */}
                {product.tag && (
                  <span className={`absolute top-2 left-2 z-10 text-[8px] sm:text-[9.5px] font-bold text-white px-2 py-0.5 rounded-xs uppercase tracking-wider ${product.tag === 'SOLD OUT' ? 'bg-stone-800' : 'bg-purple-600'}`}>
                    {product.tag}
                  </span>
                )}

                {/* Wishlist Heart */}
                <button
                  onClick={(e) => toggleLike(product.id, e)}
                  className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-stone-500 hover:text-red-500 hover:bg-white shadow-xs"
                  aria-label="Wishlist"
                >
                  <Heart className={`w-3.5 h-3.5 ${likedMap[product.id] ? 'fill-red-500 text-red-500' : ''}`} />
                </button>

                {/* Product Image */}
                <a href="?pageId=product-detail" className="block w-full h-full">
                  <img
                    src={product.image || 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80'}
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80";
                    }}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </a>
              </div>

              {/* Product Details */}
              <div className="p-2.5 sm:p-4 flex flex-col flex-grow">
                <a href="?pageId=product-detail">
                  <h3 className="text-[11px] sm:text-[13px] font-medium text-stone-800 group-hover:text-purple-700 transition-colors line-clamp-1 mb-1">
                    {product.name}
                  </h3>
                </a>

                <div className="text-[11px] sm:text-[13px] font-bold text-stone-900 mb-3">
                  {product.price}
                </div>

                {/* Action: Quick WhatsApp Order */}
                <button
                  onClick={() => handleWhatsAppBuy(product.name, product.price)}
                  disabled={!product.inStock && product.tag === 'SOLD OUT'}
                  className={`w-full py-2 px-2.5 text-[9px] sm:text-[10px] font-bold tracking-widest uppercase rounded-xs transition-all flex items-center justify-center gap-1.5 mt-auto ${!product.inStock && product.tag === 'SOLD OUT' ? 'bg-stone-100 text-stone-400 cursor-not-allowed' : 'bg-stone-900 hover:bg-purple-700 text-white shadow-xs active:scale-98'}`}
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>{!product.inStock && product.tag === 'SOLD OUT' ? 'SOLD OUT' : 'ORDER'}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] bg-stone-900 text-white px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-2 text-xs font-medium"
          >
            <CheckCircle className="w-4 h-4 text-purple-400" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
