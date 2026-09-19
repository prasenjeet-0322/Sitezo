import { motion } from 'framer-motion';
import { ShoppingBag, MessageCircle } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantA({ data = {}, themeColor }) {
  const products = data.products || [
    { name: 'Classic Chronograph', description: 'Timeless design with modern precision.', price: '₹299', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80' },
    { name: 'Minimalist Cuff', description: 'Elegant simplicity for everyday wear.', price: '₹120', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80' },
    { name: 'Leather Satchel', description: 'Hand-crafted premium Italian leather.', price: '₹450', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80' },
    { name: 'Aviator Sunglasses', description: 'Polarized lenses with titanium frame.', price: '₹180', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80' }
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
    <section className="py-16 md:py-24 bg-slate-50 relative overflow-hidden text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-slate-200 pb-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
              Featured <span style={{ color: themeColor }}>Collection.</span>
            </h2>
            <p className="text-slate-500 font-light text-lg">
              Explore our most popular and meticulously crafted items.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a href="#" className="font-bold text-sm tracking-widest uppercase hover:underline underline-offset-8 transition-all" style={{ color: themeColor }}>
              View All Shop →
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative w-full aspect-[4/5] bg-slate-200 rounded-3xl overflow-hidden mb-4 md:mb-6 shadow-sm group-hover:shadow-2xl transition-all duration-500">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                
                {/* Overlay & Order via WhatsApp — desktop hover */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="hidden sm:block absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button 
                    onClick={() => handleBuy(product)}
                    className="w-full py-4 bg-white/95 backdrop-blur-md rounded-2xl flex items-center justify-center gap-2 text-slate-900 font-bold hover:bg-emerald-600 hover:text-white transition-all shadow-md active:scale-95"
                  >
                    <MessageCircle className="w-5 h-5 text-emerald-600 group-hover:text-white" />
                    {product.buttonText || data.buttonText || 'Order on WhatsApp'}
                  </button>
                </div>
              </div>

              <div className="flex flex-col flex-grow px-1 sm:px-2">
                <div className="flex justify-between items-start mb-2 gap-3">
                  <h3 className="text-base md:text-lg font-bold leading-tight group-hover:text-slate-600 transition-colors">
                    {product.name}
                  </h3>
                  <span className="font-bold whitespace-nowrap text-sm md:text-base" style={{ color: themeColor }}>
                    {product.price}
                  </span>
                </div>
                <p className="text-slate-500 text-sm font-light leading-relaxed mb-3">
                  {product.description}
                </p>
                {/* Mobile-only always-visible order button */}
                <button 
                  onClick={() => handleBuy(product)}
                  className="sm:hidden mt-auto w-full py-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-center gap-2 text-emerald-700 font-bold text-sm active:scale-95 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  {product.buttonText || data.buttonText || 'Order on WhatsApp'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}