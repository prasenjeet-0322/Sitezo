"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, MessageCircle } from 'lucide-react';

export default function PlansPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const plans = [
    {
      id: "basic",
      name: "Basic Plan",
      price: "₹299",
      period: "/month",
      desc: "Perfect for getting started",
      features: ["1 Template", "Up to 2 pages of content", "Basic support", "Free subdomain"],
      highlight: false
    },
    {
      id: "standard",
      name: "Standard Plan",
      price: "₹499",
      period: "/month",
      desc: "Everything you need to grow",
      features: ["Full template access", "Unlimited content sections", "Priority support", "Free subdomain", "Custom colors & branding"],
      highlight: true
    },
    {
      id: "6month",
      name: "6-Month Plan",
      price: "₹1499",
      period: "/6 months",
      desc: "Best value for committed businesses",
      features: ["All Standard features", "Discounted rate", "Premium support", "Future feature updates"],
      highlight: false,
      badge: "Save 50%"
    }
  ];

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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className={`relative bg-white rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-2 ${
                plan.highlight 
                  ? 'border-2 border-indigo-600 shadow-2xl shadow-indigo-100 scale-100 md:scale-105 z-10' 
                  : 'border border-slate-200 shadow-sm'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold uppercase tracking-wider py-1 px-4 rounded-full">
                  Most Popular
                </div>
              )}
              {plan.badge && (
                <div className="absolute top-4 right-4 bg-emerald-100 text-emerald-700 text-xs font-semibold uppercase tracking-wider py-1 px-3 rounded-full">
                  {plan.badge}
                </div>
              )}
              
              <h3 className="text-2xl font-semibold text-slate-900 mb-2">{plan.name}</h3>
              <p className="text-slate-500 mb-6">{plan.desc}</p>
              
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black text-slate-900">[EDIT: {plan.price}]</span>
                <span className="text-slate-500 font-medium">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.highlight ? 'text-indigo-600' : 'text-slate-400'}`} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                href={`/create?plan=${plan.id}`} 
                className={`block w-full py-4 text-center font-semibold rounded-xl transition-colors ${
                  plan.highlight 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md' 
                    : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                }`}
              >
                Choose Plan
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
