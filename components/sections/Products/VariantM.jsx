"use client";
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Search, MessageCircle, CheckCircle, X } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantM({ data = {}, themeColor }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedMap, setLikedMap] = useState({});
  const [notification, setNotification] = useState(null);

  const primaryColor = themeColor || '#6366F1';

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const toggleLike = (id, e) => {
    e.stopPropagation();
    setLikedMap(prev => ({ ...prev, [id]: !prev[id] }));
    showNotification(likedMap[id] ? 'Removed from Wishlist' : 'Added to Wishlist ❤️');
  };

  const handleWhatsAppBuy = (name, price) => {
    const waNumber = data.whatsapp_number || data.whatsapp || '918445232346';
    const url = getWhatsAppOrderUrl(waNumber, {
      businessName: data.business_name || '',
      items: [{ name, price, quantity: 1 }],
      total: price,
    });
    if (url) window.open(url, '_blank');
  };

  // Default categories — generic for any store type
  const defaultCategories = [
    { id: 'all', name: 'All' },
    { id: 'featured', name: 'Featured' },
    { id: 'new', name: 'New Arrivals' },
    { id: 'bestseller', name: 'Best Sellers' },
    { id: 'sale', name: 'On Sale' },
  ];

  // Default products — generic placeholder items
  const defaultProducts = [
    { id: 1, name: 'Classic Leather Wallet', category: 'featured', price: 'Rs. 799', tag: 'BESTSELLER', inStock: true, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80' },
    { id: 2, name: 'Stainless Steel Water Bottle', category: 'new', price: 'Rs. 599', tag: 'NEW', inStock: true, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80' },
    { id: 3, name: 'Wooden Desk Organizer', category: 'featured', price: 'Rs. 1,299', tag: '', inStock: true, image: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&w=600&q=80' },
    { id: 4, name: 'Canvas Tote Bag', category: 'sale', price: 'Rs. 449', tag: 'SALE', inStock: true, image: 'https://images.unsplash.com/photo-1614179924047-e1ab49a0a0cf?auto=format&fit=crop&w=600&q=80' },
    { id: 5, name: 'Ceramic Coffee Mug Set', category: 'bestseller', price: 'Rs. 899', tag: 'BESTSELLER', inStock: true, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80' },
    { id: 6, name: 'Bamboo Phone Stand', category: 'new', price: 'Rs. 349', tag: 'NEW', inStock: true, image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=600&q=80' },
    { id: 7, name: 'Printed Notebook Set', category: 'featured', price: 'Rs. 549', tag: '', inStock: false, image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80' },
    { id: 8, name: 'Scented Soy Candle', category: 'sale', price: 'Rs. 649', tag: 'SALE', inStock: true, image: 'https://images.unsplash.com/photo-1608181831493-0b4ba5ab5126?auto=format&fit=crop&w=600&q=80' },
  ];

  const categories = data.categories || defaultCategories;
  const rawProducts = data.products || defaultProducts;

  const filteredProducts = useMemo(() => {
    let result = [...rawProducts];
    if (activeCategory !== 'all') {
      result = result.filter(p => {
        const cat = String(p.category || '').toLowerCase();
        const tag = String(p.tag || '').toLowerCase();
        const active = activeCategory.toLowerCase();
        return cat === active || tag.includes(active);
      });
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => (p.name || '').toLowerCase().includes(q));
    }
    return result;
  }, [rawProducts, activeCategory, searchQuery]);

  return (
    <section className="py-10 bg-gray-50 min-h-screen relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
            {data.heading || 'Our Products'}
          </h2>
          {data.tagline && (
            <p className="text-sm text-gray-500 tracking-widest uppercase">{data.tagline}</p>
          )}
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 transition"
            style={{ '--tw-ring-color': primaryColor + '40' }}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map(cat => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200"
                style={{
                  backgroundColor: isActive ? primaryColor : 'white',
                  color: isActive ? 'white' : '#6B7280',
                  borderColor: isActive ? primaryColor : '#E5E7EB',
                }}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Product Count */}
        <p className="text-xs text-gray-400 mb-4 text-center">
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </p>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-medium">No products found</p>
            <p className="text-sm mt-1">Try a different category or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id ?? i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="group bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative aspect-square bg-gray-100 overflow-hidden">
                  {product.tag && (
                    <span
                      className="absolute top-2 left-2 z-10 text-[9px] font-bold text-white px-2 py-0.5 rounded-full uppercase tracking-wide"
                      style={{ backgroundColor: product.tag === 'SALE' ? '#EF4444' : primaryColor }}
                    >
                      {product.tag}
                    </span>
                  )}
                  <button
                    onClick={(e) => toggleLike(product.id ?? i, e)}
                    className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
                    aria-label="Add to wishlist"
                  >
                    <Heart
                      className="w-3.5 h-3.5"
                      style={{ fill: likedMap[product.id ?? i] ? '#EF4444' : 'transparent', color: likedMap[product.id ?? i] ? '#EF4444' : '#9CA3AF' }}
                    />
                  </button>
                  <a href="?pageId=product-detail" className="block w-full h-full">
                    <img
                      src={product.image || 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=600&q=80'}
                      alt={product.name}
                      onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=600&q=80'; }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </a>
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest border border-gray-300 px-3 py-1 rounded-full bg-white">
                        Sold Out
                      </span>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="p-3 flex flex-col flex-grow">
                  <a href="?pageId=product-detail">
                    <h3 className="text-[12px] sm:text-[13px] font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors line-clamp-2 mb-1 leading-snug">
                      {product.name}
                    </h3>
                  </a>
                  <p className="text-sm font-bold text-gray-900 mb-3">
                    {product.price}
                  </p>
                  <button
                    onClick={() => handleWhatsAppBuy(product.name, product.price)}
                    disabled={product.inStock === false}
                    className="mt-auto w-full py-2 text-[10px] font-bold tracking-widest uppercase rounded-lg transition-all flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed text-white"
                    style={{ backgroundColor: product.inStock === false ? '#9CA3AF' : primaryColor }}
                  >
                    <MessageCircle className="w-3 h-3" />
                    {product.inStock === false ? 'Sold Out' : 'Order Now'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] bg-gray-900 text-white px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-2 text-xs font-medium whitespace-nowrap"
          >
            <CheckCircle className="w-4 h-4 text-green-400" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
