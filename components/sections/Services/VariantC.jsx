"use client";
import { motion } from 'framer-motion';

export default function ServicesVariantC({ data, themeColor }) {
  const services = data.services || [
    { name: 'Branding', description: 'Visual identities that tell your story.', price: 'Starts at $2k' },
    { name: 'Web Design', description: 'Beautiful, responsive interfaces.', price: 'Starts at $3k' },
    { name: 'Development', description: 'Robust, scalable code architecture.', price: 'Starts at $5k' },
    { name: 'Marketing', description: 'Campaigns that drive real growth.', price: 'Retainer' }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#fafafa] relative overflow-hidden text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-light tracking-tight mb-6"
          >
            Capabilities
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-24 h-[1px] mx-auto"
            style={{ backgroundColor: themeColor }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          
          {services.map((service, idx) => {
            // Asymmetrical grid logic
            let colSpan = "md:col-span-6 lg:col-span-4";
            if (idx === 0) colSpan = "md:col-span-12 lg:col-span-8";
            else if (idx === 3) colSpan = "md:col-span-12 lg:col-span-8";
            
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`bg-white rounded-3xl p-10 shadow-sm border border-slate-200/60 group hover:shadow-xl transition-shadow duration-500 flex flex-col justify-between ${colSpan}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <span 
                      className="text-5xl font-serif font-light opacity-20 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ color: themeColor }}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      {service.price}
                    </span>
                  </div>
                  <h3 className="text-3xl font-medium tracking-tight mb-4">
                    {service.name}
                  </h3>
                </div>
                
                <p className="text-slate-500 font-light text-lg">
                  {service.description}
                </p>

                {/* Decorative bottom line */}
                <div className="w-full h-[2px] bg-slate-100 mt-10 relative overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full w-0 group-hover:w-full transition-all duration-700 ease-in-out"
                    style={{ backgroundColor: themeColor }}
                  />
                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}