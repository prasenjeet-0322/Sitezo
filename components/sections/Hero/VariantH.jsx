"use client";
import { motion } from 'framer-motion';
import { Play, Star, TrendingUp, Users } from 'lucide-react';
import dynamic from 'next/dynamic';

const SpecularButton = dynamic(() => import('../../reactbits/SpecularButton'), { ssr: false });

export default function HeroVariantH({ data, themeColor }) {
  // Safe defaults for stats if not provided
  const stats = [
    { value: '2,500+', label: 'Active Clients' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '100+', label: 'Team Experts' }
  ];

  return (
    <section className="relative min-h-[90vh] bg-slate-50 flex items-center overflow-hidden font-sans">
      
      {/* Background Soft Mesh Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-blob" style={{ backgroundColor: themeColor || '#8B5CF6' }}></div>
        <div className="absolute top-40 -right-40 w-[500px] h-[500px] rounded-full mix-blend-multiply filter blur-[100px] opacity-30 animate-blob animation-delay-2000" style={{ backgroundColor: '#3B82F6' }}></div>
        <div className="absolute -bottom-40 left-40 w-[600px] h-[600px] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-blob animation-delay-4000" style={{ backgroundColor: '#EC4899' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full py-20 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-600 mb-6 w-fit uppercase tracking-wider"
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: themeColor || '#8B5CF6' }}></span>
              {data.business_name || 'Tech Innovators'}
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6"
            >
              Unlock Your <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500">
                Online Success.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-600 leading-relaxed mb-10 max-w-lg"
            >
              {data.tagline || 'Empowering your business with cutting-edge tools and strategies to reach the highest profits in the digital realm.'}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-6 mb-16"
            >
              {/* Primary CTA */}
              <div className="w-full sm:w-auto">
                {data.buttonEffect === 'specular' ? (
                  <SpecularButton 
                    size="md"
                    baseColor={themeColor || '#8B5CF6'}
                    textColor="#ffffff"
                    lineColor="#ffffff"
                    intensity={2}
                    autoAnimate={true}
                  >
                    {data.button_text || 'Get Started'}
                  </SpecularButton>
                ) : (
                  <button 
                    className="w-full sm:w-auto px-8 py-4 rounded-xl text-white font-bold transition-all hover:scale-105 shadow-lg"
                    style={{ backgroundColor: themeColor || '#8B5CF6', boxShadow: `0 10px 25px -5px ${(themeColor || '#8b5cf6')}60` }}
                  >
                    {data.button_text || 'Get Started'}
                  </button>
                )}
              </div>
              
              {/* Secondary Play Button */}
              <button className="flex items-center gap-3 text-slate-700 font-bold hover:text-slate-900 transition-colors group">
                <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-4 h-4 fill-current ml-1" style={{ color: themeColor || '#8B5CF6' }} />
                </div>
                How We Work
              </button>
            </motion.div>

            {/* Stats Row */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-8 md:gap-12 pt-8 border-t border-slate-200/60"
            >
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-2xl font-black text-slate-900 mb-1">{stat.value}</div>
                  <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </motion.div>
            
          </div>

          {/* Right Image with Glassmorphism Cards */}
          <div className="w-full lg:w-1/2 relative h-[500px] lg:h-[700px] flex items-center justify-center">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-full h-full max-w-lg mx-auto"
            >
              {/* Main Cutout / Subject Image */}
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden bg-gradient-to-tr from-slate-200 to-white shadow-2xl border border-white">
                <img 
                  src={data.hero_image || 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=80'}
                  alt="Business Professional"
                  className="w-full h-full object-cover object-top mix-blend-normal"
                />
              </div>

              {/* Glassmorphism Floating Card 1 (Top Left) */}
              <motion.div 
                initial={{ opacity: 0, x: -50, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute top-[20%] -left-2 sm:-left-8 md:-left-16 bg-white/80 backdrop-blur-xl border border-white shadow-xl rounded-2xl p-3 sm:p-4 flex flex-col gap-2 max-w-[160px] sm:max-w-[200px] hidden xs:flex"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <span className="text-xl font-black text-slate-900">5.0</span>
                  <span className="text-xs text-slate-500 font-medium">Reviews</span>
                </div>
                <div className="flex -space-x-3">
                  {[1,2,3,4].map((i) => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-8 h-8 rounded-full border-2 border-white shadow-sm" alt="User" />
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-[10px] font-bold text-white bg-slate-900">
                    +
                  </div>
                </div>
              </motion.div>

              {/* Glassmorphism Floating Card 2 (Bottom Right) */}
              <motion.div 
                initial={{ opacity: 0, x: 50, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute bottom-[20%] -right-2 sm:-right-4 md:-right-12 bg-white/80 backdrop-blur-xl border border-white shadow-xl rounded-2xl p-3 sm:p-5 max-w-[180px] sm:max-w-[220px]"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-slate-900">Visitors</span>
                  <span className="text-xs font-bold text-green-500 flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded-full"><TrendingUp className="w-3 h-3"/> +15%</span>
                </div>
                {/* Fake Chart */}
                <div className="flex items-end gap-2 h-12">
                  {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: 1 + (i * 0.1) }}
                      className="w-4 rounded-t-sm"
                      style={{ backgroundColor: i === 6 ? (themeColor || '#8B5CF6') : '#E2E8F0' }}
                    />
                  ))}
                </div>
              </motion.div>
              
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
