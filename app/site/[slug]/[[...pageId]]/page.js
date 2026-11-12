import { notFound } from "next/navigation";
import { db } from "../../../../lib/firebase";
import { collection, query, where, getDocs, updateDoc, increment } from "firebase/firestore";
import Link from "next/link";
import SectionRenderer from "../../../../components/SectionRenderer";
import SiteFooter from "../../../../components/SiteFooter";
import { resolveSitePage } from "../../../../lib/pageResolver";

// Legacy Templates
import ModernMinimal from "../../../../components/templates/ModernMinimal";
import BoldVibrant from "../../../../components/templates/BoldVibrant";
import ElegantClassic from "../../../../components/templates/ElegantClassic";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function DynamicSitePage({ params, searchParams }) {
  // Fix for Next.js 15/16: params and searchParams are promises
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const slug = resolvedParams.slug;
  const pageIdArray = resolvedParams.pageId || [];
  const queryPageId = typeof resolvedSearchParams?.pageId === 'string' ? resolvedSearchParams.pageId : '';
  const currentPageId = queryPageId || (pageIdArray.length > 0 ? pageIdArray[0] : 'home');
  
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

    // Check if site plan has expired (e.g. 1-day free trial or expired subscription)
    const isPlanExpired = data.planExpiryDate ? new Date(data.planExpiryDate) < new Date() : false;
    const isUnpublished = data.published === false && data.planStatus !== 'active';

    if (isPlanExpired || isUnpublished) {
      return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center font-sans">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="w-16 h-16 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-inner">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold mb-2 text-white">{data.business_name || 'Website Offline'}</h1>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              {isPlanExpired 
                ? "This website is currently offline because its plan period has ended. If you are the owner, please log in to your dashboard to renew or upgrade your plan." 
                : "This website has not been published yet. If you are the owner, please activate your plan in the editor to make it live."}
            </p>
            <div className="space-y-3">
              <Link 
                href="/dashboard/billing" 
                className="inline-flex items-center justify-center w-full px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.99]"
              >
                Owner Login / Upgrade Plan
              </Link>
              <Link 
                href="/" 
                className="inline-flex items-center justify-center w-full px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-xl text-xs transition-colors"
              >
                Powered by Sitezo
              </Link>
            </div>
          </div>
        </div>
      );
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
    const { page: currentPage } = resolveSitePage(data.pages, currentPageId);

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
          {currentPage.sections.map((section, index) => {
            const sectionData = {
              ...section.data,
              whatsapp_number: section.data?.whatsapp_number || data.whatsapp_number || data.whatsapp || '',
              business_name: section.data?.business_name || data.business_name || '',
            };
            return (
              <SectionRenderer 
                key={index}
                type={section.type}
                variant={section.variant}
                data={sectionData}
                themeColor={data.theme_color}
              />
            );
          })}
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
