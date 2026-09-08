"use client";

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { db, auth } from '../../../lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { Loader2, Plus, Trash2, ExternalLink, LogOut, Check, CreditCard, Calendar, X, CheckCircle2, Globe, LayoutDashboard, Settings, Clock, ArrowRight, AlertTriangle } from 'lucide-react';
import { plans } from '../../../lib/plans';

import { use } from 'react';

export default function Dashboard({ params }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedStatus, setSavedStatus] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const searchParams = useSearchParams();
  
  useEffect(() => {
    if (searchParams.get('billing') === 'true') {
      setShowPlanModal(true);
    }
  }, [searchParams]);
  
  const [formData, setFormData] = useState({
    business_name: '',
    tagline: '',
    about_text: '',
    contact_phone: '',
    contact_email: '',
    theme_color: '#3b82f6',
    images: [],
    services: [],
    slug: '',
    templateId: 'modern-minimal'
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push('/login');
        return;
      }
      
      setUser(currentUser);
      
      // Fetch user data
      try {
        const docRef = doc(db, 'clients', slug);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists() && docSnap.data().ownerId === currentUser.uid) {
          const data = docSnap.data();
          // Ensure arrays exist to prevent undefined map errors
          setFormData({
            ...data,
            services: data.services || [],
            images: data.images || []
          });
        } else {
          // If the document does not exist or does not belong to the user, redirect them
          router.push('/dashboard');
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router, slug]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedStatus(false);

    try {
      const docRef = doc(db, 'clients', slug);
      await updateDoc(docRef, formData);
      setSavedStatus(true);
      setTimeout(() => setSavedStatus(false), 3000);
    } catch (error) {
      console.error("Error updating site:", error);
      alert("Error updating site. Please check console.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleRenew = async (selectedPlanId) => {
    setSaving(true);
    try {
      let planId = selectedPlanId || formData.planId || 'monthly';
      if (planId === 'starter-monthly' || planId === 'basic') planId = 'monthly';

      if (planId === 'free-trial') {
        const trialRes = await fetch('/api/activate-trial', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ clientId: slug, ownerId: user.uid })
        }).then(t => t.json());

        if (trialRes.success) {
          alert('1-Day Free Trial activated! Your website is now LIVE! 🎉');
          window.location.reload();
          return;
        } else {
          alert(trialRes.error || 'Failed to activate trial.');
          setSaving(false);
          return;
        }
      }

      const res = await loadRazorpay();
      if (!res) { alert('Failed to load Razorpay'); setSaving(false); return; }

      const orderData = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId })
      }).then((t) => t.json());

      if (orderData.error) { alert(orderData.error); setSaving(false); return; }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: 'INR',
        name: 'Sitezo',
        description: 'Plan Renewal',
        order_id: orderData.orderId,
        prefill: { email: user.email, contact: formData.contact_phone || '' },
        handler: async function (response) {
          try {
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                clientId: slug, // Update to use slug for identifying the document
                planId: planId
              })
            }).then(t => t.json());

            if (verifyRes.success) {
              alert('Payment successful! Your website is now LIVE! 🎉');
              window.location.reload();
            } else {
              alert('Payment verification failed.');
              setSaving(false);
            }
          } catch (err) { alert('Payment verification failed.'); setSaving(false); }
        },
        modal: { ondismiss: function() { setSaving(false); } },
        theme: { color: formData.theme_color || '#3b82f6' }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.on('payment.failed', function () {
        alert("Payment failed, please try again.");
        setSaving(false);
      });
      paymentObject.open();
    } catch (err) {
      console.error(err);
      setSaving(false);
    }
  };

  const updateService = (index, field, value) => {
    const newServices = [...formData.services];
    newServices[index][field] = value;
    setFormData({ ...formData, services: newServices });
  };

  const updateImage = (index, value) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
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
            <button className="flex items-center gap-3 w-full px-3 py-2.5 bg-blue-50 text-blue-700 rounded-xl font-bold transition-colors">
              <Settings className="w-5 h-5" /> Site Settings
            </button>
            <button onClick={() => setShowPlanModal(true)} className="flex items-center gap-3 w-full px-3 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors">
              <CreditCard className="w-5 h-5 text-slate-400" /> Billing
            </button>
            <button className="flex items-center justify-between w-full px-3 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors opacity-60 cursor-not-allowed">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-slate-400" /> Domain
              </div>
              <span className="text-[9px] bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded-full uppercase font-bold">Soon</span>
            </button>
            <button className="flex items-center justify-between w-full px-3 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl font-medium transition-colors opacity-60 cursor-not-allowed">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-slate-400" /> Domain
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
      <main className="flex-1 overflow-y-auto relative">
        <div className="max-w-5xl mx-auto py-8 px-4 sm:px-8">
           
           {/* Mobile Header */}
           <div className="md:hidden flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
              <div className="flex items-center">
                 <Image src="/logo-transparent.png" alt="Sitezo" width={150} height={50} className="h-7 w-auto object-contain origin-left" />
              </div>
              <button onClick={handleLogout}><LogOut className="w-5 h-5 text-slate-500"/></button>
           </div>
           
           {/* Header */}
           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
             <div>
               <div className="flex items-center gap-3">
                 <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Welcome, {formData.business_name || 'Business Owner'}</h1>
                 {formData.planStatus === 'active' && (
                   <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">Active</span>
                 )}
               </div>
               <p className="text-slate-500 mt-1">Manage your website and track your business growth.</p>
             </div>
           </div>

           {/* 3 Days Expiry Warning Banner */}
           {(() => {
             if (!formData.planExpiryDate) return null;
             const exp = new Date(formData.planExpiryDate);
             const now = new Date();
             const diffMs = exp.getTime() - now.getTime();
             const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
             if (diffMs > 0 && diffDays <= 3) {
               const formatted = exp.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
               return (
                 <div className="mb-8 p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/15 border-2 border-amber-400 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs animate-in fade-in">
                   <div className="flex items-center gap-3.5">
                     <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
                       <Clock className="w-6 h-6 animate-pulse" />
                     </div>
                     <div>
                       <div className="flex items-center gap-2">
                         <h4 className="text-base font-extrabold text-slate-900">Plan Ending Soon!</h4>
                         <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-amber-300 uppercase tracking-wider">
                           {diffDays === 1 ? '1 Day Left' : `${diffDays} Days Left`}
                         </span>
                       </div>
                       <p className="text-xs sm:text-sm text-slate-700 mt-1">
                         Your website plan is ending on <strong>{formatted}</strong>. Upgrade or renew it now to keep your website live and avoid any downtime.
                       </p>
                     </div>
                   </div>
                   <button 
                     onClick={() => setShowPlanModal(true)} 
                     className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-xs rounded-xl transition-all shrink-0 shadow-md flex items-center gap-1.5"
                   >
                     <span>Renew / Upgrade Plan</span>
                     <ArrowRight className="w-4 h-4" />
                   </button>
                 </div>
               );
             }
             return null;
           })()}

        {/* Plan Selection Modal */}
        {showPlanModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-sans">
            <div className="bg-white rounded-3xl w-full max-w-5xl p-6 md:p-10 relative max-h-[90vh] overflow-y-auto shadow-2xl">
              <button onClick={() => setShowPlanModal(false)} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 bg-slate-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
              
              <div className="text-center mb-8">
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Choose Your Plan</h2>
                <p className="text-slate-500 mt-2">Publish, renew, or upgrade your website subscription.</p>
              </div>

              {formData.planStatus === 'active' && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Your Current Plan</p>
                      <h3 className="text-lg font-bold text-slate-900 capitalize leading-tight">
                        {plans.find(p => p.id === formData.planId)?.name || 'N/A'}
                      </h3>
                    </div>
                  </div>
                  {formData.planExpiryDate && (
                    <div className="text-slate-600 font-medium flex flex-col md:items-end">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Renews / Ends On</span>
                      <div className="flex items-center gap-1.5 mt-0.5 text-sm font-bold text-slate-700">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        {(() => {
                          const d = new Date(formData.planExpiryDate);
                          return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear().toString().slice(-2)}`;
                        })()}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {formData.planStatus === 'active' && (
                <h3 className="text-xl font-extrabold text-slate-900 mb-6">Change or Renew Plan</h3>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {plans.map(plan => (
                  <div key={plan.id} className={`border-2 rounded-2xl p-5 sm:p-6 relative transition-all flex flex-col justify-between ${plan.highlight ? 'border-indigo-600 bg-indigo-50/30' : 'border-slate-200 hover:border-slate-300'}`}>
                    {plan.badge && (
                      <span className={`absolute -top-3 left-1/2 -translate-x-1/2 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm ${plan.id === 'free-trial' ? 'bg-emerald-600' : 'bg-indigo-600'}`}>
                        {plan.badge}
                      </span>
                    )}
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-3xl font-black text-slate-900">₹{plan.price}</span>
                        <span className="text-slate-500 font-medium text-xs">{plan.period}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-2 mb-4 leading-relaxed min-h-[32px]">{plan.desc}</p>
                      
                      <ul className="space-y-2.5 mb-5">
                        {plan.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium leading-tight">
                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${plan.id === 'free-trial' ? 'text-emerald-500' : 'text-indigo-600'}`} />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Custom Domain Add-on Box for 1499 6-Month Plan */}
                      {plan.id === '6month' && (
                        <div className="mb-5 p-3 bg-indigo-50/70 border border-indigo-200/80 rounded-xl text-left">
                          <div className="flex items-center justify-between gap-1.5 mb-1">
                            <span className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                              <Globe className="w-3.5 h-3.5 text-indigo-600 shrink-0" /> Custom Domain Add-on
                            </span>
                            <span className="text-[10px] font-extrabold text-indigo-700 bg-white px-2 py-0.5 rounded-full border border-indigo-200 shadow-2xs">
                              +₹499 one-time
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 leading-tight">
                            Connect your own <strong>.com</strong> or <strong>.in</strong> domain. Pay ₹499 one-time setup fee; renewals remain only <strong>₹1,499</strong>.
                          </p>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        setShowPlanModal(false);
                        handleRenew(plan.id);
                      }}
                      className={`w-full py-2.5 px-4 rounded-xl font-bold transition-all shadow-sm text-sm ${
                        plan.id === 'free-trial'
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : plan.highlight 
                          ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {plan.price === 0 ? 'Activate 1-Day Free Trial' : `Select & Pay ₹${plan.price}`}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {formData.pages ? (
          <>
            {formData.planStatus === 'active' ? (
              // ACTIVE USER DASHBOARD
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Live URL */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                      <Globe className="w-32 h-32 text-blue-600" />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Live URL</p>
                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>Online</span>
                      </div>
                      <a href={`/site/${formData.slug}`} target="_blank" className="text-lg font-bold text-slate-900 hover:text-blue-600 flex items-center gap-2 break-all group">
                        {formData.slug}.sitezo.com <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600"/>
                      </a>
                    </div>
                  </div>

                  {/* Views */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Page Views (Total)</p>
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-black text-slate-900">{formData.pageViews?.toLocaleString() || '0'}</span>
                    </div>
                  </div>

                  {/* Inquiries */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Customer Inquiries</p>
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-black text-slate-900">{formData.inquiries || '0'}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <a 
                      href={`/preview/${formData.slug}`}
                      className="bg-blue-600 text-white rounded-2xl p-6 hover:bg-blue-700 transition-colors shadow-md flex flex-col items-center justify-center text-center gap-3 group"
                    >
                      <div className="bg-white/20 p-3 rounded-full group-hover:scale-110 transition-transform">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <span className="font-bold">Edit Website</span>
                    </a>

                    <button 
                      onClick={() => setShowPlanModal(true)}
                      className="bg-white text-slate-900 rounded-2xl p-6 border border-slate-200 hover:border-blue-600 hover:shadow-md transition-all flex flex-col items-center justify-center text-center gap-3 group"
                    >
                      <div className="bg-slate-100 text-slate-600 p-3 rounded-full group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                        <CreditCard className="w-6 h-6" />
                      </div>
                      <span className="font-bold text-sm">Manage Billing</span>
                      {formData.planExpiryDate && (
                         <span className="text-[10px] text-slate-400">Renews: {new Date(formData.planExpiryDate).toLocaleDateString()}</span>
                      )}
                    </button>

                    <button 
                      className="bg-white text-slate-900 rounded-2xl p-6 border border-slate-200 hover:border-blue-600 hover:shadow-md transition-all flex flex-col items-center justify-center text-center gap-3 group opacity-70 cursor-not-allowed"
                    >
                      <div className="bg-slate-100 text-slate-600 p-3 rounded-full">
                        <Globe className="w-6 h-6" />
                      </div>
                      <span className="font-bold text-sm">Domain Settings</span>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-bold">Coming Soon</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // PENDING USER DASHBOARD
              <div className="space-y-6 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden text-center">
                  <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-12 text-white">
                    <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                      <Globe className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-black tracking-tight mb-2">Publish Your Website</h2>
                    <p className="text-amber-100 text-lg max-w-lg mx-auto">Your website design is ready! Choose a plan to activate your hosting and take your site live on the internet.</p>
                  </div>
                  <div className="p-10 bg-white flex flex-col items-center">
                    <button 
                      onClick={() => setShowPlanModal(true)}
                      disabled={saving}
                      className="px-10 py-4 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors font-bold shadow-xl text-lg flex items-center gap-2 hover:-translate-y-1"
                    >
                      View Plans & Publish Site
                    </button>
                    <p className="text-slate-400 mt-4 text-sm font-medium">Takes less than 2 minutes to go live.</p>
                  </div>
                </div>

                <div className="text-center pt-8">
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-4">Or continue making changes</p>
                  <a 
                    href={`/preview/${formData.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all font-bold"
                  >
                    Open Design Editor
                  </a>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            <form onSubmit={handleSave} className="p-8 space-y-8">
            
            {/* Basic Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold border-b pb-2 border-slate-100">Business Information</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Business Name</label>
                  <input required type="text" value={formData.business_name} onChange={e => setFormData({...formData, business_name: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Tagline</label>
                  <input required type="text" value={formData.tagline} onChange={e => setFormData({...formData, tagline: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">About Text</label>
                <textarea required rows={4} value={formData.about_text} onChange={e => setFormData({...formData, about_text: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" />
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold border-b pb-2 border-slate-100">Contact & Brand</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Phone Number</label>
                  <input required type="tel" value={formData.contact_phone} onChange={e => setFormData({...formData, contact_phone: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Public Email</label>
                  <input required type="email" value={formData.contact_email} onChange={e => setFormData({...formData, contact_email: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Theme Color (Hex)</label>
                  <div className="mt-1 flex gap-2">
                    <input type="color" value={formData.theme_color} onChange={e => setFormData({...formData, theme_color: e.target.value})} className="h-10 w-10 p-0 border-0 rounded cursor-pointer" />
                    <input required type="text" value={formData.theme_color} onChange={e => setFormData({...formData, theme_color: e.target.value})} className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm uppercase" />
                  </div>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-2 border-slate-100">
                <h2 className="text-2xl font-bold">Services</h2>
                <button type="button" onClick={() => setFormData({...formData, services: [...formData.services, {name:'', description:'', price:''}]})} className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Add Service
                </button>
              </div>
              <div className="space-y-4">
                {formData.services.length === 0 && <p className="text-sm text-slate-500 italic">No services added yet.</p>}
                {formData.services.map((service, index) => (
                  <div key={index} className="flex gap-4 items-start bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Name</label>
                        <input required type="text" value={service.name} onChange={e => updateService(index, 'name', e.target.value)} className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-white border p-2 text-sm" placeholder="Service name" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Description</label>
                        <input required type="text" value={service.description} onChange={e => updateService(index, 'description', e.target.value)} className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-white border p-2 text-sm" placeholder="Short description" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Price</label>
                        <input required type="text" value={service.price} onChange={e => updateService(index, 'price', e.target.value)} className="block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-white border p-2 text-sm" placeholder="e.g. ₹500" />
                      </div>
                    </div>
                    <button type="button" onClick={() => {
                      const newServices = formData.services.filter((_, i) => i !== index);
                      setFormData({...formData, services: newServices});
                    }} className="text-slate-400 hover:text-red-500 p-2 mt-4">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Images */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b pb-2 border-slate-100">
                <h2 className="text-2xl font-bold">Gallery Images (URLs)</h2>
                <button type="button" onClick={() => setFormData({...formData, images: [...formData.images, '']})} className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Add Image
                </button>
              </div>
              <div className="space-y-3">
                {formData.images.length === 0 && <p className="text-sm text-slate-500 italic">No images added yet.</p>}
                {formData.images.map((img, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <input type="url" required value={img} onChange={e => updateImage(index, e.target.value)} className="flex-1 rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" placeholder="https://source.unsplash.com/random" />
                    <button type="button" onClick={() => {
                      const newImages = formData.images.filter((_, i) => i !== index);
                      setFormData({...formData, images: newImages});
                    }} className="text-slate-400 hover:text-red-500 p-2">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 flex gap-4 items-center">
              <button disabled={saving} type="submit" className="flex-1 flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all">
                {saving ? <Loader2 className="w-6 h-6 animate-spin" /> : "Save Changes"}
              </button>
              {savedStatus && (
                <span className="flex items-center gap-1 text-green-600 font-medium">
                  <Check className="w-5 h-5" /> Saved
                </span>
              )}
            </div>
          </form>
        </div>
        )}
        </div>
      </main>
    </div>
  );
}
