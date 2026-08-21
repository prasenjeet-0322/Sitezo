"use client";
import dynamic from 'next/dynamic';

const OrbitImages = dynamic(() => import('../../reactbits/OrbitImages'), { ssr: false });

export default function GalleryVariantA({ data }) {
  const images = data.images || [];
  if (!images.length) return null;
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-12 text-center">Gallery</h2>
        {data.imageEffect === 'orbit' ? (
          <div className="w-full flex justify-center items-center min-h-[600px] py-12">
            <OrbitImages 
              images={images}
              radius={250}
              itemSize={100}
              responsive={true}
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden bg-slate-100">
                <img src={img} alt="Gallery" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}