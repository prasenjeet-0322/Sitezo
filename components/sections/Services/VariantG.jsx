"use client";
import { motion } from 'framer-motion';
import { Target, Lightbulb, Rocket, BarChart } from 'lucide-react';

export default function ServicesVariantG({ data, themeColor }) {
  const services = data.services && data.services.length > 0 ? data.services : [
    { name: 'Strategy', description: 'Analyze market trends and craft a tailored plan.', icon: Target },
    { name: 'Ideation', description: 'Brainstorm creative concepts to make your brand stand out.', icon: Lightbulb },
    { name: 'Execution', description: 'Build and launch the product with precision.', icon: Rocket },
    { name: 'Growth', description: 'Scale operations and increase your market share rapidly.', icon: BarChart },
  ];

  // Gradients for the background layered cards
  const gradients = [
    'from-pink-500 to-rose-400',
    'from-indigo-500 to-blue-400',
    'from-emerald-500 to-teal-400',
    'from-amber-500 to-orange-400',
    'from-purple-500 to-fuchsia-400'
  ];

  return (
    <section className="py-24 bg-slate-50 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4">
            {data.heading || 'Our Process'}
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">
            {data.subheading || 'A step-by-step approach to turning your vision into reality.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon || Target;
            const bgGradient = gradients[idx % gradients.length];
            const stepNum = (idx + 1).toString().padStart(2, '0');
            const progress = ((idx + 1) / services.length) * 100;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group h-[340px]"
              >
                {/* Background Layer (Vibrant Gradient) */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${bgGradient} shadow-xl transform transition-transform group-hover:scale-105 duration-300`}>
                  {/* Top Bar of Background Card */}
                  <div className="px-6 py-4 flex items-center justify-between">
                    <span className="text-white font-black tracking-widest text-sm">
                      STEP {stepNum}
                    </span>
                    
                    {/* Fake Progress Circle */}
                    <div className="relative w-8 h-8 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="16" fill="none" className="stroke-white/20" strokeWidth="2"></circle>
                        <circle cx="18" cy="18" r="16" fill="none" className="stroke-white" strokeWidth="2" strokeDasharray="100" strokeDashoffset={100 - progress}></circle>
                      </svg>
                      <span className="absolute text-[8px] font-bold text-white">{Math.round(progress)}%</span>
                    </div>
                  </div>
                </div>

                {/* Foreground Content Card (White) */}
                <div className="absolute top-16 left-0 right-4 bottom-0 bg-white rounded-tr-3xl rounded-bl-3xl rounded-tl-sm rounded-br-sm shadow-lg p-6 flex flex-col justify-center items-center text-center transform transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1 duration-300">
                  <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center mb-6 shadow-inner">
                    <Icon className="w-6 h-6" style={{ color: themeColor || '#8B5CF6' }} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 mb-3">
                    {service.name}
                  </h3>
                  
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>
                
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
