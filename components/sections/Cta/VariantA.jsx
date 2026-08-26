"use client";
export default function CtaVariantA({ data, themeColor }) {
  return (
    <section className="py-24 text-center" style={{ backgroundColor: themeColor }}>
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8">{data.text || 'Ready to begin?'}</h2>
        <a href={data.whatsapp ? `https://wa.me/${data.whatsapp.replace(/[^0-9]/g, '')}` : (data.link || '#')} className="inline-block px-8 py-4 bg-white text-slate-900 font-bold rounded-xl shadow-lg hover:shadow-xl transition-shadow text-lg">
          {data.button_text || 'Start Now'}
        </a>
      </div>
    </section>
  );
}