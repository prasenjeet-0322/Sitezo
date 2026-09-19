"use client";
export default function CtaVariantB({ data, themeColor }) {
  return (
    <section className="py-16 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, white 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-8 md:mb-10 tracking-tighter">{data.text}</h2>
        <a href={data.whatsapp ? `https://wa.me/${data.whatsapp.replace(/[^0-9]/g, '')}` : (data.link || '#')} className="inline-block px-8 sm:px-12 py-4 sm:py-5 rounded-full text-white font-bold text-base sm:text-xl hover:scale-105 transition-transform" style={{ backgroundColor: themeColor }}>
          {data.button_text}
        </a>
      </div>
    </section>
  );
}