"use client";
import { motion } from 'framer-motion';

export default function ProductsVariantA({ data, themeColor }) {
  const products = data.products || [];
  if (!products.length) return null;
  return (
    <section className="py-24 bg-white" id="products">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-slate-900 text-center mb-4">Featured Products</h2>
        <div className="w-16 h-1 mx-auto mb-16" style={{ backgroundColor: themeColor }} />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((p, i) => (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} key={i} className="group relative rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all">
              <div className="aspect-square bg-slate-200 overflow-hidden relative">
                <img src={p.image || 'https://via.placeholder.com/400'} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-black shadow-lg" style={{ color: themeColor }}>{p.price}</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{p.name}</h3>
                <p className="text-slate-600 text-sm mb-6">{p.description}</p>
                <button className="w-full py-3 rounded-xl font-bold text-white transition-colors hover:opacity-90 shadow-md" style={{ backgroundColor: themeColor }}>
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}