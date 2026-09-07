"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { db, auth } from '../../lib/firebase';
import { collection, query, where, getDocs, doc, deleteDoc, getDoc, setDoc } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { Loader2, Plus, LogOut, LayoutDashboard, Settings, ExternalLink, Globe, Trash2, CreditCard, AlertCircle, Eye, Edit3, Sparkles, Clock, ArrowRight, AlertTriangle } from 'lucide-react';

// Helper to compute plan expiration countdown
const getExpiryNotificationInfo = (sites, userSub) => {
  const now = new Date();
  let nearestExpiring = null;
  let minDiffDays = Infinity;

  // Check user subscription first
  if (userSub && userSub.planStatus === 'active' && userSub.planExpiryDate) {
    const exp = new Date(userSub.planExpiryDate);
    const diffMs = exp.getTime() - now.getTime();
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    if (diffMs > 0 && diffDays <= 3) {
      minDiffDays = diffDays;
      nearestExpiring = {
        name: 'Account Subscription',
        planId: userSub.planId,
        diffDays: Math.max(1, diffDays),
        expiryDate: exp.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      };
    }
  }

  // Check client sites
  sites.forEach(site => {
    if (site.planStatus === 'active' && site.planExpiryDate) {
      const exp = new Date(site.planExpiryDate);
      const diffMs = exp.getTime() - now.getTime();
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      if (diffMs > 0 && diffDays <= 3 && diffDays < minDiffDays) {
        minDiffDays = diffDays;
        nearestExpiring = {
          name: site.business_name || site.businessType || 'Your Website',
          planId: site.planId,
          diffDays: Math.max(1, diffDays),
          expiryDate: exp.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
        };
      }
    }
  });

  return nearestExpiring;
};

export default function MySites() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [sites, setSites] = useState([]);
  const [userSub, setUserSub] = useState(null);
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
        // 1. Fetch user doc for persistent subscription
        const userDocRef = doc(db, 'users', currentUser.uid);
        let subData = null;
        try {
          const userSnap = await getDoc(userDocRef);
          if (userSnap.exists() && userSnap.data()?.subscription) {
            subData = userSnap.data().subscription;
            setUserSub(subData);
          }
        } catch (e) {
          console.warn("Could not read user subscription doc:", e);
        }

        // 2. Query sites
        const q = query(collection(db, 'clients'), where('ownerId', '==', currentUser.uid));
        const querySnapshot = await getDocs(q);
        
        const fetchedSites = [];
        let siteWithActivePlan = null;
        querySnapshot.forEach((docSnap) => {
          const s = { id: docSnap.id, ...docSnap.data() };
          fetchedSites.push(s);
          if (s.planStatus === 'active' && s.planId) {
            if (!siteWithActivePlan || s.planId === '6month') {
              siteWithActivePlan = s;
            }
          }
        });

        // If an active plan was found on a site but not in user doc, sync it to user doc
        if (!subData && siteWithActivePlan) {
          subData = {
            planId: siteWithActivePlan.planId,
            planStatus: 'active',
            planStartDate: siteWithActivePlan.planStartDate || siteWithActivePlan.createdAt || new Date().toISOString(),
            planExpiryDate: siteWithActivePlan.planExpiryDate,
            durationDays: siteWithActivePlan.planId === '6month' ? 180 : 30
          };
          setUserSub(subData);
          try {
            await setDoc(userDocRef, { subscription: subData }, { merge: true });
          } catch (e) {}
        }
        
        let highest = null;
        if (subData && subData.planStatus === 'active' && (!subData.planExpiryDate || new Date(subData.planExpiryDate) > new Date())) {
          highest = subData.planId;
        } else if (siteWithActivePlan) {
          highest = siteWithActivePlan.planId;
        }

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

  const expiringSoonInfo = getExpiryNotificationInfo(sites, userSub);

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
          <Image 
            src="/logo-transparent.png" 
            alt="Sitezo" 
            width={150} 
            height={50} 
            className="h-8 w-auto object-contain origin-left"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/logo.png";
            }}
          />
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-indigo-50 text-indigo-700 rounded-xl font-bold text-sm">
            <LayoutDashboard className="w-4 h-4" /> My Sites
          </Link>
          <Link href="/dashboard/billing" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium text-sm transition-colors">
            <CreditCard className="w-4 h-4" /> Billing & Plans
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600 uppercase">
              {user?.email?.[0] || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-slate-900 truncate">{user?.email}</p>
              <p className="text-[10px] text-slate-500 capitalize">{highestPlan ? `${highestPlan} Plan` : 'Free Account'}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 w-full px-3 py-2 text-slate-500 hover:text-slate-900 transition-colors font-medium text-xs">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="max-w-6xl mx-auto py-8 px-4 sm:px-8">
           
           {/* Mobile Header */}
           <div className="md:hidden flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
              <div className="flex items-center">
                 <Image src="/logo-transparent.png" alt="Sitezo" width={150} height={50} className="h-7 w-auto object-contain origin-left" />
              </div>
              <button onClick={handleLogout}><LogOut className="w-5 h-5 text-slate-500"/></button>
           </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">My Sites</h1>
              <p className="text-slate-500 mt-1">Manage and edit your created websites.</p>
            </div>
            
            <button onClick={handleCreateClick} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-sm">
              <Plus className="w-5 h-5" />
              Create New Site
            </button>
          </div>

          {/* 1. Expiring Soon (3 Days Warning) Customized Notification Banner */}
          {expiringSoonInfo && (
            <div className="mb-6 p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/15 border-2 border-amber-400 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs animate-in fade-in">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Clock className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-extrabold text-slate-900">Plan Ending Soon!</h4>
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-amber-300 uppercase tracking-wider">
                      {expiringSoonInfo.diffDays === 1 ? '1 Day Left' : `${expiringSoonInfo.diffDays} Days Left`}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1">
                    Your subscription for <strong>{expiringSoonInfo.name}</strong> will end on <strong>{expiringSoonInfo.expiryDate}</strong>. Upgrade or renew it now to continue uninterrupted service.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => router.push('/dashboard/billing')} 
                className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-xs rounded-xl transition-all shrink-0 shadow-md flex items-center gap-1.5"
              >
                <span>Renew / Upgrade Plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* 2. Expired Warning Banner */}
          {sites.some(s => s.planExpiryDate && new Date(s.planExpiryDate) < new Date()) && (
            <div className="mb-8 p-4 sm:p-5 bg-red-50 border border-red-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-700 border border-red-500/20 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Plan Period Ended</h4>
                  <p className="text-xs text-slate-600 mt-0.5">Your website is currently offline. Upgrade or renew your plan to keep your site visible and active.</p>
                </div>
              </div>
              <button 
                onClick={() => router.push('/dashboard/billing')} 
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition-all shrink-0 shadow-sm"
              >
                Upgrade Plan Now
              </button>
            </div>
          )}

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
              {sites.map((site) => {
                // Extract hero section data from pages
                const firstPage = site.pages?.[0];
                const heroSection = firstPage?.sections?.find(s => (s.type || '').toLowerCase() === 'hero') || firstPage?.sections?.[0];
                const heroData = heroSection?.data || {};
                const heroImage = heroData.hero_image || heroData.image || firstPage?.sections?.find(s => (s.type || '').toLowerCase() === 'products')?.data?.products?.[0]?.image || 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80';
                const heroHeading = heroData.heading || site.business_name || site.businessType || 'My Website';
                const themeColor = site.theme_color || '#3b82f6';
                
                const now = new Date();
                const expDate = site.planExpiryDate ? new Date(site.planExpiryDate) : null;
                const isSiteExpired = expDate ? expDate < now : false;
                const diffMs = expDate ? expDate.getTime() - now.getTime() : 0;
                const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
                const isSiteExpiringSoon = !isSiteExpired && expDate && diffDays <= 3;

                return (
                  <div key={site.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300 group">
                    {/* Hero Section Banner Preview with clickable link */}
                    <a 
                      href={`/site/${site.slug}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="h-36 bg-slate-900 relative overflow-hidden flex flex-col justify-end p-4 group/banner cursor-pointer"
                      title="Click to open live website"
                    >
                      {/* Background Hero Image with subtle zoom */}
                      <img 
                        src={heroImage} 
                        alt={heroHeading}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80";
                        }}
                        className="absolute inset-0 w-full h-full object-cover group-hover/banner:scale-105 transition-transform duration-700 opacity-90" 
                      />
                      
                      {/* Gradient Dark Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                      
                      {/* Floating View Live Badge on hover */}
                      <div className="absolute top-3 right-3 z-10 opacity-0 group-hover/banner:opacity-100 transition-opacity">
                        <span className="bg-white/95 backdrop-blur-sm text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1">
                          <Eye className="w-3 h-3 text-blue-600" /> {isSiteExpired ? 'Offline' : 'View Live'}
                        </span>
                      </div>

                      {/* Hero Heading Snippet inside banner */}
                      <div className="relative z-10">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-white/80 block mb-0.5" style={{ color: themeColor }}>
                          {site.businessType || 'Website'}
                        </span>
                        <h4 className="text-white text-sm font-black leading-tight line-clamp-1 group-hover/banner:text-blue-300 transition-colors">
                          {heroHeading}
                        </h4>
                      </div>
                    </a>

                    <div className="p-5 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-1.5 gap-2">
                        <h3 className="text-base font-bold text-slate-900 truncate pr-1">{site.business_name || site.businessType || 'Untitled Site'}</h3>
                        <div className="flex items-center gap-1 shrink-0">
                          {isSiteExpired ? (
                            <span className="bg-red-50 text-red-700 border border-red-200 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">Expired</span>
                          ) : isSiteExpiringSoon ? (
                            <span className="bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                              <Clock className="w-3 h-3 text-amber-600 animate-pulse" />
                              {diffDays === 1 ? '1d left' : `${diffDays}d left`}
                            </span>
                          ) : site.planStatus === 'active' ? (
                            <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                              {site.planId === 'free-trial' ? '1-Day Trial' : 'Active'}
                            </span>
                          ) : (
                            <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">Pending</span>
                          )}
                        </div>
                      </div>

                      {/* Clickable Website Subdomain Link */}
                      <div className="mb-4">
                        <a 
                          href={`/site/${site.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-blue-600 hover:text-blue-800 hover:underline transition-colors group/link truncate max-w-full"
                          title="Click to open live site in a new tab"
                        >
                          <Globe className="w-3.5 h-3.5 text-blue-500 shrink-0 group-hover/link:rotate-12 transition-transform" />
                          <span className="truncate">{site.slug}.sitezo.com</span>
                          <ExternalLink className="w-3 h-3 text-slate-400 group-hover/link:text-blue-600 shrink-0" />
                        </a>
                      </div>
                      
                      {/* Action Footer */}
                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center gap-2">
                        <button 
                          onClick={() => handleDeleteSite(site.id, site.business_name)}
                          className="flex-none bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-center"
                          title="Delete Site"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        
                        <a
                          href={`/site/${site.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Eye className="w-3.5 h-3.5" /> View Live
                        </a>

                        <Link 
                          href={`/preview/${site.slug}`} 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 active:scale-95"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Editor
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
