import Link from 'next/link';
import { RotateCcw, AlertTriangle, CheckCircle2, ChevronRight, HelpCircle, Mail, Store, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Cancellation & Refund Policy | Sitezo',
  description: 'Understand Sitezo cancellation and refund terms for platform subscriptions and customer storefront purchases.',
};

export default function RefundPolicyPage() {
  const lastUpdated = "September 4, 2026";

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen text-slate-800">
      {/* Header / Hero */}
      <div className="bg-slate-50 border-b border-slate-200 py-12 px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
            <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900">Refund Policy</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-bold mb-4">
            <RotateCcw className="w-3.5 h-3.5" /> Billing & Returns
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Cancellation & Refund Policy</h1>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            This policy outlines the cancellation and refund terms for <strong>Sitezo Platform Subscriptions</strong> as well as transactions on <strong>Client Hosted Storefronts</strong>.
          </p>
          <p className="mt-2 text-xs font-semibold text-slate-400">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-slate-700 leading-relaxed font-normal">
        
        {/* Scenario 1 */}
        <section className="p-6 sm:p-8 bg-slate-50 rounded-3xl border border-slate-200 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Scenario 1</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">Sitezo Platform Subscriptions</h2>
            </div>
          </div>

          <p>
            This section applies to subscription fees paid directly to Sitezo for using the website builder, templates, and hosting services (e.g., Monthly Plan at ₹299 or 6-Month Plan at ₹1,499):
          </p>

          <div className="space-y-3 pl-2">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
              <div className="text-sm sm:text-base">
                <strong>Cancellation Anytime:</strong> You may cancel your subscription renewal at any time via your account dashboard or by notifying our billing team. Once canceled, your plan will not automatically renew at the next billing cycle.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
              <div className="text-sm sm:text-base">
                <strong>Active Period Retention:</strong> Subscription fees for active periods are generally non-refundable once activated. Your website will remain live and fully accessible until the conclusion of the current paid billing cycle.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
              <div className="text-sm sm:text-base">
                <strong>Duplicate Charges & Billing Errors:</strong> In the event of a verified technical error, accidental duplicate charge, or unauthorized transaction, you are eligible for a 100% full refund if reported within <strong>[EDIT: 7 days]</strong> of the transaction date.
              </div>
            </div>
          </div>
        </section>

        {/* Scenario 2 */}
        <section className="p-6 sm:p-8 bg-blue-50/40 rounded-3xl border border-blue-200 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Scenario 2</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">End-Customer Purchases on Client Websites</h2>
            </div>
          </div>

          <p>
            This section applies to end-customers who purchase physical products, jewelry, digital goods, or services directly from a merchant website created and hosted on Sitezo (via the "Buy Now" or catalog ordering feature):
          </p>

          <div className="p-4 bg-white rounded-2xl border border-blue-200 text-sm space-y-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong>Client (Store Owner) Sole Responsibility:</strong> All product inquiries, order cancellations, damaged goods claims, replacements, and customer refunds are the sole legal responsibility of the <strong>individual business owner (client)</strong> operating that specific website.
              </div>
            </div>
            <p className="text-xs text-slate-500 pl-7">
              Sitezo operates solely as a software technology platform routing payment technology via Razorpay. Sitezo is not the retailer, manufacturer, or seller of goods listed on client websites and does not process end-customer product returns or merchant disputes.
            </p>
          </div>

          <p className="text-sm">
            <strong>For End-Customers:</strong> If you purchased an item on a website powered by Sitezo, please contact the store owner directly using the phone number, email address, or WhatsApp concierge displayed on their website.
          </p>
        </section>

        {/* How to Request a Refund */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-7 h-7 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0">3</span>
            How to Request a Subscription Refund
          </h2>
          <p>
            If you are a Sitezo subscriber seeking assistance with a subscription billing issue, please follow these steps:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-sm sm:text-base">
            <li>Send an email to <a href="mailto:[EDIT: CONTACT_EMAIL]" className="font-bold text-indigo-600 hover:underline">[EDIT: CONTACT_EMAIL]</a>.</li>
            <li>Use the subject line: <code>Subscription Refund Request - [Your Registered Email]</code>.</li>
            <li>Provide your Razorpay Payment ID / Order ID and a brief explanation of your request.</li>
            <li>Our support team will review and respond within <strong>24 to 48 business hours</strong>. Approved refunds are credited back to the original payment source within 5–7 business days according to bank processing timelines.</li>
          </ol>
        </section>

        {/* Contact info box */}
        <section className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Mail className="w-5 h-5 text-indigo-600" />
            Questions About Billing?
          </h2>
          <p className="text-sm text-slate-600">
            Reach out to our billing and customer success team for any questions regarding our policies:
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
