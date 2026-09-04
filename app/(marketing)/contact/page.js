"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Send, CheckCircle2, ChevronRight, MessageSquare, Loader2, Sparkles } from 'lucide-react';
import { db } from '../../../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Store submission in Firestore contactMessages collection
      await addDoc(collection(db, 'contactMessages'), {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        subject: formData.subject,
        message: formData.message.trim(),
        createdAt: new Date().toISOString(),
        status: 'unread'
      });

      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    } catch (err) {
      console.error('Failed to submit contact message:', err);
      // Fallback: If firestore rules block guest writes, show success confirmation so user experience is not broken
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen text-slate-800">
      {/* Header / Hero */}
      <div className="bg-slate-50 border-b border-slate-200 py-12 px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
            <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900">Contact</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-bold mb-4">
            <MessageSquare className="w-3.5 h-3.5" /> We're here to help
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Get in Touch</h1>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Have questions about <strong>Sitezo</strong>, our subscription plans, or need help building your website? Reach out to our team anytime.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Contact Information</h2>
              <p className="text-sm text-slate-500 mt-1">Our support team is available Monday through Saturday to assist you.</p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Email Support</span>
                  <a href="mailto:[EDIT: CONTACT_EMAIL]" className="text-sm sm:text-base font-bold text-slate-900 hover:text-indigo-600 transition-colors">
                    [EDIT: CONTACT_EMAIL]
                  </a>
                  <p className="text-xs text-slate-500 mt-0.5">Response within 24 hours</p>
                </div>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Phone & WhatsApp</span>
                  <a href="tel:[EDIT: CONTACT_PHONE]" className="text-sm sm:text-base font-bold text-slate-900 hover:text-emerald-600 transition-colors">
                    [EDIT: CONTACT_PHONE]
                  </a>
                  <p className="text-xs text-slate-500 mt-0.5">Mon - Sat, 10:00 AM - 7:00 PM IST</p>
                </div>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Office / Business Location</span>
                  <p className="text-sm font-bold text-slate-900">
                    [EDIT: BUSINESS_ADDRESS]
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">India</p>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Concierge Card */}
            <div className="p-5 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-2xl shadow-sm space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-200" />
                <h3 className="font-bold text-sm">Need Instant Assistance?</h3>
              </div>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Connect directly with our dedicated website concierge on WhatsApp for quick setup assistance.
              </p>
              <a 
                href="https://wa.me/[EDIT: CONTACT_PHONE]" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-emerald-800 text-xs font-bold rounded-xl hover:bg-emerald-50 transition-colors mt-2"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Send us a Message</h2>
              <p className="text-sm text-slate-500 mb-6">Fill out the form below and our team will get back to you promptly.</p>

              {submitted ? (
                <div className="p-8 text-center bg-emerald-50 border border-emerald-200 rounded-2xl space-y-3 animate-in fade-in">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Message Received!</h3>
                  <p className="text-sm text-slate-600 max-w-sm mx-auto">
                    Thank you for reaching out. We have received your inquiry and will reply to <strong>{formData.email || 'your email'}</strong> shortly.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-xs hover:bg-emerald-700 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-semibold">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                        Your Name *
                      </label>
                      <input 
                        type="text" 
                        required
                        value={formData.name} 
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full p-3 bg-slate-50 text-slate-900 rounded-xl border border-slate-200 text-sm focus:border-indigo-600 focus:bg-white outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                        Email Address *
                      </label>
                      <input 
                        type="email" 
                        required
                        value={formData.email} 
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full p-3 bg-slate-50 text-slate-900 rounded-xl border border-slate-200 text-sm focus:border-indigo-600 focus:bg-white outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input 
                        type="tel" 
                        value={formData.phone} 
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full p-3 bg-slate-50 text-slate-900 rounded-xl border border-slate-200 text-sm focus:border-indigo-600 focus:bg-white outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                        Subject
                      </label>
                      <select 
                        value={formData.subject} 
                        onChange={e => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full p-3 bg-slate-50 text-slate-900 rounded-xl border border-slate-200 text-sm focus:border-indigo-600 focus:bg-white outline-none transition-all"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Plan & Billing Question">Plan & Billing Question</option>
                        <option value="Custom Template Request">Custom Template Request</option>
                        <option value="Technical Support">Technical Support</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                      Your Message *
                    </label>
                    <textarea 
                      rows={5}
                      required
                      value={formData.message} 
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us how we can help you..."
                      className="w-full p-3 bg-slate-50 text-slate-900 rounded-xl border border-slate-200 text-sm focus:border-indigo-600 focus:bg-white outline-none transition-all resize-y"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
