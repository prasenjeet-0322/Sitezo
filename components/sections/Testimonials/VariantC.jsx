"use client";
export default function TestimonialsVariantC({ data, themeColor }) {
  const testimonials = data.testimonials || [];
  if (!testimonials.length) return null;
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-serif text-center mb-16">Client Stories</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="max-w-md p-8 bg-[#f8f5f2] rounded shadow-inner">
              <p className="text-slate-700 leading-loose mb-6">{t.quote}</p>
              <div className="font-bold uppercase tracking-wider text-sm">{t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}