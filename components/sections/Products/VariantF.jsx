import { motion } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantF({ data = {}, themeColor }) {
  const products = data.products || [
    { name: 'Diamond Floral Pendant', description: '18kt White Gold, 0.5ct Diamonds', price: '₹45,990', image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80' },
    { name: 'Classic Solitaire Ring', description: '18kt Yellow Gold, 1ct Solitaire', price: '₹38,990', image: 'https://images.unsplash.com/photo-1605100804763-247f6612719c?auto=format&fit=crop&w=600&q=80' },
    { name: 'Gold & Diamond Bangles', description: '22kt Gold, Handcrafted', price: '₹1,25,990', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80' },
    { name: 'Pear Drop Earrings', description: '18kt Rose Gold, Emeralds', price: '₹56,990', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80' }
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

  return (
    <section className="py-20 bg-[#FAF9F6] text-slate-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest uppercase mb-2 block" style={{ color: themeColor }}>
            {data.subheading || 'Our Bestsellers'}
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-6">
            {data.heading || 'Featured Collection'}
          </h2>
          <div className="w-12 h-0.5 mx-auto" style={{ backgroundColor: themeColor }} />
        </div>

        {/* 4-Column Luxury Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group bg-white border border-slate-100 hover:border-slate-200 transition-colors p-4 rounded-sm flex flex-col"
            >
              {/* Product Image Area */}
              <div className="relative aspect-square bg-[#F8F8F8] mb-4 overflow-hidden rounded-sm group-hover:bg-[#F2F2F2] transition-colors">
                {/* Wishlist Heart */}
                <button className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-slate-300 hover:text-red-500 transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
                
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain p-4 mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Product Details */}
              <div className="flex flex-col flex-grow text-center relative pb-10">
                <h3 className="text-sm font-bold text-slate-900 mb-1 leading-tight">
                  {product.name}
                </h3>
                {product.description && (
                  <p className="text-xs text-slate-500 font-light mb-2">
                    {product.description}
                  </p>
                )}
                <div className="text-sm font-bold mt-auto" style={{ color: themeColor }}>
                  {product.price}
                </div>
                
                <button 
                  onClick={() => handleBuy(product)}
                  className="flex-1 w-full py-2.5 text-white text-xs font-bold tracking-widest uppercase hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 shadow-sm" 
                  style={{ backgroundColor: themeColor }}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{product.buttonText || data.buttonText || 'Order on WhatsApp'}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="inline-flex items-center text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-opacity" style={{ color: themeColor }}>
            View All Products &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}
