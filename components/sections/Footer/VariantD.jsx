import React from 'react';
import Link from 'next/link';

export default function FooterVariantD({ businessName, tagline, phone, email, address, themeColor, data, currentSlug }) {
  return (
    <footer className="bg-white text-slate-900 pt-24 pb-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Massive Brand Name */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-6" style={{ color: themeColor }}>
            {businessName}
          </h2>
          <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto italic">
            {tagline}
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center py-12 border-t border-b border-slate-100">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">Visit Us</h4>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">{address}</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">Say Hello</h4>
            <p className="text-sm text-slate-600 mb-1">{email}</p>
            <p className="text-sm text-slate-600">{phone}</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">Social</h4>
            <div className="flex justify-center gap-6">
              <a href="#" className="text-sm text-slate-600 hover:text-black transition-colors">Instagram</a>
              <a href="#" className="text-sm text-slate-600 hover:text-black transition-colors">Twitter</a>
              <a href="#" className="text-sm text-slate-600 hover:text-black transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>

        {/* Navigation & Copyright */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <ul className="flex flex-wrap justify-center gap-8">
            {data?.pages?.map((page) => (
              <li key={page.id}>
                {currentSlug ? (
                  <Link href={`/site/${currentSlug}/${page.id === 'home' ? '' : page.id}`} className="text-sm font-medium text-slate-500 hover:text-black transition-colors">
                    {page.title}
                  </Link>
                ) : (
                  <span className="text-sm font-medium text-slate-500 hover:text-black transition-colors cursor-pointer">
                    {page.title}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} {businessName}.
          </p>
        </div>

      </div>
    </footer>
  );
}
