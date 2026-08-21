"use client";
import dynamic from 'next/dynamic';

const OrbitImages = dynamic(() => import('../../reactbits/OrbitImages'), { ssr: false });

export default function GalleryVariantB({ data }) {
  const images = data.images || [];
  if (!images.length) return null;
  return (
    <section id="gallery" className="py-2 bg-slate-900">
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
        <div className="flex overflow-x-auto gap-4 px-4 snap-x py-12 hide-scrollbar">
          {images.map((img, i) => (
            <div key={i} className="flex-none w-[80vw] md:w-[40vw] h-[60vh] snap-center rounded-2xl overflow-hidden relative group">
              <img src={img} alt="Gallery" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}