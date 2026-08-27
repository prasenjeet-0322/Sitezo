"use client";
import { motion } from 'framer-motion';

export default function TestimonialsVariantC({ data, themeColor }) {
  const testimonials = data.testimonials || [
    { name: 'Evelyn Vance', quote: 'A masterclass in modern design. They stripped away the unnecessary and left only what was absolutely beautiful and functional.', role: 'Creative Director' }
  ];

  const t = testimonials[0];

  return (
    <section className="py-16 md:py-24 bg-[#f4f4f5] relative overflow-hidden text-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-[150px] font-serif leading-none absolute top-12 left-1/2 -translate-x-1/2 opacity-5 pointer-events-none"
        >
          &ldquo;
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10"
        >
          <h2 className="text-3xl md:text-5xl lg:text-4xl font-serif font-light leading-snug tracking-tight mb-16">
            "{t.quote}"
          </h2>
          
          <div className="flex flex-col items-center justify-center">
            <div className="w-[1px] h-12 bg-slate-300 mb-6" />
            <h4 className="font-bold text-sm tracking-[0.2em] uppercase mb-2">
              {t.name}
            </h4>
            <p className="text-slate-500 text-sm font-serif italic">
              {t.role}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}