import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Lock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-slate-600 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-200">
        
        {/* Col 1: Brand & Tagline */}
        <div className="md:col-span-1 space-y-4">
          <Link href="/" className="inline-block">
            <Image src="/logo-transparent.png" alt="Sitezo" width={180} height={64} className="h-7 md:h-8 w-auto object-contain origin-left" />
          </Link>
          <p className="text-sm text-slate-500 leading-relaxed">
            Instant AI & template-powered website builder for ambitious businesses and modern online stores.
          </p>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Razorpay Verified Merchant</span>
          </div>
        </div>

        {/* Col 2: Platform Links */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Platform</h4>
          <ul className="space-y-2 text-sm font-medium">
            <li>
              <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/plans" className="hover:text-indigo-600 transition-colors">Pricing & Plans</Link>
            </li>
            <li>
              <Link href="/#templates" className="hover:text-indigo-600 transition-colors">Website Templates</Link>
            </li>
            <li>
              <Link href="/create" className="hover:text-indigo-600 transition-colors">Start Building Free</Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Legal & Trust */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Legal & Compliance</h4>
          <ul className="space-y-2 text-sm font-medium">
            <li>
              <Link href="/privacy-policy" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-indigo-600 transition-colors">Terms of Service</Link>
            </li>
            <li>
              <Link href="/refund-policy" className="hover:text-indigo-600 transition-colors">Cancellation & Refund</Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Support & Contact */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Help & Support</h4>
          <ul className="space-y-2 text-sm font-medium">
            <li>
              <Link href="/contact" className="hover:text-indigo-600 transition-colors">Contact Us</Link>
            </li>
            <li>
              <a href="mailto:[EDIT: CONTACT_EMAIL]" className="hover:text-indigo-600 transition-colors block truncate">
                [EDIT: CONTACT_EMAIL]
              </a>
            </li>
            <li>
              <a href="tel:[EDIT: CONTACT_PHONE]" className="hover:text-indigo-600 transition-colors block">
                [EDIT: CONTACT_PHONE]
              </a>
            </li>
            <li className="pt-2 flex items-center gap-1.5 text-xs text-slate-400">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span>256-Bit SSL Encrypted</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>&copy; {new Date().getFullYear()} Sitezo. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy-policy" className="hover:text-slate-600 transition-colors">Privacy</Link>
          <Link href="/terms-of-service" className="hover:text-slate-600 transition-colors">Terms</Link>
          <Link href="/refund-policy" className="hover:text-slate-600 transition-colors">Refunds</Link>
          <Link href="/contact" className="hover:text-slate-600 transition-colors">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

