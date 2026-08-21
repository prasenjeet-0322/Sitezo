"use client";
export default function TestimonialsVariantA({ data, themeColor }) {
  const testimonials = data.testimonials || [];
  if (!testimonials.length) return null;
  return (
    <section id="testimonials" className="py-24 bg-slate-50 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
              <span className="absolute -top-4 -left-2 text-6xl opacity-20 font-serif" style={{ color: themeColor }}>"</span>
              <p className="text-slate-600 mb-6 italic">{t.quote}</p>
              <h4 className="font-bold text-slate-900">{t.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}