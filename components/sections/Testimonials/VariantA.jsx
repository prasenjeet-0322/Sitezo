"use client";
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function TestimonialsVariantA({ data, themeColor }) {
  const testimonials = data.testimonials || [
    { name: 'Sarah Jenkins', quote: 'Absolutely transformed the way we do business. The attention to detail is unmatched.', role: 'CEO, TechFlow' },
    { name: 'Marcus Chen', quote: 'A flawless experience from start to finish. I cannot recommend them highly enough.', role: 'Founder, StudioX' },
    { name: 'Elena Rodriguez', quote: 'They didn\'t just deliver a product, they delivered a vision. Truly exceptional work.', role: 'Director, Nova' }
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-50 relative overflow-hidden text-slate-900">
      
      {/* Decorative Background blur */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ backgroundColor: themeColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4"
          >
            Client <span style={{ color: themeColor }}>Stories.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-light text-lg"
          >
            Don't just take our word for it. Hear from those we've partnered with.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.slice(0, 3).map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 sm:p-10 shadow-sm border border-white hover:shadow-2xl transition-all duration-500 relative"
            >
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center mb-8"
                style={{ backgroundColor: `${themeColor}15`, color: themeColor }}
              >
                <Quote className="w-5 h-5 fill-current" />
              </div>

              <p className="text-slate-600 font-light leading-relaxed text-lg mb-8 italic">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: themeColor }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}