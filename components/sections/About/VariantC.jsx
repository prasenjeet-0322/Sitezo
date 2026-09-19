"use client";
import { motion } from 'framer-motion';

export default function AboutVariantC({ data, themeColor }) {
  const images = data.images || [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <section className="py-16 md:py-24 bg-[#f4f4f5] text-slate-900 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Centered Text */}
        <div className="text-center mb-24">
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-[2px] mx-auto mb-8"
            style={{ backgroundColor: themeColor }}
          />
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl md:text-5xl lg:text-5xl font-serif font-light tracking-tight mb-12 leading-[1.1]"
          >
            We are architects of <br/>
            <span className="italic font-normal">meaningful</span> connections.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-2xl font-light text-slate-500 leading-relaxed max-w-2xl mx-auto"
          >
            {data.about_text || 'By combining strategic thinking with exceptional design, we help ambitious brands find their voice and leave a lasting mark on the world. Our process is rooted in empathy and executed with precision.'}
          </motion.div>
        </div>

        {/* Elegant Floating Images */}
        <div className="relative h-[320px] sm:h-[450px] md:h-[550px] lg:h-[600px] w-full max-w-5xl mx-auto">
          {/* Back image */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-0 left-0 w-3/4 md:w-2/3 h-[200px] sm:h-[280px] md:h-[360px] lg:h-[400px] rounded-2xl overflow-hidden shadow-xl"
          >
            <div className="absolute inset-0 bg-slate-900/10 mix-blend-overlay z-10" />
            <img src={images[0]} alt="Our studio" className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000" />
          </motion.div>

          {/* Front overlapping image */}
          <motion.div 
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-0 right-0 w-2/3 md:w-1/2 h-[180px] sm:h-[250px] md:h-[300px] lg:h-[350px] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#f4f4f5]"
          >
            <img src={images[1] || images[0]} alt="Our process" className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}