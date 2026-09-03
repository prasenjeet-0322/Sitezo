"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { MousePointerClick, LayoutTemplate, Rocket, CheckCircle2, Layout, Zap, Edit3, Shield, Wand2, Sparkles, MessageSquare, CreditCard } from 'lucide-react';
import ShapeGrid from '../../components/marketing/ShapeGrid';
import { plans } from '../../lib/plans';
import { businessTypes } from '../../lib/businessTypes';
import SectionRenderer from '../../components/SectionRenderer';

export default function LandingPage() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 px-4 sm:px-6 lg:px-8 w-full text-center">
        {/* ShapeGrid Background */}
        <div className="absolute inset-0 z-0">
          <ShapeGrid 
            speed={0.5} 
            squareSize={25}
            direction='diagonal'
            borderColor='rgba(99, 102, 241, 0.1)' // Very faint indigo border
            hoverFillColor='rgba(79, 70, 229, 0.15)' // Subtle indigo fill on hover
            shape='square'
            hoverTrailAmount={5}
          />
        </div>
        
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="relative z-10 max-w-3xl mx-auto">
          <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-slate-900 tracking-tight mb-6">
            Get your business online in <span className="text-indigo-600">minutes</span> — no coding needed.
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Pick a template, fill in your details, and watch your professional website go live instantly on Sitezo.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/create" className="px-8 py-4 bg-indigo-600 text-white font-semibold text-lg rounded-full hover:bg-indigo-700 hover:scale-105 transition-all shadow-xl shadow-indigo-200">
              Get Started for Free
            </Link>
            <Link href="/plans" className="px-8 py-4 bg-white text-slate-700 border border-slate-200 font-semibold text-lg rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all">
              View Plans
            </Link>
          </motion.div>
        </motion.div>

        {/* Template Marquee Carousel Overlapping Bottom */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mt-20 md:mt-28 -mb-32 md:-mb-48 z-20 w-full overflow-hidden"
        >
          {/* Fading edges to blend with background */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          
          <div className="flex gap-6 px-4 py-4 justify-center flex-wrap">
            {businessTypes.map((template, i) => {
              const heroSection = template.defaultSections?.find(s => s.type === 'Hero');
              const previewSections = heroSection ? [heroSection] : (template.defaultSections?.slice(0, 2) || []);
              
              return (
                <Link href={`/template-preview/${template.id}`} key={i} className="block group">
                  <div className="flex-shrink-0 w-72 md:w-96 aspect-video bg-slate-100 rounded-3xl shadow-xl shadow-slate-200/50 border border-white overflow-hidden relative cursor-pointer hover:-translate-y-3 transition-transform duration-300">
                    <div className="absolute inset-0 bg-white pointer-events-none overflow-hidden">
                      {previewSections.length > 0 ? (
                        <div style={{ width: '1536px', height: '864px', transform: 'scale(0.25)', transformOrigin: 'top left' }}>
                          {previewSections.map((sec, idx) => (
                            <SectionRenderer 
                              key={idx}
                              type={sec.type} 
                              variant={sec.variant} 
                              data={sec.data} 
                              themeColor={template.theme_color} 
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="w-full h-full opacity-80" style={{ backgroundColor: template.theme_color }} />
                      )}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none transition-opacity duration-300 opacity-80 group-hover:opacity-100" />
                    <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 transition-all">
                      <span className="text-white font-semibold text-xl drop-shadow-md text-center px-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">{template.name}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 2. HOW IT WORKS SECTION */}
      <section className="pt-40 pb-24 md:pt-56 md:pb-24 bg-slate-50 border-y border-slate-100 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">How It Works</h2>
            <p className="text-xl text-slate-600">Four simple steps to launch your digital presence.</p>
          </div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 text-center"
          >
            {[
              { icon: MessageSquare, title: "1. Tell Us Your Requirements", desc: "Create an account and share a few details about your business and goals." },
              { icon: Wand2, title: "2. Your Website is Ready", desc: "Our AI instantly processes your details and generates a complete, professional website." },
              { icon: Sparkles, title: "3. Edit with AI", desc: "Need changes? Just ask our AI editor to tweak the site exactly how you want it." },
              { icon: CreditCard, title: "4. Choose Plan & Publish", desc: "Select a plan that fits your needs and publish your site to the world instantly!" }
            ].map((step, i) => (
              <motion.div key={i} variants={fadeInUp} className="relative px-2">
                <div className="w-16 h-16 md:w-20 md:h-20 mx-auto bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 text-indigo-600 transform rotate-3 hover:rotate-6 transition-transform">
                  <step.icon className="w-8 h-8 md:w-10 md:h-10" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{step.desc}</p>
                {/* Arrow connecting steps on desktop */}
                {i !== 3 && <div className="hidden lg:block absolute top-10 -right-4 w-8 h-0.5 bg-slate-200" />}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. TEMPLATES PREVIEW SECTION */}
      <section id="templates" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">Beautifully Crafted Templates</h2>
          <p className="text-xl text-slate-600">Built to convert visitors into customers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Template 1: Modern Minimal */}
          <motion.div whileHover={{ y: -10 }} className="group relative bg-slate-100 rounded-3xl overflow-hidden aspect-[4/3] cursor-pointer shadow-sm border border-slate-200">
            <div className="absolute inset-0 bg-blue-100" />
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/40 backdrop-blur-sm z-10">
              <span className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-full shadow-lg">View Template</span>
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur rounded-2xl">
              <h3 className="text-xl font-semibold text-slate-900">Modern Minimal</h3>
              <p className="text-sm text-slate-600">Clean, spacious, professional.</p>
            </div>
          </motion.div>

          {/* Template 2: Bold Vibrant */}
          <motion.div whileHover={{ y: -10 }} className="group relative bg-slate-100 rounded-3xl overflow-hidden aspect-[4/3] cursor-pointer shadow-sm border border-slate-200">
            <div className="absolute inset-0 bg-pink-100" />
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/40 backdrop-blur-sm z-10">
              <span className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-full shadow-lg">View Template</span>
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur rounded-2xl">
              <h3 className="text-xl font-semibold text-slate-900">Bold & Vibrant</h3>
              <p className="text-sm text-slate-600">High energy, gradients, animations.</p>
            </div>
          </motion.div>

          {/* Template 3: Elegant Classic */}
          <motion.div whileHover={{ y: -10 }} className="group relative bg-slate-100 rounded-3xl overflow-hidden aspect-[4/3] cursor-pointer shadow-sm border border-slate-200">
            <div className="absolute inset-0 bg-amber-100" />
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/40 backdrop-blur-sm z-10">
              <span className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-full shadow-lg">View Template</span>
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur rounded-2xl">
              <h3 className="text-xl font-semibold text-slate-900">Elegant Classic</h3>
              <p className="text-sm text-slate-600">Refined, sophisticated, serif fonts.</p>
            </div>
          </motion.div>
        </div>
        
        <div className="text-center">
          <button className="text-indigo-600 font-semibold hover:text-indigo-700 hover:underline">View All Templates &rarr;</button>
        </div>
      </section>

      {/* 4. WHY CHOOSE US / FEATURES SECTION */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">Everything you need to succeed</h2>
            <p className="text-xl text-slate-400">We take care of the tech so you can focus on your business.</p>
          </div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { icon: MousePointerClick, title: "No coding required", desc: "Point, click, and type. It's that easy." },
              { icon: Zap, title: "Live in minutes", desc: "Don't wait weeks for a developer to finish." },
              { icon: Layout, title: "Mobile-friendly", desc: "Looks stunning on every device, automatically." },
              { icon: Shield, title: "Secure & Fast", desc: "Server-side rendered for peak performance." }
            ].map((feat, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-slate-800 p-8 rounded-3xl border border-slate-700 hover:border-indigo-500 transition-colors">
                <feat.icon className="w-8 h-8 text-indigo-400 mb-6" />
                <h3 className="text-xl font-semibold mb-3">{feat.title}</h3>
                <p className="text-slate-400">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. PRICING PREVIEW */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">Simple, transparent pricing</h2>
        <p className="text-xl text-slate-600 mb-12">Start for free, upgrade when you need to.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map(plan => (
            <div key={plan.id} className={`inline-flex flex-col items-center p-8 bg-white rounded-3xl shadow-xl border relative w-full ${plan.highlight ? 'border-indigo-500' : 'border-slate-100'}`}>
              {plan.badge && (
                <div className="absolute -top-4 bg-indigo-600 text-white text-xs font-semibold uppercase tracking-wider py-1 px-4 rounded-full">
                  {plan.badge}
                </div>
              )}
              <h3 className="text-2xl font-semibold text-slate-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-5xl font-black text-slate-900">₹{plan.price}</span>
                <span className="text-slate-500 font-medium">/{plan.duration === 'monthly' ? 'month' : plan.durationDays + ' days'}</span>
              </div>
              <p className="text-slate-500 text-sm mb-6 h-10">{plan.desc}</p>
              
              <ul className="space-y-4 mb-8 text-left w-full">
                {plan.features.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/create" className={`w-full py-4 mt-auto font-semibold rounded-xl transition-colors ${plan.highlight ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'}`}>
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-24 bg-indigo-50/50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-16">Loved by local businesses</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-left">
                <div className="flex text-yellow-400 mb-4">★★★★★</div>
                <p className="text-slate-700 italic mb-6">"[EDIT: Add real client testimonial here. Highly recommended!]"</p>
                <div className="font-semibold text-slate-900">[EDIT: Business Name]</div>
                <div className="text-sm text-slate-500">Local Service Provider</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-32 bg-indigo-600 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6">Ready to get your business online?</h2>
          <p className="text-xl text-indigo-100 mb-10">Join thousands of businesses growing their digital presence today.</p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/create" className="inline-block px-10 py-5 bg-white text-indigo-600 font-black text-xl rounded-full shadow-2xl hover:shadow-white/20 transition-all">
              Create Your Website Now
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
