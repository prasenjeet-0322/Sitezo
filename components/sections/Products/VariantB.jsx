"use client";
export default function ProductsVariantB({ data, themeColor }) {
  const products = data.products || [];
  if (!products.length) return null;
  return (
    <section className="py-24 bg-slate-900 text-white" id="products">
      <div className="w-full px-4 md:px-8 lg:px-12">
        <div className="flex justify-between items-end mb-16 border-b border-slate-800 pb-8">
          <h2 className="text-5xl font-black">Our Collection</h2>
          <a href="#" className="font-bold hidden md:block hover:underline" style={{ color: themeColor }}>View All Products &rarr;</a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[3/4] bg-slate-800 rounded-xl overflow-hidden mb-6 relative">
                <img src={p.image || 'https://via.placeholder.com/400'} alt={p.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-full py-2 bg-white text-black font-bold rounded">Quick Add</button>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-1">{p.name}</h3>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">{p.description?.substring(0,40)}...</span>
                <span className="font-bold" style={{ color: themeColor }}>{p.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}