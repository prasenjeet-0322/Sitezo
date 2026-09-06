"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, MessageCircle } from 'lucide-react';
import { plans } from '../../../lib/plans';

export default function PlansPage() {
  const [openFaq, setOpenFaq] = useState(null);



  const faqs = [
    { q: "Can I cancel anytime?", a: "Yes, you can cancel your subscription at any time from your dashboard. Your site will remain active until the end of your billing cycle." },
    { q: "Do I need any technical knowledge?", a: "Not at all! If you can fill out a form, you can build a beautiful website with our platform. No coding required." },
    { q: "Can I upgrade my plan later?", a: "Absolutely. You can upgrade or downgrade your plan at any time. We'll prorate any payments made." },
    { q: "What happens if I don't renew?", a: "If your subscription expires, your public website will be temporarily paused, but your data is kept safe. You can reactivate it by renewing." },
    { q: "Can I use my own domain instead of the free subdomain?", a: "Custom domain support is coming very soon as a premium add-on feature!" }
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

      {/* 2. PRICING CARDS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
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
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.id === 'free-trial' ? 'text-emerald-500' : 'text-indigo-600'}`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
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
