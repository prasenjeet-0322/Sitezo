"use client";
export default function AboutVariantA({ data, themeColor }) {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: themeColor }}>About Us</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-6">Our Story</h3>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              {data.about_text || 'We are a company dedicated to excellence.'}
            </p>
          </div>
          <div className="relative">
            <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden shadow-xl transform rotate-3">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="About" className="w-full h-full object-cover transform -rotate-3 scale-110" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full border-8 border-white" style={{ backgroundColor: themeColor }} />
          </div>
        </div>
      </div>
    </section>
  );
}