"use client";
import { motion } from 'framer-motion';

export default function AboutVariantD({ data, themeColor }) {
  // We expect an array of images. Fallback to placeholders if not provided.
  const images = data.images || [
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-16">
          
          {/* Creative Collage Left */}
          <div className="w-full lg:w-1/2 relative min-h-[320px] sm:min-h-[450px] lg:min-h-[600px]">
            {/* Background Blob */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 0.1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[80px]"
              style={{ backgroundColor: themeColor }}
            />

            {/* Main large image */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute top-0 left-0 w-3/4 h-[200px] sm:h-[280px] lg:h-[400px] rounded-3xl overflow-hidden shadow-2xl z-20"
            >
              <img src={images[0]} alt="About Us 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>

            {/* Secondary overlapping image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute bottom-0 right-0 w-2/3 h-[160px] sm:h-[220px] lg:h-[300px] rounded-3xl overflow-hidden shadow-2xl z-30 border-8 border-white"
            >
              <img src={images[1] || images[0]} alt="About Us 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>

            {/* Accent decorative box */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute bottom-12 left-8 w-32 h-32 rounded-3xl z-40 flex items-center justify-center shadow-xl backdrop-blur-md bg-white/50 border border-white"
            >
              <div className="text-center">
                <span className="block text-3xl font-black" style={{ color: themeColor }}>10+</span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Years</span>
              </div>
            </motion.div>
          </div>

          {/* Typography Right */}
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[2px] w-12" style={{ backgroundColor: themeColor }}></div>
                <span className="text-sm font-bold tracking-[0.2em] uppercase text-slate-800">
                  Our Story
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.1] mb-8">
                Design driven by <span style={{ color: themeColor }}>purpose.</span>
              </h2>
              
              <div className="space-y-6 text-lg text-slate-600 font-light leading-relaxed">
                <p>
                  {data.about_text || 'We are a collective of passionate creators, engineers, and strategists. Our mission is to build digital experiences that not only look beautiful but perform flawlessly. We believe in the power of design to transform businesses.'}
                </p>
                <p>
                  Every project we take on is an opportunity to push boundaries. We don't just deliver products; we deliver sustainable solutions tailored to the unique goals of our visionary clients.
                </p>
              </div>

              <div className="mt-12 flex items-center gap-8">
                <div className="flex flex-col">
                  <span className="text-4xl font-black text-slate-900 mb-1">500+</span>
                  <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Happy Clients</span>
                </div>
                <div className="w-[1px] h-12 bg-slate-200"></div>
                <div className="flex flex-col">
                  <span className="text-4xl font-black text-slate-900 mb-1">99%</span>
                  <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Success Rate</span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
