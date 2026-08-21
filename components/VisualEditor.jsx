"use client";

import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import SectionRenderer from './SectionRenderer';
import { Loader2, Monitor, Palette, CheckCircle, LayoutTemplate } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function VisualEditor({ initialData }) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [saving, setSaving] = useState(false);
  const [currentPageId, setCurrentPageId] = useState(data.pages[0]?.id || 'home');

  // Debounced save
  useEffect(() => {
    const saveChanges = async () => {
      setSaving(true);
      try {
        await updateDoc(doc(db, 'clients', data.id), {
          theme_color: data.theme_color,
          pages: data.pages
        });
      } catch (err) {
        console.error("Failed to save changes", err);
      } finally {
        setSaving(false);
      }
    };

    const timeout = setTimeout(saveChanges, 1000);
    return () => clearTimeout(timeout);
  }, [data]);

  const handlePublish = async () => {
    setSaving(true);
    try {
      await updateDoc(doc(db, 'clients', data.id), { published: true });
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
      setSaving(false);
    }
  };

  const updateVariant = (pageIndex, sectionIndex, newVariant) => {
    const newPages = [...data.pages];
    newPages[pageIndex].sections[sectionIndex].variant = newVariant;
    setData({ ...data, pages: newPages });
  };

  const currentPageIndex = data.pages.findIndex(p => p.id === currentPageId);
  const currentPage = data.pages[currentPageIndex];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-900">
      
      {/* SIDEBAR / TOOLBAR */}
      <div className="w-64 flex-shrink-0 bg-slate-900 text-white flex flex-col border-r border-slate-800">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Monitor className="w-5 h-5 text-blue-500" /> Sitezo Builder
          </div>
          <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
            {saving ? <><Loader2 className="w-3 h-3 animate-spin" /> Saving...</> : <><CheckCircle className="w-3 h-3 text-green-500" /> Saved</>}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-8">
          
          {/* Pages Nav */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2"><LayoutTemplate className="w-4 h-4"/> Pages</h3>
            <div className="space-y-1">
              {data.pages.map(page => (
                <button 
                  key={page.id}
                  onClick={() => setCurrentPageId(page.id)}
                  className={\`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors \${currentPageId === page.id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}\`}
                >
                  {page.title}
                </button>
              ))}
            </div>
          </div>

          {/* Theme Color */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2"><Palette className="w-4 h-4"/> Global Theme</h3>
            <input 
              type="color" 
              value={data.theme_color || '#3b82f6'}
              onChange={e => setData({...data, theme_color: e.target.value})}
              className="w-full h-10 p-0 rounded cursor-pointer border-0"
            />
            <div className="text-center text-xs font-mono mt-1 text-slate-400 uppercase">{data.theme_color || '#3b82f6'}</div>
          </div>

        </div>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handlePublish}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            Publish Site
          </button>
        </div>
      </div>

      {/* LIVE PREVIEW CANVAS */}
      <div className="flex-1 overflow-y-auto bg-slate-50 relative">
        <div className="min-h-full font-sans" style={{ '--theme-color': data.theme_color || '#3b82f6' }}>
          
          {/* Mock Navbar inside preview */}
          {data.pages.length > 1 && (
            <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                  <div className="font-extrabold text-xl tracking-tight" style={{ color: data.theme_color }}>
                    {data.business_name}
                  </div>
                  <div className="flex gap-6">
                    {data.pages.map((page) => (
                      <span 
                        key={page.id} 
                        className={\`text-sm font-medium transition-colors \${currentPageId === page.id ? 'opacity-100' : 'text-slate-500'}\`}
                        style={currentPageId === page.id ? { color: data.theme_color } : {}}
                      >
                        {page.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </nav>
          )}

          {/* Interactive Sections */}
          <main>
            {currentPage?.sections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="group relative border-b border-transparent hover:border-blue-300 transition-colors">
                
                {/* Variant Switcher Overlay */}
                <div className="absolute top-4 right-4 z-50 opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1 rounded-lg shadow-xl border border-slate-200 flex gap-1">
                  <span className="text-xs font-bold text-slate-400 py-1.5 px-2">Design:</span>
                  {['A', 'B', 'C'].map(v => (
                    <button
                      key={v}
                      onClick={() => updateVariant(currentPageIndex, sectionIndex, v)}
                      className={\`w-8 h-8 rounded-md font-bold text-sm transition-colors \${section.variant === v ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}\`}
                    >
                      {v}
                    </button>
                  ))}
                </div>

                {/* Render Section */}
                <div className={\`transition-all \${section.variant ? 'opacity-100' : 'opacity-0'}\`}>
                  <SectionRenderer 
                    type={section.type}
                    variant={section.variant}
                    data={data}
                    themeColor={data.theme_color}
                  />
                </div>
              </div>
            ))}
          </main>
          
          <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} {data.business_name}. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
