import { notFound } from "next/navigation";
import { db } from "../../../../lib/firebase";
import { collection, query, where, getDocs, updateDoc, increment } from "firebase/firestore";
import Link from "next/link";
import SectionRenderer from "../../../../components/SectionRenderer";
import SiteFooter from "../../../../components/SiteFooter";

// Legacy Templates
import ModernMinimal from "../../../../components/templates/ModernMinimal";
import BoldVibrant from "../../../../components/templates/BoldVibrant";
import ElegantClassic from "../../../../components/templates/ElegantClassic";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function DynamicSitePage({ params }) {
  // Fix for Next.js 15: params is a promise
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const pageIdArray = resolvedParams.pageId || [];
  const currentPageId = pageIdArray.length > 0 ? pageIdArray[0] : 'home';
  
  if (!slug) {
    notFound();
  }

  try {
    const q = query(collection(db, "clients"), where("slug", "==", slug));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      return <div className="p-8 text-red-500">Error: No document found for slug: {slug}</div>;
    }
    
    const doc = querySnapshot.docs[0];
    const data = { id: doc.id, ...doc.data() };
    
    // Asynchronously increment page views without blocking the render
    try {
      updateDoc(doc.ref, {
        pageViews: increment(1)
      }).catch(err => console.error("Failed to increment views (might be blocked by rules):", err));
    } catch (e) {
      // ignore
    }
    
    // BACKWARDS COMPATIBILITY: Legacy Fixed Templates
    if (!data.pages) {
      switch (data.templateId) {
        case 'bold-vibrant':
          return <BoldVibrant data={data} />;
        case 'elegant-classic':
          return <ElegantClassic data={data} />;
        case 'modern-minimal':
        default:
          return <ModernMinimal data={data} />;
      }
    }

    // NEW SYSTEM: Modular Section Builder
    const currentPage = data.pages.find(p => p.id === currentPageId);

    if (!currentPage) {
      return <div className="p-8 text-red-500">Error: Page not found in pages array for id: {currentPageId}</div>;
    }

    const hasCustomNavbar = currentPage.sections.some(s => s.type === 'Navbar');
    const hasCustomFooter = currentPage.sections.some(s => s.type === 'Footer');

    return (
      <div className="min-h-screen flex flex-col font-sans" style={{ '--theme-color': data.theme_color || '#3b82f6' }}>
        
        {/* Modular Site Navigation */}
        {!hasCustomNavbar && data.pages.length > 1 && (
          <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="font-extrabold text-xl tracking-tight" style={{ color: data.theme_color }}>
                  {data.business_name}
                </div>
                <div className="flex gap-6">
                  {data.pages.map((page) => (
                    <Link 
                      key={page.id} 
                      href={`/site/${slug}${page.id === 'home' ? '' : `/${page.id}`}`}
                      className={`text-sm font-medium transition-colors hover:opacity-70 ${currentPageId === page.id ? 'opacity-100' : 'text-slate-500'}`}
                      style={currentPageId === page.id ? { color: data.theme_color } : {}}
                    >
                      {page.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        )}

        {/* Dynamic Section Rendering */}
        <main className="flex-1">
          {currentPage.sections.map((section, index) => (
            <SectionRenderer 
              key={index}
              type={section.type}
              variant={section.variant}
              data={section.data || {}}
              themeColor={data.theme_color}
            />
          ))}
        </main>
        
        {/* Dynamic Footer */}
        {!hasCustomFooter && <SiteFooter data={data} currentSlug={slug} />}
      </div>
    );

  } catch (error) {
    console.error("Error fetching data on server:", error);
    return <div className="p-8 text-red-500 font-mono break-words">Firebase Server Error: {error.message}</div>;
  }
}
