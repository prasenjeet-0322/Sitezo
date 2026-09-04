import Link from 'next/link';
import { Shield, Lock, Eye, Server, RefreshCw, Mail, CheckCircle2, ChevronRight } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | Sitezo',
  description: 'Learn how Sitezo collects, protects, and manages your personal and business data.',
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "September 4, 2026";

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen text-slate-800">
      {/* Header / Hero */}
      <div className="bg-slate-50 border-b border-slate-200 py-12 px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
            <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900">Privacy Policy</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-bold mb-4">
            <Shield className="w-3.5 h-3.5" /> Legal & Trust Center
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Privacy Policy</h1>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            At <strong>Sitezo</strong>, we respect your privacy and are committed to protecting your personal data and business information.
          </p>
          <p className="mt-2 text-xs font-semibold text-slate-400">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-slate-700 leading-relaxed font-normal">
        
        {/* Section 1 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">1</span>
            Information We Collect
          </h2>
          <p>
            When you interact with or register on <strong>Sitezo</strong>, we collect information necessary to provide our website building and hosting services:
          </p>
          <ul className="space-y-2.5 pl-2">
            <li className="flex items-start gap-2.5 text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
              <span><strong>Account Information:</strong> Your name, email address, password, and contact phone number provided during signup.</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
              <span><strong>Business & Website Content:</strong> Business names, descriptions, images, logos, product catalogs, pricing details, and contact coordinates uploaded to configure your website.</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
              <span><strong>Payment Information (Razorpay):</strong> When you subscribe to a Sitezo plan, payments are processed directly through <strong>Razorpay</strong>. <em className="font-semibold text-slate-900">Sitezo does not store or process your credit/debit card details, CVVs, UPI PINs, or banking credentials on our servers.</em> All payment information is encrypted and secured by Razorpay in accordance with PCI-DSS standards.</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
              <span><strong>End-Customer Transactions (Buy Now Feature):</strong> If you enable customer checkout on your hosted site, end-customer transaction data is routed and handled directly through Razorpay Route and is never stored on Sitezo databases.</span>
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">2</span>
            How Your Data is Stored & Secured
          </h2>
          <p>
            Your account data and website contents are stored in secure cloud databases powered by <strong>Google Firebase (Google Cloud Platform)</strong>. We implement industry-standard administrative, physical, and technical safeguards:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <Lock className="w-5 h-5 text-indigo-600 mb-2" />
              <h3 className="font-bold text-slate-900 text-sm">SSL / HTTPS Encryption</h3>
              <p className="text-xs text-slate-500 mt-1">All traffic between your browser and our servers is encrypted using modern 256-bit SSL protocols.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <Server className="w-5 h-5 text-indigo-600 mb-2" />
              <h3 className="font-bold text-slate-900 text-sm">Enterprise Cloud Infrastructure</h3>
              <p className="text-xs text-slate-500 mt-1">Hosted on ISO 27001 & SOC-certified Google Cloud data centers with 99.9% uptime and redundancy.</p>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">3</span>
            How We Use Your Information
          </h2>
          <p>We use the collected information solely for legitimate business purposes:</p>
          <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base">
            <li>To build, host, render, and maintain your online storefront and websites.</li>
            <li>To verify your identity and process subscription orders via Razorpay.</li>
            <li>To send critical service notices, system alerts, and billing receipts.</li>
            <li>To respond to customer support inquiries and resolve technical issues.</li>
            <li>To improve website performance, uptime, and AI design capabilities.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">4</span>
            No Sale of Personal Data
          </h2>
          <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl">
            <p className="text-sm font-semibold text-emerald-900">
              <strong>Our Commitment:</strong> Sitezo does NOT sell, rent, lease, or monetize your personal or business data with third-party advertisers or data brokers.
            </p>
          </div>
        </section>

        {/* Section 5 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">5</span>
            Cookies and Analytics
          </h2>
          <p>
            We use essential session cookies to maintain your login state, remember your editor preferences, and ensure seamless navigation. We may use privacy-friendly aggregated analytics to monitor system performance and prevent server overloads.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">6</span>
            Your Rights & Data Deletion
          </h2>
          <p>
            You have full ownership of your data. You may at any time:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base">
            <li>Request a copy of your stored website and account data.</li>
            <li>Update or correct any inaccuracies in your profile.</li>
            <li>Request permanent deletion of your account, published websites, and associated records.</li>
          </ul>
          <p className="text-sm">
            To submit a data deletion or privacy request, email us at: <a href="mailto:[EDIT: CONTACT_EMAIL]" className="font-bold text-indigo-600 hover:underline">[EDIT: CONTACT_EMAIL]</a>.
          </p>
        </section>

        {/* Section 7 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">7</span>
            Policy Updates
          </h2>
          <p>
            We may update this Privacy Policy from time to time to reflect operational or regulatory changes. We will notify you of any material modifications by posting the updated policy on this page with a revised effective date.
          </p>
        </section>

        {/* Section 8 */}
        <section className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Mail className="w-5 h-5 text-indigo-600" />
            Contact Our Privacy Officer
          </h2>
          <p className="text-sm text-slate-600">
            If you have questions or concerns regarding this Privacy Policy or your data rights, please contact:
          </p>
          <div className="text-sm font-semibold space-y-1 text-slate-800">
            <p><strong>Brand / Platform:</strong> Sitezo</p>
            <p><strong>Email:</strong> <a href="mailto:[EDIT: CONTACT_EMAIL]" className="text-indigo-600 hover:underline">[EDIT: CONTACT_EMAIL]</a></p>
            <p><strong>Phone / WhatsApp:</strong> <a href="tel:[EDIT: CONTACT_PHONE]" className="text-indigo-600 hover:underline">[EDIT: CONTACT_PHONE]</a></p>
          </div>
        </section>

      </div>
    </div>
  );
}
