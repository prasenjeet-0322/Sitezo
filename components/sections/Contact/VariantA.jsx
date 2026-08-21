"use client";
export default function ContactVariantA({ data, themeColor }) {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold mb-8">Get In Touch</h2>
        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16">
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 flex-1">
            <h3 className="text-sm uppercase font-bold text-slate-500 mb-2">Email Us</h3>
            <a href={`mailto:${data.contact_email}`} className="text-xl font-bold hover:underline" style={{ color: themeColor }}>{data.contact_email || 'hello@example.com'}</a>
          </div>
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 flex-1">
            <h3 className="text-sm uppercase font-bold text-slate-500 mb-2">Call Us</h3>
            <a href={`tel:${data.contact_phone}`} className="text-xl font-bold hover:underline" style={{ color: themeColor }}>{data.contact_phone || '555-123-4567'}</a>
          </div>
        </div>
      </div>
    </section>
  );
}