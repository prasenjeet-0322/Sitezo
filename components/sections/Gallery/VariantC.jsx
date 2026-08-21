"use client";
export default function GalleryVariantC({ data }) {
  const images = data.images || [];
  if (!images.length) return null;
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((img, i) => (
            <div key={i} className="break-inside-avoid">
              <img src={img} alt="Gallery" className="w-full rounded shadow-lg" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}