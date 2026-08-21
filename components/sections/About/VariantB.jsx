"use client";
export default function AboutVariantB({ data, themeColor }) {
  return (
    <section id="about" className="py-32 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-16 h-1 mx-auto mb-8" style={{ backgroundColor: themeColor }} />
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-10">Behind the Brand</h2>
        <p className="text-2xl text-slate-600 leading-relaxed font-light">
          "{data.about_text || 'We believe in doing things differently.'}"
        </p>
      </div>
    </section>
  );
}