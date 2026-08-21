"use client";
export default function ProductsVariantC({ data, themeColor }) {
  const products = data.products || [];
  if (!products.length) return null;
  return (
    <section className="py-24 bg-[#f8f5f2]" id="products">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-sm font-bold tracking-widest uppercase mb-12" style={{ color: themeColor }}>Shop Exclusives</h2>
        <div className="space-y-16">
          {products.map((p, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
              <div className="flex-1 w-full">
                <div className="aspect-[4/3] rounded shadow-2xl overflow-hidden">
                  <img src={p.image || 'https://via.placeholder.com/600'} alt={p.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="flex-1 w-full md:px-12 text-left">
                <div className="text-3xl font-serif mb-4 text-slate-900">{p.name}</div>
                <div className="text-2xl font-light mb-6 text-slate-500">{p.price}</div>
                <p className="text-lg leading-relaxed text-slate-600 mb-8">{p.description}</p>
                <button className="px-8 py-3 border-2 border-slate-900 text-slate-900 font-bold uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors">
                  Purchase
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}