"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, MessageCircle, Globe, Sparkles, ArrowRight } from 'lucide-react';
import { plans } from '../../../lib/plans';

// [EDIT: WHATSAPP_NUMBER] - Replace with your official business WhatsApp number (format: 91XXXXXXXXXX)
const WHATSAPP_NUMBER = "919876543210";

export default function PlansPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    { q: "Can I cancel anytime?", a: "Yes, you can cancel your subscription at any time from your dashboard. Your site will remain active until the end of your billing cycle." },
    { q: "Do I need any technical knowledge?", a: "Not at all! If you can fill out a form, you can build a beautiful website with our platform. No coding required." },
    { q: "Can I upgrade my plan later?", a: "Absolutely. You can upgrade or downgrade your plan at any time. We'll prorate any payments made." },
    { q: "What happens if I don't renew?", a: "If your subscription expires, your public website will be temporarily paused, but your data is kept safe. You can reactivate it by renewing." },
    { q: "Can I use my own domain instead of the free subdomain?", a: "Yes! You can connect your own custom .com or .in domain for a one-time connection setup fee of ₹499 from your dashboard once your website is live." }
  ];

  return (
    <div className="overflow-hidden pb-24">
      
      {/* 1. HEADER SECTION */}
      <section className="pt-32 pb-16 px-4 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-900 tracking-tight mb-6">
          Simple, affordable plans for your business
        </h1>
        <p className="text-xl text-slate-600">
          Choose what fits your business today — upgrade anytime as you grow.
        </p>
      </section>

      {/* 2. PRICING CARDS & ADD-ONS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        {/* Existing 3 Pricing Cards Grid - Unchanged */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className={`relative bg-white rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                plan.highlight 
                  ? 'border-2 border-indigo-600 shadow-xl shadow-indigo-100/50' 
                  : 'border border-slate-200 shadow-sm hover:border-slate-300'
              }`}
            >
              {plan.badge && (
                <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 text-white text-xs font-bold uppercase tracking-wider py-1 px-3.5 rounded-full shadow-sm ${plan.id === 'free-trial' ? 'bg-emerald-600' : 'bg-indigo-600'}`}>
                  {plan.badge}
                </div>
              )}
              
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{plan.name}</h3>
                <p className="text-slate-500 text-xs sm:text-sm mb-5 min-h-[36px]">{plan.desc}</p>
                
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-black text-slate-900">₹{plan.price}</span>
                  <span className="text-slate-500 font-medium text-sm">{plan.period}</span>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.id === 'free-trial' ? 'text-emerald-500' : 'text-indigo-600'}`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Custom Domain Add-on Box for 1499 6-Month Plan */}
                {plan.id === '6month' && (
                  <div className="mb-6 p-3 bg-indigo-50/70 border border-indigo-200/80 rounded-2xl text-left">
                    <div className="flex items-center justify-between gap-1.5 mb-1">
                      <span className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-indigo-600 shrink-0" /> Custom Domain Add-on
                      </span>
                      <span className="text-[10px] font-extrabold text-indigo-700 bg-white px-2 py-0.5 rounded-full border border-indigo-200 shadow-2xs">
                        +₹499 one-time
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-tight">
                      Connect your own <strong>.com</strong> or <strong>.in</strong> domain. Pay ₹499 one-time setup fee; subsequent renewals remain only <strong>₹1,499</strong>.
                    </p>
                  </div>
                )}
              </div>
              
              <Link 
                href={`/create?plan=${plan.id}`} 
                className={`block w-full py-3.5 text-center font-bold text-sm rounded-xl transition-all shadow-sm ${
                  plan.id === 'free-trial'
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-600/20'
                    : plan.highlight 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/20' 
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {plan.price === 0 ? 'Start 1-Day Free Trial' : 'Choose Plan'}
              </Link>
            </div>
          ))}
        </div>

        {/* ADDITION 1: CUSTOM DOMAIN ADD-ON NOTE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 bg-slate-50/90 hover:bg-slate-50 border border-slate-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-2xs"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0 mt-0.5">
              <Globe className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-base font-bold text-slate-900">
                  Want your own custom domain?
                </h3>
                <span className="bg-blue-100 text-blue-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-blue-200">
                  ₹499 one-time setup
                </span>
              </div>
              
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-4xl">
                Instead of a subdomain (<span className="font-mono text-slate-700 bg-slate-200/70 px-1.5 py-0.5 rounded text-[11px]">businessname.sitezo.com</span>), you can connect your own <span className="font-semibold text-slate-800">.com</span> or <span className="font-semibold text-slate-800">.in</span> domain on your plan (such as the 6-Month ₹1,499 plan). You purchase and own the domain — we handle connecting it to your website for a one-time setup fee of ₹499. For subsequent renewals, you only pay the regular plan charge (like ₹1,499).
              </p>
              
              <p className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                <span>You can request this from your dashboard once your site is live</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* ADDITION 2: "DONE-FOR-YOU" / CONTACT US SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 rounded-3xl p-7 sm:p-10 border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white relative overflow-hidden shadow-xl"
        >
          {/* Decorative Ambient Glows */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Full-Service Agency Option</span>
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Prefer we build it for you?
              </h3>
              
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Don't want to set it up yourself? Our team can design and build your website for you personally, starting at <strong className="text-white font-bold">₹2,999</strong> (plus a hosting plan). Perfect if you want a fully custom, hands-on experience.
              </p>
            </div>

            <div className="shrink-0 flex flex-col items-start lg:items-end gap-2.5">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi,%20I'm%20interested%20in%20a%20custom%20website%20build%20for%20my%20business.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto text-center"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Contact Us on WhatsApp</span>
              </a>
              <span className="text-xs text-slate-400">
                Direct chat with our design team • Instant response
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. FAQ SECTION */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-slate-900">Frequently Asked Questions</h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
              <button 
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-semibold text-lg text-slate-900">{faq.q}</span>
                <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }}>
                  <ChevronDown className="w-5 h-5 text-slate-500" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-100 mt-2">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FINAL CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-indigo-50 rounded-[3rem] p-12 border border-indigo-100">
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4">Still have questions?</h2>
        <p className="text-lg text-slate-600 mb-8">We're here to help you get your business online.</p>
        <a 
          href="#" 
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 border border-indigo-200 font-semibold rounded-full hover:bg-indigo-600 hover:text-white transition-colors shadow-sm"
        >
          <MessageCircle className="w-5 h-5" /> Contact Support
        </a>
      </section>

    </div>
  );
}
