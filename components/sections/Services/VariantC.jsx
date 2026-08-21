"use client";
import dynamic from 'next/dynamic';

const MagicBento = dynamic(() => import('../../reactbits/MagicBento'), { ssr: false });

export default function ServicesVariantC({ data, themeColor }) {
  const services = data.services || [];
  return (
    <section id="services" className="py-24 bg-[#f8f5f2]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-serif text-center mb-16">Our Specialties</h2>
        {data.listEffect === 'bento' ? (
          <div className="py-8">
            <MagicBento 
              cards={services.map(s => ({
                title: s.name,
                description: s.description,
                label: s.price,
                color: '#1e293b' // slate-800
              }))}
              glowColor="59, 130, 246" // blue-500 rgb
              textAutoHide={false}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.map((s, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 text-xl font-bold text-white shadow-lg" style={{ backgroundColor: themeColor }}>
                  0{i+1}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{s.name} <span className="text-lg font-normal text-slate-500 ml-2">{s.price}</span></h3>
                  <p className="text-slate-600 leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}