import Link from 'next/link';
import { FileText, ShieldAlert, CreditCard, Scale, CheckCircle2, ChevronRight, AlertCircle, HelpCircle } from 'lucide-react';

export const metadata = {
  title: 'Terms of Service | Sitezo',
  description: 'Terms and conditions governing the use of the Sitezo website building and hosting platform.',
};

export default function TermsOfServicePage() {
  const lastUpdated = "September 4, 2026";

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen text-slate-800">
      {/* Header / Hero */}
      <div className="bg-slate-50 border-b border-slate-200 py-12 px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
            <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900">Terms of Service</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-bold mb-4">
            <FileText className="w-3.5 h-3.5" /> Platform Agreement
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Terms of Service</h1>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Please read these terms and conditions carefully before using the <strong>Sitezo</strong> platform and services.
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
            Service Description
          </h2>
          <p>
            <strong>Sitezo</strong> provides a cloud-based visual website builder, e-commerce catalog management software, and high-performance website hosting platform. Our service allows individuals and businesses to build, design, publish, and manage custom websites on a subscription basis using pre-designed templates, AI-assisted tools, and visual editing interfaces.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">2</span>
            Subscription Plans & Billing
          </h2>
          <p>
            Access to published live websites is provided via recurring subscription plans. All subscription fees are billed in Indian Rupees (INR) through our authorized payment gateway partner, <strong>Razorpay</strong>:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">Monthly Plan</span>
              <h3 className="text-2xl font-black text-slate-900">₹299 <span className="text-sm font-normal text-slate-500">/ month</span></h3>
              <p className="text-xs text-slate-500 mt-2">Billed monthly. Includes 1 live website, SSL, and instant catalog management.</p>
            </div>
            <div className="p-4 bg-indigo-50/40 rounded-2xl border border-indigo-200">
              <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider block mb-1">6-Month Growth Plan</span>
              <h3 className="text-2xl font-black text-slate-900">₹1,499 <span className="text-sm font-normal text-slate-500">/ 6 months</span></h3>
              <p className="text-xs text-slate-500 mt-2">Billed semi-annually. Includes up to 3 live websites and priority support.</p>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            By subscribing, you authorize Razorpay and Sitezo to charge your chosen payment method for the applicable subscription fees.
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">3</span>
            Non-Renewal & Grace Period
          </h2>
          <p>
            Subscribers may cancel their subscription renewal at any time through their Sitezo dashboard or by contacting support. In the event of non-renewal or failed payment:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
            <li><strong>7-Day Grace Period:</strong> You will be granted a 7-day grace period to update your billing details without interruption to your live website.</li>
            <li><strong>Website Suspension:</strong> If payment is not completed after the grace period, your live website will be temporarily suspended and taken offline.</li>
            <li><strong>Data Retention:</strong> Your site configuration and content will be retained securely in your account for a minimum of 60 days, allowing you to reactivate your website at any time upon renewing your subscription.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">4</span>
            Acceptable Use Policy
          </h2>
          <p>
            You agree to use Sitezo only for lawful purposes. You must not upload, post, host, or transmit any content that:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base">
            <li>Is unlawful, fraudulent, defamatory, obscene, pornographic, harassing, or discriminatory.</li>
            <li>Infringes on copyrights, trademarks, trade secrets, or intellectual property rights of others.</li>
            <li>Contains malware, viruses, phishing mechanisms, or malicious code.</li>
            <li>Promotes deceptive schemes, counterfeit goods, or unauthorized financial services.</li>
          </ul>
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2.5 text-sm text-amber-900">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <span>Sitezo reserves the right to immediately suspend or terminate any website or account found in violation of this Acceptable Use Policy without prior notice or refund.</span>
          </div>
        </section>

        {/* Section 5 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">5</span>
            Intellectual Property & Content Ownership
          </h2>
          <ul className="space-y-3 pl-2">
            <li className="flex items-start gap-2.5 text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
              <span><strong>Your Content:</strong> You retain 100% full ownership, intellectual property rights, and copyright to all business content, logos, images, copy, and product catalog media you upload to Sitezo.</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
              <span><strong>Sitezo Platform & Templates:</strong> Sitezo retains all rights, title, and ownership in and to the platform codebase, software, editor design, UI components, and underlying website templates.</span>
            </li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">6</span>
            Payment Collection & "Buy Now" Feature Responsibilities
          </h2>
          <p>
            If you enable payment collection or the "Buy Now" order feature on your hosted website:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base">
            <li>You are solely responsible for the authenticity, legality, quality, delivery, and pricing of the products or services sold to your end-customers.</li>
            <li><strong>Technology Facilitator:</strong> Sitezo acts strictly as a technology platform that routes payment flows through Razorpay. Sitezo is not a merchant of record, retailer, or party to transactions between you and your end-customers.</li>
            <li>You are responsible for displaying accurate customer service contact details, return policies, and order fulfillment timelines on your storefront.</li>
          </ul>
        </section>

        {/* Section 7 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">7</span>
            Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by applicable law, Sitezo and its affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, revenue, data, or business opportunities, arising out of or related to your use of the platform, temporary downtime beyond reasonable control, or disputes between you and your end-customers.
          </p>
        </section>

        {/* Section 8 */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">8</span>
            Governing Law & Dispute Resolution
          </h2>
          <p>
            These Terms of Service shall be governed by and construed in accordance with the laws of <strong>India</strong>. Any legal disputes or claims arising out of or relating to the service shall be subject to the exclusive jurisdiction of the competent courts in India.
          </p>
        </section>

        {/* Section 9 */}
        <section className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Scale className="w-5 h-5 text-indigo-600" />
            Contact for Legal Inquiries
          </h2>
          <p className="text-sm text-slate-600">
            For questions regarding these Terms or to report violations, please contact us:
          </p>
          <div className="text-sm font-semibold space-y-1 text-slate-800">
            <p><strong>Platform:</strong> Sitezo</p>
            <p><strong>Email:</strong> <a href="mailto:[EDIT: CONTACT_EMAIL]" className="text-indigo-600 hover:underline">[EDIT: CONTACT_EMAIL]</a></p>
            <p><strong>Phone / WhatsApp:</strong> <a href="tel:[EDIT: CONTACT_PHONE]" className="text-indigo-600 hover:underline">[EDIT: CONTACT_PHONE]</a></p>
          </div>
        </section>

      </div>
    </div>
  );
}
