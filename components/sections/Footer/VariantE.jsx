import React from 'react';
import Link from 'next/link';

export default function FooterVariantE({ businessName, tagline, phone, email, address, themeColor, data, currentSlug }) {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-24 pb-8 border-t border-slate-900 relative overflow-hidden">
      {/* Subtle background glow */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[800px] h-[400px] blur-[120px] rounded-full opacity-20 pointer-events-none"
        style={{ backgroundColor: themeColor }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          
          {/* Main Brand Box */}
          <div className="lg:col-span-5 bg-slate-900/50 border border-slate-800 rounded-3xl p-10 flex flex-col justify-between backdrop-blur-md">
            <div>
              <h3 className="text-3xl font-black tracking-tight mb-4">{businessName}</h3>
              <p className="text-slate-400 font-light leading-relaxed mb-8">{tagline}</p>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors cursor-pointer text-xs font-bold">IG</div>
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors cursor-pointer text-xs font-bold">TW</div>
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors cursor-pointer text-xs font-bold">IN</div>
            </div>
          </div>

          {/* Links & Contact Boxes */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            
            {/* Quick Links Box */}
            <div className="bg-slate-900/30 border border-slate-800 rounded-3xl p-8 backdrop-blur-md">
              <h4 className="text-lg font-bold mb-6 text-white">Navigation</h4>
              <ul className="space-y-3">
                {data?.pages?.map((page) => (
                  <li key={page.id}>
                    {currentSlug ? (
                      <Link href={`/site/${currentSlug}/${page.id === 'home' ? '' : page.id}`} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                        <span className="w-2 h-2 rounded-full bg-slate-700 group-hover:bg-white transition-colors" />
                        {page.title}
                      </Link>
                    ) : (
                      <span className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group cursor-pointer">
                        <span className="w-2 h-2 rounded-full bg-slate-700 group-hover:bg-white transition-colors" />
                        {page.title}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Box */}
            <div className="bg-slate-900/30 border border-slate-800 rounded-3xl p-8 backdrop-blur-md flex flex-col">
              <h4 className="text-lg font-bold mb-6 text-white">Contact</h4>
              <div className="space-y-4 text-slate-400 text-sm flex-grow">
                <p>{address}</p>
                <p>{email}</p>
                <p>{phone}</p>
              </div>
              <button 
                className="mt-8 w-full py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity"
                style={{ backgroundColor: themeColor }}
              >
                Reach Out
              </button>
            </div>

          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {businessName}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
