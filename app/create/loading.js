export default function Loading() {
  return (
    <div className="min-h-screen bg-[#f8f9ff] flex flex-col items-center justify-center p-4">
      <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4" />
      <p className="text-slate-600 text-sm font-semibold animate-pulse">Loading builder...</p>
    </div>
  );
}

