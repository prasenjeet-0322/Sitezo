import { motion } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantH({ data = {}, themeColor }) {
  const products = data.products || [
    { name: 'Air Force 1 Low Supr...', description: 'Nike', price: '₹3,999', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80' },
    { name: 'Zoom Pegasus 38', description: 'Nike', price: '₹4,999', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80' },
    { name: 'Classic Leather Max', description: 'Reebok', price: '₹3,499', image: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=600&q=80' },
    { name: 'UltraBoost 21', description: 'Adidas', price: '₹6,499', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80' }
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
    <section className="py-24 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4">
            {data.heading || 'New Arrivals'}
          </h2>
          <div className="w-20 h-1.5 rounded-full" style={{ backgroundColor: themeColor || '#222' }} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#2A2A2A] rounded-[2rem] p-2 flex flex-col group relative overflow-hidden"
            >
              
              {/* Top Split Area (Light) */}
              <div className="bg-[#EBEBEB] w-full h-[260px] rounded-[1.5rem] relative flex items-center justify-center p-6">
                
                {/* Wishlist Button */}
                <button className="absolute top-4 right-4 w-10 h-10 bg-[#2A2A2A] hover:bg-black rounded-full flex items-center justify-center text-white transition-colors z-10 shadow-lg">
                  <Heart className="w-4 h-4" />
                </button>

                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-500 drop-shadow-xl"
                />
              </div>

              {/* Bottom Split Area (Dark) */}
              <div className="px-4 pt-6 pb-4 flex flex-col flex-grow">
                <h3 className="text-white font-medium text-base truncate mb-1">
                  {product.name}
                </h3>
                <p className="text-slate-400 text-sm mb-6">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-4xl font-bold text-white tracking-tighter">
                    {product.price}
                  </span>
                  
                  {/* Order via WhatsApp Button */}
                  <button 
                    onClick={() => handleBuy(product)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs transition-all shadow-lg active:scale-95 flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4 text-white" />
                    <span>{product.buttonText || data.buttonText || 'Order'}</span>
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
