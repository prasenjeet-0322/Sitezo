import { motion } from 'framer-motion';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantB({ data = {}, themeColor }) {
  const products = data.products || [
    { name: 'Obsidian Keyboard', description: 'Mechanical perfection for professionals.', price: '₹1,999', image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80' },
    { name: 'Stealth Mouse', description: 'Zero latency tracking.', price: '₹899', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80' },
    { name: 'Pro Display Monitor', description: 'True-color reproduction.', price: '₹8,999', image: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=800&q=80' }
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
    <section className="py-24 md:py-16 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
            New Arrivals
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full" style={{ backgroundColor: themeColor }} />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.slice(0, 3).map((product, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className="group relative rounded-[2rem] bg-[#0a0a0a] border border-white/5 overflow-hidden h-[600px] hover:border-white/20 transition-all duration-700 block"
            >
              {/* Image Section */}
              <div className="absolute top-0 left-0 w-full h-[66.666%] bg-black/50 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10" />
              </div>

              {/* Text Section */}
              <div className="absolute bottom-0 left-0 w-full h-[33.333%] z-20 flex flex-col p-8 justify-end">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:-translate-y-2 transition-transform duration-500">
                  {product.name}
                </h3>
                <p className="text-slate-400 text-sm font-light mb-6 opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500 delay-100">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between border-t border-white/10 pt-6">
                  <span className="text-xl font-bold text-white">{product.price}</span>
                  <button 
                    onClick={() => handleBuy(product)}
                    className="px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform"
                    style={{ backgroundColor: themeColor, color: '#fff' }}
                  >
                    {product.buttonText || data.buttonText || 'Order'}
                  </button>
                </div>
              </div>

              {/* Hover Glow */}
              <div 
                className="absolute -top-20 -left-20 w-64 h-64 blur-[100px] opacity-0 group-hover:opacity-20 pointer-events-none transition-opacity duration-1000 z-0"
                style={{ backgroundColor: themeColor }}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}