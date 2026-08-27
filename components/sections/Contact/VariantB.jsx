"use client";
import { motion } from 'framer-motion';

export default function ContactVariantB({ data, themeColor }) {
  const email = data.contactEmail || 'hello@example.com';
  const phone = data.contactPhone || '+1 (555) 000-0000';

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#050505] relative overflow-hidden">
      
      {/* Dark Tech Background */}
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at center, ${themeColor} 0%, transparent 60%)`,
          maskImage: 'linear-gradient(to bottom, black, transparent)'
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4"
          >
            Initiate Contact
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 font-light"
          >
            Connect directly with our team to start your next project.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#0a0a0a] border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl relative"
        >
          {/* Subtle animated border top */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2 group">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 group-focus-within:text-white transition-colors">Name</label>
                <input 
                  type="text" 
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none transition-all duration-300 focus:bg-white/10"
                  style={{ '--tw-ring-color': themeColor, boxShadow: 'var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-tw-shadow, 0 0 #0000)' }}
                  onFocus={(e) => e.target.style.borderColor = themeColor}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
              <div className="flex flex-col gap-2 group">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 group-focus-within:text-white transition-colors">Email</label>
                <input 
                  type="email" 
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none transition-all duration-300 focus:bg-white/10"
                  onFocus={(e) => e.target.style.borderColor = themeColor}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2 group">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 group-focus-within:text-white transition-colors">Message</label>
              <textarea 
                rows="4" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none transition-all duration-300 focus:bg-white/10 resize-none"
                onFocus={(e) => e.target.style.borderColor = themeColor}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="w-full py-4 mt-4 rounded-xl text-black font-black uppercase tracking-widest text-sm hover:opacity-90 hover:scale-[1.02] transition-all duration-300"
              style={{ backgroundColor: themeColor, boxShadow: `0 0 40px ${themeColor}40` }}
            >
              Transmit Message
            </button>
          </form>

          {/* Direct Links */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-center gap-8 text-center">
            <a href={`mailto:${email}`} className="text-slate-400 hover:text-white transition-colors text-sm flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
              {email}
            </a>
            <a href={`https://wa.me/${phone?.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }} />
              {phone}
            </a>
          </div>

        </motion.div>

      </div>
    </section>
  );
}