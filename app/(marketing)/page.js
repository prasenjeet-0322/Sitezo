"use client";

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { MousePointerClick, LayoutTemplate, Rocket, CheckCircle2, Layout, Zap, Edit3, Shield, Wand2, Sparkles, MessageSquare, CreditCard, Globe, TrendingUp, MessageCircle, ShoppingBag, Smartphone, ShieldCheck, ArrowRight, Eye, ChevronRight } from 'lucide-react';
import ShapeGrid from '../../components/marketing/ShapeGrid';
import TemplateExplorerModal from '../../components/marketing/TemplateExplorerModal';
import { plans } from '../../lib/plans';
import { businessTypes, templateCategories } from '../../lib/businessTypes';
import SectionRenderer from '../../components/SectionRenderer';

// [EDIT: WHATSAPP_NUMBER] - Replace with your official business WhatsApp number (format: 91XXXXXXXXXX)
const WHATSAPP_NUMBER = "919876543210";

const InstagramIcon = ({ className = "w-5 h-5", gradient = false }) => {
  if (gradient) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="igRealGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fdf497" />
            <stop offset="10%" stopColor="#fdf497" />
            <stop offset="45%" stopColor="#fd5949" />
            <stop offset="65%" stopColor="#d6249f" />
            <stop offset="90%" stopColor="#285AEB" />
          </linearGradient>
        </defs>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" stroke="url(#igRealGradient)" strokeWidth="2" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="url(#igRealGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" stroke="url(#igRealGradient)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
};
const Instagram = InstagramIcon;

function MagneticButton({ children, className = "", range = 220, strength = 0.4 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    const distance = Math.hypot(distanceX, distanceY);

    if (distance < range) {
      x.set(distanceX * strength);
      y.set(distanceY * strength);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex items-center justify-center p-8 -m-8 ${className}`}
    >
      <motion.div
        style={{ x: springX, y: springY }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function LandingPage() {
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [selectedModalCategory, setSelectedModalCategory] = useState('all');

  const handleOpenCategoryModal = (categoryId = 'all') => {
    setSelectedModalCategory(categoryId);
    setIsTemplateModalOpen(true);
  };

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
            <button
              onClick={() => handleOpenCategoryModal('all')}
              className="px-8 py-4 bg-white text-slate-700 border border-slate-200 font-semibold text-lg rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer shadow-sm hover:shadow-md flex items-center justify-center gap-2 group"
            >
              <span>View Categories</span>
              <LayoutTemplate className="w-5 h-5 text-indigo-600 group-hover:scale-110 transition-transform" />
            </button>
          </motion.div>
        </motion.div>

        {/* Professional Category Showcase Track (Single Row Infinite Loop - Compact Height) */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mt-16 md:mt-24 -mb-28 md:-mb-40 z-20 w-full overflow-hidden"
        >
          {/* Fading edges to blend seamlessly with background */}
          <div className="absolute inset-y-0 left-0 w-20 md:w-44 bg-gradient-to-r from-white via-white/80 to-transparent z-30 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 md:w-44 bg-gradient-to-l from-white via-white/80 to-transparent z-30 pointer-events-none" />
          
          <div className="flex flex-nowrap gap-6 py-4 animate-marquee-ltr select-none">
            {[...templateCategories, ...templateCategories, ...templateCategories, ...templateCategories].map((cat, i) => {
              const count = businessTypes.filter(t => t.category === cat.id).length;
              const matchingTemplate = businessTypes.find(t => t.category === cat.id);
              const heroSection = matchingTemplate?.defaultSections?.find(s => s.type === 'Hero');
              const previewSections = heroSection ? [heroSection] : (matchingTemplate?.defaultSections?.slice(0, 2) || []);

              return (
                <button
                  key={i}
                  onClick={() => handleOpenCategoryModal(cat.id)}
                  className="block text-left group flex-shrink-0 cursor-pointer focus:outline-hidden"
                >
                  <div className="w-[290px] sm:w-[340px] md:w-[380px] bg-white rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-200/80 group-hover:border-indigo-400/60 group-hover:shadow-xl group-hover:shadow-indigo-500/10 transition-all duration-300 group-hover:-translate-y-1.5 overflow-hidden flex flex-col">
                    
                    {/* Compact Browser Frame Mockup Header */}
                    <div className="px-3.5 py-1.5 bg-slate-50/90 border-b border-slate-100 flex items-center justify-between">
                      {/* 3 Browser Dots */}
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-rose-400 transition-colors" />
                        <span className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-amber-400 transition-colors" />
                        <span className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-emerald-400 transition-colors" />
                      </div>

                      {/* Mock URL Pill */}
                      <div className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200/80 text-[9px] font-mono text-slate-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>sitezo.com/{cat.id}</span>
                      </div>

                      {/* Live Badge */}
                      <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
                        {count} {count === 1 ? 'Template' : 'Templates'}
                      </span>
                    </div>

                    {/* Compact Preview Canvas Area */}
                    <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                      <div className="absolute inset-0 bg-white pointer-events-none overflow-hidden">
                        {previewSections.length > 0 ? (
                          <div
                            style={{
                              width: '1536px',
                              height: '864px',
                              transform: 'scale(0.247)',
                              transformOrigin: 'top left'
                            }}
                          >
                            {previewSections.map((sec, idx) => (
                              <SectionRenderer
                                key={idx}
                                type={sec.type}
                                variant={sec.variant}
                                data={sec.data}
                                themeColor={matchingTemplate?.theme_color}
                              />
                            ))}
                          </div>
                        ) : (
                          <img
                            src={cat.thumbnail}
                            alt={cat.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>

                      {/* Subtle Vignette & Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-30 group-hover:opacity-10 transition-opacity" />
                      
                      {/* Floating Category Pill on Canvas */}
                      <div className="absolute top-2.5 left-2.5 z-10">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-white/95 backdrop-blur-md text-slate-800 border border-slate-200 shadow-2xs">
                          <span>{cat.icon}</span>
                          <span>{cat.shortName}</span>
                        </span>
                      </div>
                    </div>

                    {/* Compact Bottom Metadata & Action Info */}
                    <div className="px-4 py-3 bg-white flex items-center justify-between gap-3 border-t border-slate-100">
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors truncate">
                          {cat.name}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-500 font-medium truncate">
                          {cat.tagline || cat.description}
                        </p>
                      </div>

                      {/* View Action Pill */}
                      <div className="shrink-0">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-100 group-hover:bg-indigo-600 text-slate-700 group-hover:text-white font-bold text-[11px] transition-all shadow-2xs">
                          <span>Browse</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>

                  </div>
                </button>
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
              { icon: LayoutTemplate, title: "1. Choose AI or Template", desc: "Build instantly from a single AI prompt, or pick a designer-crafted niche template." },
              { icon: MessageSquare, title: "2. Tell Us Your Details", desc: "Add your business name, select required pages, and configure your products & services." },
              { icon: Sparkles, title: "3. Visual & AI Editor", desc: "Point, click, and tweak on the live canvas or ask the AI assistant to refine any section." },
              { icon: Rocket, title: "4. Launch & Get Orders", desc: "Connect your WhatsApp & payments, publish your live link, and start receiving orders!" }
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

      {/* 3. INSTAGRAM SELLERS & SMALL BUSINESS SUPERPOWER SECTION */}
      <section id="instagram-sellers" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-700 uppercase tracking-wider mb-4 shadow-2xs">
            <InstagramIcon className="w-4 h-4" gradient={true} />
            <span>Built for Small Businesses & Brands to Start Online</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight leading-tight mb-4">
            Turn your Instagram bio into an <span className="text-indigo-600">automated storefront</span>
          </h2>
          
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            No expensive agency fees or endless chat delays. Launch a high-converting catalog with direct WhatsApp ordering in 60 seconds.
          </p>
        </div>

        {/* 3-Column Clean Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Card 1: Stop DM Chaos */}
          <motion.div 
            whileHover={{ y: -4 }} 
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shadow-sm shadow-pink-500/20">
                  <InstagramIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-base">Eliminate DM Chaos</h3>
                  <p className="text-xs text-slate-500">Automate browsing & price inquiries</p>
                </div>
              </div>

              {/* Micro Instagram DM Preview Widget */}
              <div className="bg-slate-50/90 rounded-2xl p-3.5 border border-slate-100 mb-6 space-y-2.5 text-xs">
                {/* Micro DM Header */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                    <span>Instagram Direct</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Active now</span>
                </div>

                {/* Incoming Buyer Bubble */}
                <div className="flex items-end gap-2">
                  <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] text-slate-600 font-bold shrink-0">
                    👤
                  </div>
                  <div className="bg-white border border-slate-200/80 text-slate-700 px-3 py-2 rounded-2xl rounded-bl-xs text-[11px] shadow-2xs max-w-[82%]">
                    Price please? Is this still available?
                  </div>
                </div>

                {/* Automated Seller Bubble */}
                <div className="flex items-end justify-end">
                  <div className="bg-indigo-600 text-white px-3 py-2 rounded-2xl rounded-br-xs text-[11px] shadow-2xs max-w-[88%] leading-snug">
                    <span className="block font-medium">Browse & order directly 👇</span>
                    <span className="text-[10px] text-indigo-100 font-mono underline decoration-indigo-300 underline-offset-2">yourbrand.sitezo.com</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Give buyers instant access to photos, variants, and prices directly from your bio link instead of typing prices manually in chat.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-xs font-semibold text-slate-700">
              <span>Instant Catalog Access</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
          </motion.div>

          {/* Card 2: Cost & Time Comparison */}
          <motion.div 
            whileHover={{ y: -4 }} 
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl p-7 border border-indigo-200 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-indigo-300 transition-all relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl">
              99% Cost Saved
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-base">Agency Quality for ₹299</h3>
                  <p className="text-xs text-slate-500">Save your initial business capital</p>
                </div>
              </div>

              {/* Comparison Box */}
              <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 mb-6 space-y-2.5">
                <div className="flex justify-between items-center text-xs py-1.5 px-3 rounded-xl bg-white border border-slate-100">
                  <span className="text-slate-500">Custom Agency</span>
                  <span className="text-slate-400 line-through font-medium">₹35,000 – ₹50,000</span>
                </div>
                <div className="flex justify-between items-center text-xs py-2 px-3 rounded-xl bg-indigo-50/80 border border-indigo-100">
                  <span className="font-semibold text-indigo-950 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Sitezo Plan
                  </span>
                  <span className="font-bold text-indigo-600 text-sm">₹299 <span className="text-[11px] font-normal text-slate-500">/mo</span></span>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Invest your money where it actually grows your brand — in quality inventory, photoshoots, and Instagram ads.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-xs font-semibold text-indigo-600">
              <span>Ready In 60 Seconds</span>
              <CheckCircle2 className="w-4 h-4 text-indigo-500" />
            </div>
          </motion.div>

          {/* Card 3: WhatsApp Ordering */}
          <motion.div 
            whileHover={{ y: -4 }} 
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-base">Direct WhatsApp Orders</h3>
                  <p className="text-xs text-slate-500">1-Click checkout to your phone</p>
                </div>
              </div>

              {/* Clean Order Card Visual */}
              <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 mb-6 space-y-2.5">
                <div className="bg-emerald-50/60 border border-emerald-100/80 rounded-xl p-3 text-xs text-emerald-900 leading-relaxed">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-800 mb-1">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Formatted WhatsApp Order</span>
                  </div>
                  <p className="text-[11px] text-emerald-700">"Hi! I want to order [Item Name] (Qty: 1). Pincode: 110001."</p>
                </div>
                <div className="flex items-center justify-between text-[11px] px-1 text-slate-500">
                  <span>Direct to your WhatsApp</span>
                  <span className="text-emerald-600 font-medium">0% Commission</span>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Receive pre-formatted, organized orders straight to your WhatsApp without back-and-forth typing or confusion.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-xs font-semibold text-slate-700">
              <span>Direct Customer Relationship</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
          </motion.div>

        </div>

        {/* 3 Feature Highlights Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {[
            { icon: Smartphone, title: "100% Mobile First", desc: "Designed for phone screens" },
            { icon: Zap, title: "Live in 60 Seconds", desc: "No tech skills required" },
            { icon: ShieldCheck, title: "Build Instant Trust", desc: "Professional brand presence" }
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-50/60 hover:bg-slate-50 p-4 rounded-2xl border border-slate-200/70 transition-colors flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-indigo-600 shadow-2xs border border-slate-100 shrink-0">
                <item.icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-900 truncate">{item.title}</h4>
                <p className="text-[11px] text-slate-500 truncate">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Action Button */}
        <div className="text-center">
          <Link 
            href="/create" 
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm sm:text-base rounded-full shadow-md shadow-indigo-100 hover:scale-[1.02] transition-all"
          >
            <span>Launch Your Store in 60s</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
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
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map(plan => (
            <div key={plan.id} className={`inline-flex flex-col items-center p-8 bg-white rounded-3xl shadow-xl border relative w-full ${plan.highlight ? 'border-indigo-500 ring-2 ring-indigo-500/20' : 'border-slate-100'}`}>
              {plan.badge && (
                <div className={`absolute -top-4 text-white text-xs font-semibold uppercase tracking-wider py-1 px-4 rounded-full ${plan.id === 'free-trial' ? 'bg-emerald-600' : 'bg-indigo-600'}`}>
                  {plan.badge}
                </div>
              )}
              <h3 className="text-2xl font-semibold text-slate-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-4xl sm:text-5xl font-black text-slate-900">₹{plan.price}</span>
                <span className="text-slate-500 font-medium">/{plan.duration === 'monthly' ? 'month' : (plan.duration === '1day' ? '1 day' : plan.durationDays + ' days')}</span>
              </div>
              <p className="text-slate-500 text-sm mb-6 h-10">{plan.desc}</p>
              
              <ul className="space-y-4 mb-6 text-left w-full">
                {plan.features.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700 text-sm">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${plan.id === 'free-trial' ? 'text-emerald-500' : 'text-indigo-500'}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Custom Domain Add-on Box for 1499 6-Month Plan */}
              {plan.id === '6month' && (
                <div className="mb-6 p-3.5 bg-gradient-to-br from-indigo-50/90 to-blue-50/60 border border-indigo-200/90 rounded-2xl text-left w-full">
                  <div className="flex items-center justify-between gap-1.5 mb-1">
                    <span className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-indigo-600 shrink-0" /> Custom Domain Add-on
                    </span>
                    <span className="text-[10px] font-extrabold text-indigo-700 bg-white px-2 py-0.5 rounded-full border border-indigo-200 shadow-2xs">
                      +₹499 one-time
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-tight">
                    Connect your own <strong>.com</strong> or <strong>.in</strong> domain. Pay ₹499 one-time setup fee; future renewals remain only <strong>₹1,499</strong>.
                  </p>
                </div>
              )}
              
              <Link 
                href={`/create?plan=${plan.id}`} 
                className={`w-full py-3.5 mt-auto font-semibold rounded-xl text-center transition-all ${
                  plan.id === 'free-trial'
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/20'
                    : plan.highlight 
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/20' 
                    : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                }`}
              >
                {plan.price === 0 ? 'Start Free Trial' : 'Get Started'}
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
          className="mt-8 max-w-6xl mx-auto text-left bg-slate-50/90 hover:bg-slate-50 border border-slate-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-2xs"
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
          className="mt-8 max-w-6xl mx-auto text-left rounded-3xl p-7 sm:p-10 border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white relative overflow-hidden shadow-xl"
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

      {/* 6. FINAL CTA */}
      <section className="py-32 bg-indigo-600 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6">Ready to get your business online?</h2>
          <p className="text-xl text-indigo-100 mb-10">Join thousands of businesses growing their digital presence today.</p>
          <div className="flex justify-center">
            <MagneticButton range={240} strength={0.45}>
              <Link 
                href="/create" 
                className="inline-block px-10 py-5 bg-white text-indigo-600 font-black text-xl rounded-full shadow-2xl hover:shadow-white/30 transition-shadow"
              >
                Create Your Website Now
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Categorized Template Explorer Modal / Popup */}
      <TemplateExplorerModal
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
        initialCategory={selectedModalCategory}
        templates={businessTypes}
        categories={templateCategories}
      />

    </div>
  );
}
