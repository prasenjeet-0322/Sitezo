"use client";
export default function ServicesVariantA({ data, themeColor }) {
  const services = data.services || [];
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900">What We Offer</h2>
          <div className="w-20 h-1 mx-auto mt-4" style={{ backgroundColor: themeColor }} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{s.name}</h3>
              <p className="text-slate-600 mb-6">{s.description}</p>
              <div className="text-3xl font-black" style={{ color: themeColor }}>{s.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}