"use client";
import dynamic from 'next/dynamic';

const MagicBento = dynamic(() => import('../../reactbits/MagicBento'), { ssr: false });

export default function ServicesVariantC({ data, themeColor }) {
  const services = data.services || [];
  return (
    <section id="services" className="py-24 bg-[#f8f5f2]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-serif text-center mb-16">Our Specialties</h2>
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
      </div>
    </section>
  );
}