"use client";
import { motion } from 'framer-motion';
import { Star, Mail, Bookmark } from 'lucide-react';

export default function TestimonialsVariantD({ data, themeColor }) {
  const testimonials = data.testimonials || [
    { name: 'Henry Romanoff', quote: "I'm a User Interaction Designer who focuses on clarity & emotional connections.", role: 'UI/UX Expert', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' },
    { name: 'Sarah Jenkins', quote: "Frontend Developer specializing in dynamic, high-performance web applications.", role: 'Lead Developer', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80' },
    { name: 'David Chen', quote: "Digital Marketer obsessed with conversion rates and brand storytelling.", role: 'Marketing Director', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80' },
  ];

  return (
    <section className="py-24 bg-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4">
            {data.heading || 'Our Experts'}
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">
            {data.subheading || 'Meet the brilliant minds behind our success.'}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {testimonials.map((testimonial, idx) => {
            const isDark = idx % 2 !== 0; // Alternate dark/light themes

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`w-full max-w-[320px] rounded-[2rem] p-4 flex flex-col shadow-2xl transition-transform hover:-translate-y-2 ${isDark ? 'bg-[#1A1A1A]' : 'bg-white'}`}
              >
                
                {/* Image Area */}
                <div className="w-full h-[280px] rounded-[1.5rem] overflow-hidden mb-5">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Content */}
                <div className="px-2 pb-2">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {testimonial.name}
                    </h3>
                    {/* Verification Badge */}
                    <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                  </div>

                  <p className={`text-sm mb-6 leading-relaxed min-h-[60px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {testimonial.quote}
                  </p>

                  {/* Stats Row */}
                  <div className="flex items-center justify-between px-2 mb-6">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>4.8</span>
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Rating</span>
                    </div>
                    
                    <div className={`w-px h-8 ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`}></div>
                    
                    <div className="text-center">
                      <div className={`font-black text-sm mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>$45k+</div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Earned</span>
                    </div>

                    <div className={`w-px h-8 ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`}></div>

                    <div className="text-center">
                      <div className={`font-black text-sm mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>$50/hr</div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Rate</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {isDark ? (
                    <div className="flex gap-2">
                      <button className="flex-1 bg-white text-black rounded-full py-3.5 flex items-center justify-center gap-2 font-bold text-sm hover:bg-slate-200 transition-colors">
                        <Mail className="w-4 h-4" /> Get In Touch
                      </button>
                      <button className="w-12 rounded-full bg-[#333333] flex items-center justify-center text-white hover:bg-slate-600 transition-colors">
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button className="w-full bg-black text-white rounded-full py-3.5 flex items-center justify-center gap-2 font-bold text-sm hover:bg-slate-800 transition-colors">
                      <Mail className="w-4 h-4" /> Get In Touch
                    </button>
                  )}
                  
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
