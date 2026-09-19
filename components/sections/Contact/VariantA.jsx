"use client";
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactVariantA({ data, themeColor }) {
  const email = data.contactEmail || 'hello@example.com';
  const phone = data.contactPhone || '+1 (555) 000-0000';
  const address = data.contactAddress || '123 Innovation Drive, Tech City';

  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
      
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-white rounded-bl-[100px] shadow-sm -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-16">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <div className="mb-12">
              <span className="text-sm font-bold tracking-[0.2em] uppercase mb-4 block" style={{ color: themeColor }}>
                Get In Touch
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
                Let's build something <br/> beautiful together.
              </h2>
              <p className="text-lg text-slate-500 font-light">
                Whether you have a question, a project in mind, or just want to say hello, our team is ready to hear from you.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-slate-100" style={{ color: themeColor }}>
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-medium uppercase tracking-wider mb-1">Email</p>
                  <a href={`mailto:${email}`} className="text-lg font-semibold text-slate-900 hover:opacity-70 transition-opacity">
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-slate-100" style={{ color: themeColor }}>
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-medium uppercase tracking-wider mb-1">Phone / WhatsApp</p>
                  <a href={`https://wa.me/${phone?.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-slate-900 hover:opacity-70 transition-opacity">
                    {phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-slate-100" style={{ color: themeColor }}>
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-medium uppercase tracking-wider mb-1">Location</p>
                  <p className="text-lg font-semibold text-slate-900">
                    {address}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-6 sm:p-8 md:p-10 rounded-[2rem] shadow-xl border border-slate-100 relative overflow-hidden group"
          >
            {/* Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 blur-[80px] opacity-10 pointer-events-none -z-0" style={{ backgroundColor: themeColor }} />

            <form className="relative z-10 space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <input type="text" id="name" className="peer w-full border-b-2 border-slate-200 bg-transparent py-3 placeholder-transparent focus:outline-none transition-colors" placeholder="Name" style={{ focusBorderColor: themeColor }} />
                  <label htmlFor="name" className="absolute left-0 -top-3.5 text-sm text-slate-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-slate-900">Name</label>
                </div>
                <div className="relative">
                  <input type="email" id="email" className="peer w-full border-b-2 border-slate-200 bg-transparent py-3 placeholder-transparent focus:outline-none transition-colors" placeholder="Email" />
                  <label htmlFor="email" className="absolute left-0 -top-3.5 text-sm text-slate-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-slate-900">Email</label>
                </div>
              </div>
              <div className="relative">
                <textarea id="message" rows="4" className="peer w-full border-b-2 border-slate-200 bg-transparent py-3 placeholder-transparent focus:outline-none transition-colors resize-none" placeholder="Message"></textarea>
                <label htmlFor="message" className="absolute left-0 -top-3.5 text-sm text-slate-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-slate-900">Message</label>
              </div>
              
              <button 
                type="submit" 
                className="w-full py-4 rounded-xl text-white font-bold text-lg hover:shadow-[0_10px_40px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-300"
                style={{ backgroundColor: themeColor, boxShadow: `0 10px 30px ${themeColor}30` }}
              >
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}