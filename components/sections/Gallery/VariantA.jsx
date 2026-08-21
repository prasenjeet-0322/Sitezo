export default function GalleryVariantA({ data, themeColor }) {
  return (
    <div className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4" style={{ color: themeColor }}>
          Gallery Variant A
        </h2>
        <p className="text-slate-600">Placeholder for Gallery content.</p>
      </div>
    </div>
  );
}
