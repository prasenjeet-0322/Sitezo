"use client";
export default function ContactVariantC({ data, themeColor }) {
  return (
    <section id="contact" className="py-24 bg-[#f8f5f2]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-serif mb-12">Reservations & Inquiries</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 shadow-xl border border-slate-200">
          <div className="bg-white p-12">
            <div className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Phone</div>
            <div className="text-2xl text-slate-900">{data.contact_phone}</div>
          </div>
          <div className="bg-white p-12">
            <div className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Email</div>
            <div className="text-2xl text-slate-900">{data.contact_email}</div>
          </div>
        </div>
      </div>
    </section>
  );
}