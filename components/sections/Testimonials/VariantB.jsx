"use client";
import { motion } from 'framer-motion';

export default function TestimonialsVariantB({ data, themeColor }) {
  const testimonials = data.testimonials || [
    { name: 'David Kim', quote: 'The sheer horsepower and aesthetic brilliance they brought to our project was staggering. Best decision we made.', role: 'CTO, Vertex' },
    { name: 'Sarah Jenkins', quote: 'They didn\'t just build a website, they engineered a growth engine. Our metrics skyrocketed.', role: 'VP Marketing, Apex' }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#050505] relative overflow-hidden">
      
      {/* Dark Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(to right, ${themeColor} 1px, transparent 1px), linear-gradient(to bottom, ${themeColor} 1px, transparent 1px)`,
          backgroundSize: '4rem 4rem',
          maskImage: 'linear-gradient(to bottom, transparent, black 40%, black 60%, transparent)'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white tracking-tighter mb-6 leading-[0.95]">
              Proven <br/>
              <span className="opacity-40">Impact.</span>
            </h2>
            <p className="text-slate-400 font-light text-lg mb-8 max-w-sm">
              We build long-term partnerships based on trust, execution, and undeniable results.
            </p>
            <div className="w-12 h-1 rounded-full" style={{ backgroundColor: themeColor }} />
          </motion.div>

          <div className="lg:col-span-7 space-y-6">
            {testimonials.slice(0, 2).map((t, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="bg-[#0a0a0a] border border-white/5 p-8 md:p-12 rounded-[2rem] hover:border-white/20 transition-colors duration-500 relative group"
              >
                {/* Neon Accent Line */}
                <div 
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 group-hover:h-1/2 transition-all duration-500 rounded-r-full"
                  style={{ backgroundColor: themeColor, boxShadow: `0 0 20px ${themeColor}` }}
                />

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-snug">
                  "{t.quote}"
                </h3>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-[1px] bg-white/20" />
                  <div>
                    <span className="block text-white font-bold">{t.name}</span>
                    <span className="block text-slate-500 text-xs uppercase tracking-widest mt-1">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}