"use client";
import dynamic from 'next/dynamic';

const OrbitImages = dynamic(() => import('../../reactbits/OrbitImages'), { ssr: false });

export default function AboutVariantC({ data, themeColor }) {
  return (
    <section id="about" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row gap-12">
        <div className="flex-1 border-l-4 pl-8" style={{ borderColor: themeColor }}>
          <h2 className="text-4xl font-serif mb-6">Our Heritage</h2>
          <p className="text-lg text-slate-300 leading-loose">
            {data.about_text || 'A legacy of quality and tradition.'}
          </p>
        </div>
        {data.imageEffect === 'orbit' ? (
          <div className="flex-1 flex justify-center items-center h-[500px]">
            <OrbitImages 
              images={[
                "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80",
                "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=400&q=80",
                "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&w=400&q=80",
                "https://images.unsplash.com/photo-1590846406792-0adc7f928a18?auto=format&fit=crop&w=400&q=80",
                "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80"
              ]}
              radius={200}
              itemSize={90}
              responsive={true}
            />
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80" alt="Detail 1" className="w-full h-48 object-cover rounded" />
            <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=400&q=80" alt="Detail 2" className="w-full h-48 object-cover rounded mt-8" />
          </div>
        )}
      </div>
    </section>
  );
}