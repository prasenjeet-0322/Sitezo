"use client";
export default function ServicesVariantB({ data, themeColor }) {
  const services = data.services || [];
  return (
    <section id="services" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-5xl font-black mb-16 text-center">Services Menu</h2>
        <div className="max-w-4xl mx-auto space-y-6">
          {services.map((s, i) => (
            <div key={i} className="flex justify-between items-center border-b border-slate-700 pb-6 group">
              <div>
                <h3 className="text-2xl font-bold group-hover:pl-4 transition-all" style={{ color: themeColor }}>{s.name}</h3>
                <p className="text-slate-400 mt-2 group-hover:pl-4 transition-all">{s.description}</p>
              </div>
              <div className="text-2xl font-light">{s.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}