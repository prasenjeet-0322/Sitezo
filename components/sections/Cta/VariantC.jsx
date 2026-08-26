"use client";
export default function CtaVariantC({ data, themeColor }) {
  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        <h2 className="text-4xl font-serif text-slate-900 mb-8 md:mb-0">{data.text}</h2>
        <a href={data.whatsapp ? `https://wa.me/${data.whatsapp.replace(/[^0-9]/g, '')}` : (data.link || '#')} className="px-10 py-4 font-bold text-white shadow-xl hover:shadow-2xl transition-all" style={{ backgroundColor: themeColor }}>
          {data.button_text}
        </a>
      </div>
    </section>
  );
}