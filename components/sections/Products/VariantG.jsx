import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantG({ data = {}, themeColor }) {
  const products = data.products || [
    { name: 'Nike Airforce 1 Premium', description: 'Step back into classic hoops style with a durable leather.', price: '₹4,999', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80' },
    { name: 'Urban Run x20', description: 'Lightweight mesh top designed for maximum breathability.', price: '₹2,899', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80' },
    { name: 'Air Jordan Retro', description: 'Iconic design with premium materials for everyday wear.', price: '₹7,499', image: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=600&q=80' },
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
    <section className="py-20 bg-slate-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
            {data.heading || 'Featured Drops'}
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            {data.subheading || 'Discover the latest additions to our premium collection.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-[2rem] p-4 shadow-xl shadow-slate-200/50 flex flex-col group border border-slate-100 hover:border-slate-300 transition-colors"
            >
              
              {/* Top Image Area */}
              <div className="relative w-full h-[300px] rounded-[1.5rem] overflow-hidden mb-6">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlays */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-[10px] font-bold text-white uppercase tracking-wider">
                    Best Seller
                  </span>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <span className="font-black text-[10px] tracking-tighter italic">LOGO</span>
                </div>
                
                {/* Fake Carousel Dots */}
                <div className="absolute bottom-4 left-0 w-full flex justify-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <div className="w-2 h-2 rounded-full bg-white/50"></div>
                  <div className="w-2 h-2 rounded-full bg-white/50"></div>
                  <div className="w-2 h-2 rounded-full bg-white/50"></div>
                </div>
              </div>

              {/* Content */}
              <div className="px-2 flex-grow flex flex-col">
                <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">
                  {product.name}
                </h3>
                <p className="text-xs font-bold text-slate-400 mb-3">
                  Own the style
                </p>
                <p className="text-sm text-slate-500 mb-6 flex-grow leading-relaxed">
                  {product.description}
                </p>

                {/* Bottom Action Bar */}
                <div className="flex items-center justify-between mt-auto">
                  <div className="px-5 py-3 bg-slate-100 rounded-full text-base font-black text-slate-900">
                    {product.price}
                  </div>
                  
                  <button 
                    onClick={() => handleBuy(product)}
                    className="px-5 py-3 bg-slate-900 hover:bg-emerald-600 text-white rounded-full font-bold text-sm flex items-center gap-2 transition-all hover:scale-105 shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400 group-hover:text-white" />
                    <span>{product.buttonText || data.buttonText || 'Order'}</span>
                    <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                      <ArrowUpRight className="w-3 h-3 stroke-[3]" />
                    </span>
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
