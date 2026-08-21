"use client";
export default function TestimonialsVariantB({ data, themeColor }) {
  const testimonials = data.testimonials || [];
  if (!testimonials.length) return null;
  return (
    <section id="testimonials" className="py-24 bg-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-sm font-bold tracking-widest uppercase mb-16" style={{ color: themeColor }}>Reviews</h2>
        <div className="space-y-16">
          {testimonials.map((t, i) => (
            <div key={i}>
              <p className="text-2xl md:text-4xl font-light leading-relaxed mb-6">"{t.quote}"</p>
              <div className="text-lg font-bold" style={{ color: themeColor }}>— {t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}