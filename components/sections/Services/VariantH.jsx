"use client";
import { motion } from 'framer-motion';
import { Code, Headset, Rocket } from 'lucide-react';

export default function ServicesVariantH({ data, themeColor }) {
  const services = data.services || [
    { name: 'Consultation', description: 'Analyze requirements and outline best practices.', icon: Headset },
    { name: 'Development', description: 'Build scalable and robust digital solutions.', icon: Code },
    { name: 'Launch & Scale', description: 'Deploy seamlessly and grow your user base.', icon: Rocket },
  ];

  return (
    <section className="py-24 bg-[#F8FAFC] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4">
            {data.heading || 'Our Services'}
          </h2>
          <div className="w-16 h-1.5 mx-auto rounded-full" style={{ backgroundColor: themeColor || '#8B5CF6' }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service, idx) => {
            const Icon = service.icon || Rocket;
            
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 overflow-hidden h-[400px] flex flex-col group cursor-pointer"
              >
                {/* Top White Area (Icon & Title) */}
                <div className="h-1/2 flex flex-col items-center justify-center p-6 relative z-10 bg-white transition-transform duration-500 group-hover:-translate-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 border border-slate-100 shadow-sm">
                    <Icon className="w-8 h-8 text-slate-700" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">
                    {service.name}
                  </h3>
                </div>

                {/* Bottom SVG Wave Background */}
                <div className="absolute bottom-0 left-0 w-full h-[65%] z-0 transform translate-y-12 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <svg viewBox="0 0 1440 320" className="w-full h-auto drop-shadow-md">
                    <path fill={themeColor || '#8B5CF6'} fillOpacity="1" d="M0,128L48,138.7C96,149,192,171,288,160C384,149,480,107,576,112C672,117,768,171,864,186.7C960,203,1056,181,1152,149.3C1248,117,1344,75,1392,53.3L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                  </svg>
                  
                  {/* Bottom Fill Area */}
                  <div className="w-full h-full p-8 flex flex-col items-center text-center" style={{ backgroundColor: themeColor || '#8B5CF6' }}>
                    <p className="text-white text-sm font-medium leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
                      {service.description}
                    </p>
                    <div className="mt-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                      <span className="text-white font-bold text-sm tracking-wider uppercase flex items-center gap-2">
                        Learn More <span className="text-lg">&rarr;</span>
                      </span>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
