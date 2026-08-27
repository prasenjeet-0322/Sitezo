import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function SiteFooter({ data, currentSlug = '' }) {
  // Extract business info from sections
  let businessName = 'My Business';
  let tagline = 'We deliver excellence.';
  let phone = '+1 (555) 123-4567';
  let email = 'contact@example.com';
  let address = '123 Business Avenue, Suite 100, New York, NY 10001';

  if (data?.pages) {
    data.pages.forEach(page => {
      page.sections.forEach(section => {
        if (section.type === 'hero' && section.data) {
          if (section.data.business_name) businessName = section.data.business_name;
          if (section.data.tagline) tagline = section.data.tagline;
        }
        if (section.type === 'contact' && section.data) {
          if (section.data.contact_phone) phone = section.data.contact_phone;
          if (section.data.contact_email) email = section.data.contact_email;
          if (section.data.address) address = section.data.address;
        }
      });
    });
  }

  const themeColor = data?.theme_color || '#3b82f6';

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-white tracking-tight" style={{ color: themeColor }}>
              {businessName}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              {tagline}
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {data?.pages?.map((page) => (
                <li key={page.id}>
                  {currentSlug ? (
                    <Link href={`/site/${currentSlug}/${page.id === 'home' ? '' : page.id}`} className="text-slate-400 hover:text-white transition-colors text-sm">
                      {page.title}
                    </Link>
                  ) : (
                    <span className="text-slate-400 hover:text-white transition-colors text-sm cursor-pointer">
                      {page.title}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: themeColor }} />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="w-5 h-5 flex-shrink-0" style={{ color: themeColor }} />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="w-5 h-5 flex-shrink-0" style={{ color: themeColor }} />
                <span>{email}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} {businessName}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
