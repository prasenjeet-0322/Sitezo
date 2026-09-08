import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantE({ data = {}, themeColor }) {
  const products = data.products || [
    { name: 'Aesthetic Chair', price: '₹8,999', description: 'Sculptural seating for modern homes.', image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80' },
    { name: 'Minimal Lamp', price: '₹2,499', description: 'Ambient lighting reimagined.', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e9d15?auto=format&fit=crop&w=800&q=80' },
    { name: 'Ceramic Vase', price: '₹1,200', description: 'Handcrafted perfection.', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80' },
    { name: 'Wool Throw', price: '₹1,800', description: 'Warmth meets design.', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?auto=format&fit=crop&w=800&q=80' }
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
    <section className="py-16 bg-[#0a0a0a] text-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-4xl font-serif italic font-light tracking-wide mb-6"
          >
            The Collection
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-24 h-[1px] mx-auto"
            style={{ backgroundColor: themeColor }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-16">
          
          {products.map((product, index) => {
            // Asymmetrical logic: 
            // 1st item: large, spans 7 cols
            // 2nd item: small, spans 5 cols, pushed down
            // 3rd item: small, spans 5 cols
            // 4th item: large, spans 7 cols, pushed down
            
            let colSpanClass = "lg:col-span-6"; // Fallback
            let extraClass = "";
            let imgHeight = "h-[400px]";

            if (index % 4 === 0) {
              colSpanClass = "lg:col-span-7";
              imgHeight = "h-[500px] lg:h-[700px]";
            } else if (index % 4 === 1) {
              colSpanClass = "lg:col-span-5";
              extraClass = "lg:mt-32";
              imgHeight = "h-[400px] lg:h-[500px]";
            } else if (index % 4 === 2) {
              colSpanClass = "lg:col-span-5";
              imgHeight = "h-[400px] lg:h-[500px]";
            } else if (index % 4 === 3) {
              colSpanClass = "lg:col-span-7";
              extraClass = "lg:mt-32";
              imgHeight = "h-[500px] lg:h-[700px]";
            }

            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index % 2 === 0 ? 0 : 0.2 }}
                className={`group cursor-pointer ${colSpanClass} ${extraClass}`}
              >
                <div className={`w-full overflow-hidden mb-6 relative ${imgHeight}`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
                  />
                  <div className="absolute bottom-0 left-0 w-full p-6 z-20 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                    <button 
                      onClick={() => handleBuy(product)}
                      className="px-6 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all flex items-center gap-1.5 shadow-lg"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{product.buttonText || data.buttonText || 'Order via WhatsApp'}</span>
                    </button>
                  </div>
                </div>
                
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-light tracking-wide text-white mb-2 group-hover:text-gray-300 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500 font-light">{product.description}</p>
                  </div>
                  <span className="text-lg text-white font-serif">{product.price}</span>
                </div>
              </motion.div>
            );
          })}
          
        </div>
      </div>
    </section>
  );
}
