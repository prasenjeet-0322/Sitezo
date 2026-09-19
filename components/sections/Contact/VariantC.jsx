"use client";
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function ContactVariantC({ data, themeColor }) {
  const email = data.contactEmail || 'hello@example.com';

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#fafafa] relative overflow-hidden text-slate-900 border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          
          {/* Left: Massive Editorial Text */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col justify-between"
          >
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-4xl font-serif font-light tracking-tight leading-[0.9] mb-8">
                Let's <br/>
                <span className="italic" style={{ color: themeColor }}>Talk.</span>
              </h2>
              <p className="text-xl md:text-2xl text-slate-500 font-light max-w-md leading-relaxed">
                We're always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
            </div>

            <div className="mt-16 lg:mt-0">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-4 text-slate-400">Direct Contact</h4>
              <a 
                href={`mailto:${email}`} 
                className="text-2xl md:text-4xl font-serif hover:underline underline-offset-8 transition-all"
              >
                {email}
              </a>
            </div>
          </motion.div>

          {/* Right: Minimal Form */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="bg-white p-10 md:p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col justify-center"
          >
            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-slate-900">What's your name?</label>
                <input 
                  type="text" 
                  className="w-full border-b border-slate-200 py-4 focus:outline-none focus:border-slate-900 transition-colors text-lg font-light bg-transparent"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-slate-900">What's your email?</label>
                <input 
                  type="email" 
                  className="w-full border-b border-slate-200 py-4 focus:outline-none focus:border-slate-900 transition-colors text-lg font-light bg-transparent"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-slate-900">How can we help?</label>
                <textarea 
                  rows="3" 
                  className="w-full border-b border-slate-200 py-4 focus:outline-none focus:border-slate-900 transition-colors text-lg font-light bg-transparent resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="group flex items-center justify-between w-full border border-slate-200 p-2 rounded-full hover:border-slate-900 transition-all duration-300"
              >
                <span className="pl-6 font-bold uppercase tracking-widest text-sm">Send Inquiry</span>
                <div 
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white transition-transform group-hover:scale-95"
                  style={{ backgroundColor: themeColor }}
                >
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}