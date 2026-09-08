"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { db, auth } from '../../../lib/firebase';
import { collection, query, where, getDocs, doc, getDoc, setDoc } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { Loader2, LogOut, LayoutDashboard, Settings, CreditCard, CheckCircle2, AlertCircle, Calendar, Clock, Sparkles, ShieldCheck, ArrowRight, AlertTriangle, Globe } from 'lucide-react';
import { plans, getPlan } from '../../../lib/plans';

export default function BillingPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [sites, setSites] = useState([]);
  const [userSubscription, setUserSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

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
          }
        } catch (e) {
          console.warn("Could not read user subscription doc:", e);
        }

        // 2. Fetch sites owned by user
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
          try {
            await setDoc(userDocRef, { subscription: subData }, { merge: true });
          } catch (e) {}
        }

        setUserSubscription(subData);
        setSites(fetchedSites);
      } catch (error) {
        console.error("Error fetching billing details:", error);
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
      </div>
    );
  }

  // Determine current active plan from user account or sites
  let activePlanId = null;
  let activePlanMeta = null;

  if (userSubscription && userSubscription.planStatus === 'active') {
    const isNotExpired = !userSubscription.planExpiryDate || new Date(userSubscription.planExpiryDate) > new Date();
    if (isNotExpired) {
      activePlanId = userSubscription.planId;
      activePlanMeta = userSubscription;
    }
  }

  // Fallback to active site if any
  if (!activePlanId) {
    sites.forEach(site => {
      if (site.planStatus === 'active' && site.planId) {
        if (!activePlanId) {
          activePlanId = site.planId;
          activePlanMeta = site;
        } else if (site.planId === '6month') {
          activePlanId = '6month';
          activePlanMeta = site;
        }
      }
    });
  }

  const activePlanDetails = activePlanId ? getPlan(activePlanId) : null;

  // Format Date Helper
  const formatDate = (dateInput) => {
    if (!dateInput) return null;
    try {
      const d = typeof dateInput === 'string' ? new Date(dateInput) : (dateInput.toDate ? dateInput.toDate() : new Date(dateInput));
      if (isNaN(d.getTime())) return null;
      return d.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return null;
    }
  };

  // Determine Plan Start and Expiry Dates
  let startDateFormatted = null;
  let expiryDateFormatted = null;
  let daysRemaining = null;

  if (activePlanDetails && activePlanMeta) {
    let sDate = null;
    if (activePlanMeta.planStartDate) {
      sDate = new Date(activePlanMeta.planStartDate);
    } else if (activePlanMeta.createdAt) {
      sDate = typeof activePlanMeta.createdAt === 'string' ? new Date(activePlanMeta.createdAt) : (activePlanMeta.createdAt.toDate ? activePlanMeta.createdAt.toDate() : new Date());
    } else {
      sDate = new Date();
    }

    startDateFormatted = formatDate(sDate);

    let eDate = null;
    if (activePlanMeta.planExpiryDate) {
      eDate = new Date(activePlanMeta.planExpiryDate);
    } else {
      const durationDays = activePlanDetails.durationDays || (activePlanDetails.id === '6month' ? 180 : 30);
      eDate = new Date(sDate.getTime() + durationDays * 24 * 60 * 60 * 1000);
    }

    expiryDateFormatted = formatDate(eDate);

    if (eDate) {
      const now = new Date();
      const diffTime = eDate - now;
      daysRemaining = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    }
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar Desktop */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col flex-shrink-0">
        <div className="p-6 border-b border-slate-100 flex items-center">
           <Image src="/logo-transparent.png" alt="Sitezo" width={180} height={64} className="h-8 w-auto object-contain origin-left" />
        </div>
        <div className="p-4 flex-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">Main Menu</p>
          <nav className="space-y-1">
            <button onClick={() => router.push('/dashboard')} className="flex items-center gap-3 w-full px-3 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
              <LayoutDashboard className="w-5 h-5 text-slate-400" /> My Sites
            </button>
            <button className="flex items-center gap-3 w-full px-3 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl font-bold transition-colors">
              <CreditCard className="w-5 h-5" /> Billing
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

          <div className="mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Billing & Plans</h1>
            <p className="text-slate-500 mt-1">Manage your subscriptions and upgrade your account.</p>
          </div>

          {/* 3 Days Remaining Warning Banner */}
          {daysRemaining !== null && daysRemaining <= 3 && daysRemaining > 0 && (
            <div className="mb-8 p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/15 border-2 border-amber-400 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs animate-in fade-in">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Clock className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-extrabold text-slate-900">Plan Ending Soon!</h4>
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-amber-300 uppercase tracking-wider">
                      {daysRemaining === 1 ? '1 Day Left' : `${daysRemaining} Days Remaining`}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1">
                    Your <strong>{activePlanDetails?.name || 'subscription'}</strong> is going to end on <strong>{expiryDateFormatted}</strong>. Upgrade or renew it now to continue uninterrupted website hosting.
                  </p>
                </div>
              </div>
              <a 
                href="#available-plans" 
                className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-xs rounded-xl transition-all shrink-0 shadow-md flex items-center gap-1.5"
              >
                <span>Renew / Upgrade Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* Current Plan Section */}
          <section className="mb-12">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Current Plan</h2>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs">
              {activePlanDetails ? (
                <div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <h3 className="text-xl font-extrabold text-slate-900">{activePlanDetails.name}</h3>
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Active
                        </span>
                      </div>
                      <p className="text-sm text-slate-500">
                        Your subscription is active and provides hosting for {activePlanDetails.id === '6month' ? 'up to 3 custom websites' : '1 custom website'}.
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <p className="text-3xl font-black text-slate-900">₹{activePlanDetails.price}</p>
                      <p className="text-xs text-slate-500 font-semibold">{activePlanDetails.period}</p>
                    </div>
                  </div>

                  {/* Plan Start & Expiry Dates Info Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Plan Started</span>
                      </div>
                      <p className="text-base font-bold text-slate-900 mt-0.5">
                        {startDateFormatted || 'Recent'}
                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <Clock className="w-4 h-4 text-indigo-600" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Renews / Ends On</span>
                      </div>
                      <p className="text-base font-bold text-slate-900 mt-0.5">
                        {expiryDateFormatted || 'Auto-renewing'}
                      </p>
                    </div>

                    <div className="bg-indigo-50/60 rounded-xl p-4 border border-indigo-100/80">
                      <div className="flex items-center gap-2 text-indigo-600 mb-1">
                        <Sparkles className="w-4 h-4" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-800">Status</span>
                      </div>
                      <p className="text-base font-bold text-indigo-900 mt-0.5 flex items-center gap-1.5">
                        {daysRemaining !== null ? `${daysRemaining} Days Left` : 'Active Period'}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4 text-slate-600">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-6 h-6 text-slate-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">No Active Subscription</h3>
                    <p className="text-sm text-slate-500">You are currently on a free or pending tier. Upgrade to publish your sites.</p>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Available Plans Section */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Available Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <div 
                  key={plan.id}
                  className={`bg-white rounded-2xl border p-6 flex flex-col relative transition-all ${
                    plan.highlight ? 'border-indigo-500 shadow-md ring-1 ring-indigo-500' : 'border-slate-200 shadow-sm hover:border-indigo-200'
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute top-0 right-6 -translate-y-1/2">
                      <span className={`text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm ${plan.id === 'free-trial' ? 'bg-emerald-600' : 'bg-gradient-to-r from-indigo-500 to-purple-500'}`}>
                        {plan.badge}
                      </span>
                    </div>
                  )}
                  
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                    <p className="text-sm text-slate-500 mt-1 h-10">{plan.desc}</p>
                  </div>
                  
                  <div className="mb-6 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-slate-900">₹{plan.price}</span>
                    <span className="text-sm font-medium text-slate-500">{plan.period}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-6 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                        <CheckCircle2 className={`w-5 h-5 flex-shrink-0 ${plan.id === 'free-trial' ? 'text-emerald-500' : 'text-indigo-500'}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Custom Domain Add-on Box for 1499 6-Month Plan */}
                  {plan.id === '6month' && (
                    <div className="mb-6 p-3 bg-indigo-50/70 border border-indigo-200/80 rounded-xl text-left">
                      <div className="flex items-center justify-between gap-1.5 mb-1">
                        <span className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5 text-indigo-600 shrink-0" /> Custom Domain Add-on
                        </span>
                        <span className="text-[10px] font-extrabold text-indigo-700 bg-white px-2 py-0.5 rounded-full border border-indigo-200 shadow-2xs">
                          +₹499 one-time
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-tight">
                        Connect your own <strong>.com</strong> or <strong>.in</strong> domain. Pay ₹499 one-time setup; renewals remain only <strong>₹1,499</strong>.
                      </p>
                    </div>
                  )}
                  
                  <button 
                    onClick={() => {
                      if (sites.length > 0) {
                        router.push(`/dashboard/${sites[0].slug}?billing=true`);
                      } else {
                        router.push('/create');
                      }
                    }}
                    className={`w-full py-2.5 rounded-xl font-bold transition-all text-sm ${
                      activePlanDetails?.id === plan.id 
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : plan.id === 'free-trial'
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                          : plan.highlight
                          ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-indigo-600'
                    }`}
                    disabled={activePlanDetails?.id === plan.id}
                  >
                    {activePlanDetails?.id === plan.id ? 'Current Plan' : (plan.price === 0 ? 'Activate Free Trial' : 'Select Plan')}
                  </button>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
