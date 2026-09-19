import { motion } from 'framer-motion';
import { getWhatsAppOrderUrl } from '../../../lib/whatsapp';

export default function ProductsVariantC({ data = {}, themeColor }) {
  const products = data.products || [
    { name: 'Ceramic Pour Over', description: 'Artisan crafted coffee dripper for the perfect morning ritual.', price: '₹450', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80' },
    { name: 'Linen Throw Blanket', description: 'Woven from 100% organic French linen.', price: '₹1,200', image: 'https://images.unsplash.com/photo-1580196969807-cc6de06c05be?auto=format&fit=crop&w=800&q=80' }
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
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-4xl lg:text-5xl font-serif font-light tracking-tight text-slate-900"
          >
            The Collection
          </motion.h2>
        </div>

        <div className="space-y-32">
          {products.slice(0, 2).map((product, idx) => {
            const isReverse = idx % 2 !== 0;
            return (
              <div key={idx} className={`flex flex-col ${isReverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 lg:gap-16`}>
                
                {/* Image */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="w-full md:w-1/2 relative"
                >
                  <div className="relative aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl z-10 group">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
                    />
                  </div>
                  {/* Decorative backdrop offset */}
                  <div 
                    className={`absolute inset-0 border border-slate-200 rounded-[2rem] z-0 ${isReverse ? '-translate-x-8 translate-y-8' : 'translate-x-8 translate-y-8'}`}
                  />
                </motion.div>

                {/* Text */}
                <motion.div 
                  initial={{ opacity: 0, x: isReverse ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  className="w-full md:w-1/2 flex flex-col justify-center"
                >
                  <span className="text-sm font-bold uppercase tracking-[0.2em] mb-6" style={{ color: themeColor }}>
                    Exclusive
                  </span>
                  <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6 leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-lg md:text-xl text-slate-500 font-light mb-12 leading-relaxed max-w-lg">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center gap-8">
                    <span className="text-3xl font-light text-slate-900">{product.price}</span>
                    <button 
                      onClick={() => handleBuy(product)}
                      className="px-8 py-4 bg-slate-900 text-white font-medium text-sm rounded-full hover:bg-emerald-600 transition-colors shadow-lg flex items-center gap-2"
                    >
                      {product.buttonText || data.buttonText || 'Order via WhatsApp'}
                    </button>
                  </div>
                </motion.div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}