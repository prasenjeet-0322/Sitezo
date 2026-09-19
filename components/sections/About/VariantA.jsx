"use client";
import { motion } from 'framer-motion';

export default function AboutVariantA({ data, themeColor }) {
  const images = data.images || [
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6 md:mb-8">
                Driven by <span style={{ color: themeColor }}>passion</span>. Defined by results.
              </h2>
              
              <div className="w-20 h-1 mb-6 md:mb-8 rounded-full" style={{ backgroundColor: themeColor }} />

              <p className="text-base md:text-lg text-slate-500 font-light leading-relaxed mb-5 md:mb-6">
                {data.about_text || 'We believe in a tailored approach. Every project we undertake is an opportunity to craft something truly unique and impactful. Our team blends creativity with technical excellence.'}
              </p>
              <p className="text-base md:text-lg text-slate-500 font-light leading-relaxed mb-8 md:mb-10">
                It's not just about building things; it's about building the right things, for the right reasons. We strip away the noise to focus on what genuinely drives value for you and your audience.
              </p>

              <div className="flex gap-8 sm:gap-12 border-t border-slate-100 pt-6 md:pt-8">
                <div>
                  <div className="text-3xl font-black text-slate-900 mb-1">10+</div>
                  <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Years Exp</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-slate-900 mb-1">200+</div>
                  <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Projects</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Elegant Image Overlap */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 relative min-h-[300px] sm:min-h-[400px] lg:min-h-[500px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute top-0 right-0 w-4/5 h-[240px] sm:h-[320px] lg:h-[400px] rounded-3xl overflow-hidden shadow-2xl z-10"
            >
              <img src={images[0]} alt="About us" className="w-full h-full object-cover" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="absolute bottom-0 left-0 w-3/5 h-[180px] sm:h-[240px] lg:h-[300px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)] z-20 border-[6px] border-white"
            >
              <img src={images[1] || images[0]} alt="Our culture" className="w-full h-full object-cover" />
            </motion.div>

            {/* Decor shape */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 rounded-full blur-[80px] -z-10"
              style={{ backgroundColor: `${themeColor}40` }}
            />
          </div>

        </div>
      </div>
    </section>
  );

}