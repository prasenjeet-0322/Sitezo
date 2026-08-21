"use client";
export default function ContactVariantB({ data, themeColor }) {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div>
          <h2 className="text-5xl font-black mb-4">Let's Talk.</h2>
          <p className="text-xl text-slate-400">Ready to start your next project?</p>
        </div>
        <div className="mt-8 md:mt-0 flex flex-col gap-4 text-right">
          <div className="text-3xl font-bold" style={{ color: themeColor }}>{data.contact_phone}</div>
          <div className="text-xl text-slate-300">{data.contact_email}</div>
        </div>
      </div>
    </section>
  );
}