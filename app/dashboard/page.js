"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { db, auth } from '../../lib/firebase';
import { collection, query, where, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { Loader2, Plus, LogOut, LayoutDashboard, Settings, ExternalLink, Globe, Trash2, CreditCard, AlertCircle } from 'lucide-react';

export default function MySites() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [sites, setSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [highestPlan, setHighestPlan] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push('/login');
        return;
      }
      
      setUser(currentUser);
      
      try {
        const q = query(collection(db, 'clients'), where('ownerId', '==', currentUser.uid));
        const querySnapshot = await getDocs(q);
        
        const fetchedSites = [];
        querySnapshot.forEach((doc) => {
          fetchedSites.push({ id: doc.id, ...doc.data() });
        });
        
        let highest = null;
        fetchedSites.forEach(site => {
          if (site.planStatus === 'active' && site.planId) {
            if (!highest) highest = site.planId;
            else if (site.planId === '6month') highest = '6month';
          }
        });
        setHighestPlan(highest);
        setSites(fetchedSites);
      } catch (error) {
        console.error("Error fetching sites:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const handleDeleteSite = async (siteId, siteName) => {
    if (window.confirm(`Are you sure you want to delete ${siteName || 'this site'}? This action cannot be undone.`)) {
      try {
        await deleteDoc(doc(db, 'clients', siteId));
        setSites(sites.filter(site => site.id !== siteId));
      } catch (error) {
        console.error("Error deleting site:", error);
        alert("Failed to delete site. Please try again.");
      }
    }
  };

  const handleCreateClick = (e) => {
    e.preventDefault();
    const maxSites = highestPlan === '6month' ? 3 : 1;
    if (sites.length >= maxSites) {
      setShowLimitModal(true);
    } else {
      router.push('/create');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {showLimitModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl relative">
            <button onClick={() => setShowLimitModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 text-center mb-4">Limit Reached</h3>
            <p className="text-slate-600 text-center mb-8">
              {highestPlan === '6month' 
                ? "This plan contain only 3 websites."
                : "Upgrade your plan to add more business websites."}
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowLimitModal(false)} className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-colors">
                Close
              </button>
              {highestPlan !== '6month' && (
                <button onClick={() => router.push('/dashboard/billing')} className="flex-1 px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors">
                  Upgrade Plan
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sidebar Desktop */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col flex-shrink-0">
        <div className="p-6 border-b border-slate-100 flex items-center">
           <Image src="/logo-transparent.png" alt="Sitezo" width={180} height={64} className="h-8 w-auto object-contain origin-left" />
        </div>
        <div className="p-4 flex-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">Main Menu</p>
          <nav className="space-y-1">
            <button className="flex items-center gap-3 w-full px-3 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl font-bold transition-colors">
              <LayoutDashboard className="w-5 h-5" /> My Sites
            </button>
            <button 
              onClick={() => router.push('/dashboard/billing')}
              className="flex items-center gap-3 w-full px-3 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors"
            >
              <CreditCard className="w-5 h-5 text-slate-400" /> Billing
            </button>
            <button className="flex items-center justify-between w-full px-3 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors opacity-60 cursor-not-allowed">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-slate-400" /> Account Settings
              </div>
              <span className="text-[9px] bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded-full uppercase font-bold">Soon</span>
            </button>
          </nav>
        </div>
        <div className="mt-auto p-4 border-t border-slate-100">
          <button onClick={handleLogout} className="flex items-center gap-3 w-full px-3 py-2 text-slate-500 hover:text-slate-900 transition-colors font-medium">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative p-6 sm:p-10">
        <div className="max-w-6xl mx-auto">
          {/* Mobile Header */}
          <div className="md:hidden flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
             <div className="flex items-center">
                <Image src="/logo-transparent.png" alt="Sitezo" width={150} height={50} className="h-7 w-auto object-contain origin-left" />
             </div>
             <button onClick={handleLogout}><LogOut className="w-5 h-5 text-slate-500"/></button>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">My Sites</h1>
              <p className="text-slate-500 mt-1">Manage and edit your created websites.</p>
            </div>
            
            <button onClick={handleCreateClick} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-sm">
              <Plus className="w-5 h-5" />
              Create New Site
            </button>
          </div>

          {sites.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No sites found</h3>
              <p className="text-slate-500 mb-6 max-w-sm mx-auto">You haven't created any websites yet. Start building your online presence today!</p>
              <button onClick={handleCreateClick} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold inline-flex items-center gap-2 transition-colors shadow-sm">
                <Plus className="w-5 h-5" />
                Create Your First Site
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sites.map((site) => (
                <div key={site.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                  <div className="h-32 bg-slate-100 relative overflow-hidden flex items-center justify-center group">
                    {site.theme_color && (
                      <div className="absolute inset-0 opacity-20" style={{ backgroundColor: site.theme_color }}></div>
                    )}
                    <Globe className="w-10 h-10 text-slate-300 relative z-10" />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-slate-900 truncate pr-4">{site.business_name || site.businessType || 'Untitled Site'}</h3>
                      {site.planStatus === 'active' ? (
                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Active</span>
                      ) : (
                        <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Pending</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 mb-4">{site.slug}.sitezo.com</p>
                    
                    <div className="mt-auto pt-4 border-t border-slate-100 flex gap-2">
                      <button 
                        onClick={() => handleDeleteSite(site.id, site.business_name)}
                        className="flex-none bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                        title="Delete Site"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <Link href={`/preview/${site.slug}`} className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-center py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1">
                        Editor <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
