"use client";

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { db, auth, googleProvider } from '../../lib/firebase';
import { doc, setDoc, getDoc, query, collection, where, getDocs } from 'firebase/firestore';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth';
import { Loader2, CheckCircle2, ChevronRight, Camera, Scissors, Utensils, Briefcase, Store, HelpCircle, Shield, Rocket, Headphones, ArrowRight, Sparkles, LayoutTemplate, Wand2, X, ExternalLink, Lock, Mail, ArrowLeft, Check, User, MessageCircle, Phone, KeyRound } from 'lucide-react';
import Link from 'next/link';
import { businessTypes, templateCategories, getPlaceholderData } from '../../lib/businessTypes';
import { formatWhatsAppNumber } from '../../lib/whatsapp';

const TemplateExplorerModal = dynamic(() => import('../../components/marketing/TemplateExplorerModal'), {
  ssr: false,
});
const CursorGrid = dynamic(() => import('../../components/CursorGrid'), {
  ssr: false,
});

function GoogleIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

const IconMap = {
  Camera, Scissors, Utensils, Briefcase, Store
};

export default function CreateSite() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <CreateSiteContent />
    </Suspense>
  );
}

function CreateSiteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  let urlPlanId = searchParams.get('plan') || 'monthly';
  if (urlPlanId === 'starter-monthly' || urlPlanId === 'basic') urlPlanId = 'monthly';
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Step 1: Business Type
  const [creationMode, setCreationMode] = useState(null); // 'ai' or 'manual'
  const [selectedType, setSelectedType] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [aiTheme, setAiTheme] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [extraInstructions, setExtraInstructions] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Step 2: Pages & Custom Requirements
  const [selectedPages, setSelectedPages] = useState({
    home: true,
    about: false,
    services: false,
    gallery: false,
    testimonials: false,
    contact: false,
  });
  const [customRequirements, setCustomRequirements] = useState('');

  // Step 3: Auth, WhatsApp & Setup
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [authStep, setAuthStep] = useState(1);
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setCurrentUser(result.user);
    } catch (err) {
      console.error("Google Sign-In Error in Creator:", err);
      if (err.code === 'auth/account-exists-with-different-credential') {
        setError('An account with this email already exists. Please sign in with your email and password.');
      } else if (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request') {
        // user closed popup
      } else {
        setError(err.message || 'Failed to connect with Google.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  // When business type changes, pre-fill recommended pages
  useEffect(() => {
    if (selectedType) {
      const typeConfig = businessTypes.find(b => b.id === selectedType);
      if (typeConfig) {
        const newPages = { home: true, about: false, services: false, gallery: false, testimonials: false, contact: false };
        typeConfig.recommendedPages?.forEach(p => { newPages[p] = true; });
        setSelectedPages(newPages);
      }
    }
  }, [selectedType]);

  // Fast-track from template preview straight to auth/setup
  const templateParam = searchParams.get('template');
  useEffect(() => {
    if (templateParam) {
      setCreationMode('manual');
      setSelectedType(templateParam);
      setStep(3);
    }
  }, [templateParam]);

  const handlePageToggle = (pageId) => {
    if (pageId === 'home') return; // locked
    setSelectedPages(prev => ({ ...prev, [pageId]: !prev[pageId] }));
  };

  const generateSlug = () => {
    return `site-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
  };

  const checkSlugUnique = async (slug) => {
    try {
      const snap = await getDoc(doc(db, 'clients', slug));
      return !snap.exists();
    } catch (e) {
      return true;
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (currentUser) {
      return handleSubmit(e);
    }
    
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Failed to send OTP');
      
      setAuthStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let typeConfig = businessTypes.find(b => b.id === selectedType);
      if (!typeConfig) {
        if (creationMode === 'ai') {
          typeConfig = { name: 'Custom Business', themeColor: '#3b82f6' };
        } else {
          throw new Error("Please select a business type.");
        }
      }

      // 1. Check/Generate Slug
      let slug = generateSlug();
      let isUnique = await checkSlugUnique(slug);
      while (!isUnique) {
        slug = generateSlug();
        isUnique = await checkSlugUnique(slug);
      }

      // 1.5. Call AI if description provided
      let aiRecommendations = null;
      let finalPages = { ...selectedPages };
      let combinedDescription = businessDescription;
      if (creationMode === 'ai') {
        combinedDescription = `
Business Description: ${businessDescription}
Theme: ${aiTheme}
Payment Method: ${paymentMethod}
Extra Instructions: ${extraInstructions}
`.trim();
        setIsGeneratingAi(true);
        try {
          const aiRes = await fetch('/api/ai-recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              description: combinedDescription,
              businessType: typeConfig.name
            })
          });
          if (aiRes.ok) {
            aiRecommendations = await aiRes.json();
          }
        } catch (e) {
          console.error("AI Recommendation failed, falling back to defaults", e);
        }
        setIsGeneratingAi(false);
      }

      // 2. Build Modular Data Structure with Placeholder Data
      const sanitizedWhatsapp = formatWhatsAppNumber(whatsappNumber);
      let pagesArray = [];
      const addPage = (id, title, sections) => {
        pagesArray.push({
          id, title, 
          sections: sections.map(secType => {
            const { variant: defaultVariant, data } = getPlaceholderData(selectedType, secType);
            
            if (sanitizedWhatsapp) {
              data.whatsapp_number = sanitizedWhatsapp;
              data.whatsapp = sanitizedWhatsapp;
            }

            let variant = defaultVariant;
            if (aiRecommendations?.recommendedSections?.[secType]) {
              variant = aiRecommendations.recommendedSections[secType];
            }
            
            if (aiRecommendations?.generatedContent) {
              const gc = aiRecommendations.generatedContent;
              if (secType === 'hero' && gc.hero) {
                if (gc.hero.business_name) data.business_name = gc.hero.business_name;
                if (gc.hero.tagline) data.tagline = gc.hero.tagline;
                if (gc.hero.button_text) data.button_text = gc.hero.button_text;
                if (gc.hero.hero_image) data.hero_image = gc.hero.hero_image;
              }
              if (secType === 'about' && gc.about?.about_text) {
                data.about_text = gc.about.about_text;
              }
              if (secType === 'services' && gc.services) {
                data.services = gc.services;
              }
              if (secType === 'testimonials' && gc.testimonials) {
                data.testimonials = gc.testimonials;
              }
              if (secType === 'products' && gc.products) {
                data.products = gc.products;
              }
              
              const design = gc[`${secType}_design`];
              if (design) {
                if (design.customColors) data.customColors = design.customColors;
                if (design.customLayout) data.customLayout = design.customLayout;
                if (design.backgroundEffect) data.backgroundEffect = design.backgroundEffect;
                if (design.cursorEffect) data.cursorEffect = design.cursorEffect;
                if (design.textEffect) data.textEffect = design.textEffect;
                if (design.buttonEffect) data.buttonEffect = design.buttonEffect;
                if (design.imageEffect) data.imageEffect = design.imageEffect;
                if (design.listEffect) data.listEffect = design.listEffect;
              }
            }

            return { type: secType, variant, data };
          })
        });
      };

      if (aiRecommendations?.pagesStructure) {
        aiRecommendations.pagesStructure.forEach(page => {
          addPage(page.id, page.title, page.sections || []);
        });
      } else if (typeConfig?.defaultPages) {
        pagesArray = typeConfig.defaultPages.map(page => ({
          id: page.id,
          title: page.name || page.title || page.id,
          sections: page.sections.map(sec => ({
            type: sec.type,
            variant: sec.variant,
            data: sec.data || {}
          }))
        }));
      } else {
        const homeSections = ['hero'];
        if (customRequirements.toLowerCase().includes('product') || customRequirements.toLowerCase().includes('sell')) {
          homeSections.push('products');
        }
        homeSections.push('services', 'testimonials', 'cta');
        
        if (finalPages.home) addPage('home', 'Home', homeSections);
        if (finalPages.about) addPage('about', 'About Us', ['about']);
        if (finalPages.services) addPage('services', 'Services', ['services']);
        if (finalPages.gallery) addPage('gallery', 'Gallery', ['gallery']);
        if (finalPages.testimonials) addPage('testimonials', 'Testimonials', ['testimonials']);
        if (finalPages.contact) addPage('contact', 'Contact', ['contact']);

        // Dynamic custom pages based on requirements
        const req = customRequirements.toLowerCase();
        if (req.includes('product') || req.includes('sell') || req.includes('shop') || req.includes('store')) {
          addPage('products', 'Products', ['products']);
        }
      }

      // 3. Create or Use Existing Firebase Auth User
      let user = currentUser;
      
      if (!user) {
        // First verify OTP
        const res = await fetch('/api/auth/verify-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, otp }),
        });
        const data = await res.json();

        if (!res.ok) throw new Error(data.error || 'Invalid OTP');

        try {
          await signInWithEmailAndPassword(auth, email, data.dummyPassword);
          user = auth.currentUser;
        } catch (fbErr) {
          if (fbErr.code === 'auth/user-not-found' || fbErr.code === 'auth/invalid-credential') {
            const userCredential = await createUserWithEmailAndPassword(auth, email, data.dummyPassword);
            user = userCredential.user;
          } else {
            throw fbErr;
          }
        }
      }

      // Check Plan Limits
      let userSites = [];
      try {
        const userSitesQuery = query(collection(db, 'clients'), where('ownerId', '==', user.uid));
        const userSitesSnapshot = await getDocs(userSitesQuery);
        userSites = userSitesSnapshot.docs.map(doc => doc.data());
      } catch (limitErr) {
        console.warn("Could not check plan limits query:", limitErr);
      }
      
      let maxSites = 1;
      if (userSites.some(site => site.planId === '6month')) {
        maxSites = 3;
      }
      
      if (userSites.length >= maxSites && userSites.length > 0) {
        throw new Error(`You have reached your limit of ${maxSites} website(s) on your current plan. Please upgrade to create more.`);
      }

      // 4. Save to Firestore
      const themeColor = aiRecommendations?.recommendedThemeColor || typeConfig?.theme_color || typeConfig?.themeColor || '#8B5CF6';
      const footerVariant = aiRecommendations?.recommendedSections?.footer || typeConfig?.defaultSections?.find(s => s.type === 'Footer')?.variant || 'A';

      const isFreeTrial = urlPlanId === 'free-trial';
      const startDate = new Date();
      const expiryDate = isFreeTrial ? new Date(startDate.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString() : null;

      const clientData = {
        businessType: selectedType || 'direct-catalog-store',
        business_name: typeConfig?.name || 'YOUR BUSINESS NAME',
        whatsapp_number: sanitizedWhatsapp || '',
        whatsapp: sanitizedWhatsapp || '',
        customRequirements: creationMode === 'ai' ? combinedDescription : (customRequirements || ''),
        paymentMethod: paymentMethod || 'Direct WhatsApp',
        theme_color: themeColor,
        footerVariant: footerVariant,
        slug,
        ownerEmail: user.email || '',
        ownerId: user.uid,
        created_at: startDate.toISOString(),
        pages: pagesArray,
        published: isFreeTrial ? true : false,
        planId: urlPlanId || 'free-trial',
        planStatus: isFreeTrial ? 'active' : 'pending',
        planStartDate: isFreeTrial ? startDate.toISOString() : null,
        planExpiryDate: expiryDate
      };
      
      if (aiRecommendations?.reasoning) {
        clientData.aiReasoning = aiRecommendations.reasoning;
      }

      await setDoc(doc(db, 'clients', slug), clientData);

      if (isFreeTrial) {
        try {
          await setDoc(doc(db, 'users', user.uid), {
            subscription: {
              planId: 'free-trial',
              planStatus: 'active',
              planStartDate: startDate.toISOString(),
              planExpiryDate: expiryDate,
              durationDays: 1,
              updatedAt: startDate.toISOString()
            }
          }, { merge: true });
        } catch (e) {
          console.warn("Could not save free trial to user doc:", e);
        }
      }
      
      // 5. Redirect to Preview Builder
      router.push(`/preview/${slug}`);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12 bg-[#f8f9ff] flex flex-col font-sans relative overflow-hidden">
      {/* Background decorations matching the mockup */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none -translate-x-1/2 -translate-y-1/2 animate-[pulse_4s_ease-in-out_infinite]"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none translate-x-1/3 -translate-y-1/3 animate-[pulse_6s_ease-in-out_infinite_alternate]"></div>

      {/* Header NavBar */}
      {step !== 3 && (
        <div className="flex justify-between items-center py-6 px-4 sm:px-8 max-w-6xl mx-auto w-full relative z-10">
          <Link href="/" className="flex items-center">
            <Image src="/logo-transparent.png" alt="Sitezo" width={180} height={64} className="h-7 md:h-9 w-auto object-contain origin-left" />
          </Link>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors bg-white shadow-sm">
              <HelpCircle className="w-5 h-5" />
            </button>
            {!currentUser && (
              <Link href="/login" className="text-sm font-bold text-slate-700 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-colors px-6 py-2.5 rounded-full flex items-center gap-2">
                Already have an account? <span className="text-indigo-600">Log in</span>
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Standalone Back Button for Step 3 */}
      {step === 3 && (
        <button onClick={() => setStep(templateParam ? 1 : (creationMode === 'ai' ? 1 : 2))} className="absolute top-8 left-4 md:left-8 flex items-center gap-2 text-slate-500 hover:text-slate-900 font-medium transition-colors bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 z-20">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      )}

      <div className="flex-1 flex flex-col items-center justify-center w-full px-4 relative z-10 pt-8">
        

        {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium w-full max-w-4xl text-center shadow-sm">{error}</div>}

        {/* STEP 1: BUSINESS TYPE */}
        {step === 1 && (
          <div className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-[2rem] shadow-xl shadow-indigo-100/50 border border-slate-100 p-6 relative">

              <div className="text-center mb-10 mt-2">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">How do you want to build your site?</h2>
                <p className="text-slate-500 mt-2">Choose between AI magic or manual template selection.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                {/* AI Option (Disabled for Launch) */}
                <button 
                  disabled={true}
                  className="group relative overflow-hidden text-left p-5 rounded-3xl border-2 border-slate-100 bg-slate-50 opacity-80 cursor-not-allowed transition-all"
                >
                  <div className="absolute top-0 right-0 bg-indigo-100 text-indigo-700 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-bl-xl border-b border-l border-indigo-200 shadow-sm z-10">
                    Coming in Next Update
                  </div>
                  <div className="flex flex-col h-full grayscale-[50%]">
                    <h3 className="text-lg font-bold text-slate-900 mb-1.5 flex items-center gap-2">
                      Generate with AI
                    </h3>
                    <p className="text-slate-500 text-[13px] leading-relaxed mb-2 pr-2">
                      Answer a few questions and let AI build your perfect website in seconds.
                    </p>
                    <p className="text-indigo-600 font-bold text-[11px] mb-4">
                      ✨ Will be included for free in your current plan.
                    </p>
                    
                    {/* Abstract Graphic representation */}
                    <div className="relative h-20 w-full bg-white/50 rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-5">
                      <div className="absolute top-3 left-3 flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                        <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                      </div>
                      <div className="absolute top-10 left-4 w-32 h-2 bg-slate-200 rounded-full"></div>
                      <div className="absolute top-16 left-4 w-24 h-2 bg-slate-200 rounded-full"></div>
                      <div className="absolute bottom-4 right-4 w-12 h-8 bg-slate-200 rounded flex items-center justify-center">
                         <div className="w-4 h-0.5 bg-slate-300 rounded"></div>
                      </div>
                      <Wand2 className="absolute bottom-6 left-12 w-12 h-12 text-slate-400 rotate-12 drop-shadow-md" />
                      <Sparkles className="absolute top-8 right-12 w-6 h-6 text-slate-400" />
                    </div>

                    <div className="mt-auto w-10 h-10 rounded-full flex items-center justify-center bg-slate-200 text-slate-400">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </button>

                {/* Manual Option */}
                <button 
                  onClick={() => setCreationMode('manual')}
                  className={`group relative overflow-hidden text-left p-5 rounded-3xl border-2 transition-all hover:-translate-y-1 hover:shadow-xl ${creationMode === 'manual' ? 'border-blue-600 bg-blue-50/30 ring-4 ring-blue-50' : 'border-slate-100 bg-gradient-to-br from-blue-50/50 to-white hover:border-blue-200'}`}
                >
                  <div className="flex flex-col h-full">
                    <h3 className="text-lg font-bold text-slate-900 mb-1.5">Manual Selection</h3>
                    <p className="text-slate-500 text-[13px] leading-relaxed mb-5 pr-2">
                      Browse beautiful templates and choose the one that fits your vision.
                    </p>
                    
                    {/* Abstract Graphic representation */}
                    <div className="relative h-20 w-full bg-white rounded-xl shadow-sm border border-blue-50/50 p-2 grid grid-cols-3 gap-2 mb-5 group-hover:scale-105 transition-transform duration-500">
                      <div className="col-span-2 row-span-2 bg-blue-100 rounded-lg flex items-center justify-center">
                        <LayoutTemplate className="w-8 h-8 text-blue-300" />
                      </div>
                      <div className="col-span-1 row-span-1 bg-slate-100 rounded-lg"></div>
                      <div className="col-span-1 row-span-1 bg-slate-100 rounded-lg"></div>
                      <div className="col-span-1 row-span-1 bg-slate-100 rounded-lg"></div>
                      <div className="col-span-1 row-span-1 bg-slate-100 rounded-lg"></div>
                      <div className="col-span-1 row-span-1 bg-amber-100 rounded-lg"></div>
                    </div>

                    <div className={`mt-auto w-10 h-10 rounded-full flex items-center justify-center transition-colors ${creationMode === 'manual' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'}`}>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Categorized Template Explorer Modal */}
            <TemplateExplorerModal
              isOpen={creationMode === 'manual'}
              onClose={() => setCreationMode(null)}
              templates={businessTypes}
              categories={templateCategories}
              onSelectTemplate={(templateId) => {
                setSelectedType(templateId);
                setCreationMode('manual');
                setStep(3);
              }}
            />
            
            {/* AI Generation Modal */}
            {creationMode === 'ai' && (
              <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-white rounded-3xl w-full max-w-xl p-5 md:p-8 relative shadow-2xl animate-in zoom-in-95 duration-300 my-8">
                  <button onClick={() => setCreationMode(null)} className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-900 bg-slate-100 rounded-full transition-colors z-10">
                    <X className="w-4 h-4" />
                  </button>
                  
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">Generate with AI</h2>
                    <p className="text-sm text-slate-500 mt-1.5">Tell us about your vision and let our AI craft the perfect website.</p>
                  </div>

                  <div className="space-y-4 text-left">
                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-1">Describe your business</label>
                      <textarea 
                        placeholder="e.g. I run a modern luxury watch store. We sell premium timepieces..." 
                        value={businessDescription} 
                        onChange={e => setBusinessDescription(e.target.value)} 
                        rows={2}
                        className="w-full rounded-xl border-slate-200 border p-3 text-sm focus:ring-2 focus:ring-indigo-600 outline-none resize-none bg-slate-50 focus:bg-white transition-colors" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-1">Theme of website</label>
                      <input 
                        type="text"
                        placeholder="e.g. Dark and elegant, light and playful..." 
                        value={aiTheme} 
                        onChange={e => setAiTheme(e.target.value)} 
                        className="w-full rounded-xl border-slate-200 border p-3 text-sm focus:ring-2 focus:ring-indigo-600 outline-none bg-slate-50 focus:bg-white transition-colors" 
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-1 flex items-center justify-between">
                        <span>Order & Checkout Method</span>
                        <span className="text-[11px] font-semibold text-emerald-600">Active</span>
                      </label>
                      <div className="w-full rounded-xl border-emerald-200 border p-3 bg-emerald-50/50 flex items-center gap-2.5 text-xs text-emerald-900">
                        <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span><strong>Direct WhatsApp Orders:</strong> Customer product orders & cart checkouts route directly to your WhatsApp.</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-900 mb-1">Extra instructions (Optional)</label>
                      <textarea 
                        placeholder="e.g. Include a testimonial section..." 
                        value={extraInstructions} 
                        onChange={e => setExtraInstructions(e.target.value)} 
                        rows={1}
                        className="w-full rounded-xl border-slate-200 border p-3 text-sm focus:ring-2 focus:ring-indigo-600 outline-none resize-none bg-slate-50 focus:bg-white transition-colors" 
                      />
                    </div>
                  </div>
                  
                  <div className="mt-6 flex justify-end">
                    <button 
                      disabled={!businessDescription.trim()}
                      onClick={() => {
                        if (!selectedType) setSelectedType('other');
                        setPaymentMethod('Direct WhatsApp');
                        setStep(3); // Skip manual page selection for AI mode
                      }} 
                      className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors disabled:opacity-50 shadow-sm"
                    >
                      Continue <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: PAGES */}
        {step === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-slate-900">Recommended Pages</h2>
              <p className="text-slate-500 mt-2 text-lg">We&apos;ve pre-selected the best pages for a {businessTypes.find(b => b.id === selectedType)?.name}. You can customize this now or later.</p>
            </div>
            
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.keys(selectedPages).map((pageKey) => (
                <div 
                  key={pageKey}
                  onClick={() => setSelectedPages({ ...selectedPages, [pageKey]: !selectedPages[pageKey] })}
                  className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-4 ${selectedPages[pageKey] ? 'border-indigo-600 bg-indigo-50/20' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                >
                  <div className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${selectedPages[pageKey] ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 bg-white'}`}>
                    {selectedPages[pageKey] && <Check className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 capitalize">{pageKey} Page</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {pageKey === 'home' && 'Main landing page with hero, services, and CTA.'}
                      {pageKey === 'about' && 'Tell your story and build trust with customers.'}
                      {pageKey === 'services' && 'Detailed breakdown of what you offer.'}
                      {pageKey === 'gallery' && 'Visual portfolio of your best work.'}
                      {pageKey === 'testimonials' && 'Reviews and feedback from happy clients.'}
                      {pageKey === 'contact' && 'Contact info, map, and inquiry form.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl border border-slate-100">
              <label className="block text-sm font-bold text-slate-900 mb-2">Custom requirements or specific details (Optional)</label>
              <textarea 
                placeholder="e.g. We specialize in Italian marble flooring, mention our 15 years experience..." 
                value={customRequirements}
                onChange={e => setCustomRequirements(e.target.value)}
                rows={3}
                className="w-full rounded-xl border-slate-200 border p-3 text-sm focus:ring-2 focus:ring-indigo-600 outline-none resize-none bg-slate-50 focus:bg-white transition-colors"
              />
            </div>

            <div className="flex justify-between max-w-4xl mx-auto pt-4">
              <button 
                onClick={() => setStep(1)} 
                className="px-6 py-3 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button 
                onClick={() => setStep(3)} 
                className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-sm"
              >
                Next Step <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: AUTH & GENERATE */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-md mx-auto mt-12 mb-20">
            <div className="bg-white/50 backdrop-blur-xl rounded-[2rem] p-8 sm:p-10 shadow-2xl shadow-indigo-200/40 border border-white/80 relative">
              <div className="absolute inset-0 rounded-[2rem] overflow-hidden z-0 pointer-events-auto">
                <CursorGrid
                  cellSize={70}
                  color="#4F46E5"
                  radius={120}
                  falloff="smooth"
                  holdTime={300}
                  fadeDuration={600}
                  lineWidth={1}
                  maxOpacity={0.6}
                  fillOpacity={0.1}
                  gridOpacity={0}
                  cellRadius={8}
                  clickPulse
                  pulseSpeed={600}
                />
              </div>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-white/70 backdrop-blur-md rounded-full flex items-center justify-center border border-white shadow-sm overflow-hidden p-2 z-20">
                <Image src="/favicon.png" alt="Icon" width={32} height={32} className="w-full h-full object-contain" />
              </div>

              <div className="text-center mt-4 mb-6 relative z-10 pointer-events-none">
                <h2 className="text-2xl font-bold text-slate-900">
                  {currentUser ? "Ready to Build!" : "Create Account & Build"}
                </h2>
                {!currentUser ? (
                  <p className="mt-2 text-sm text-slate-500 pointer-events-auto">
                    Or <Link href="/login" className="text-indigo-600 font-medium hover:text-indigo-500 transition-colors">sign in</Link>
                  </p>
                ) : (
                  <p className="mt-2 text-xs font-semibold text-slate-500 pointer-events-auto flex items-center justify-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Signed in as <strong className="text-slate-800">{currentUser.email}</strong></span>
                  </p>
                )}
              </div>

              {!currentUser && (
                <div className="space-y-4 relative z-10 mb-5">
                  {/* Google Sign In Button */}
                  <button
                    type="button"
                    disabled={googleLoading || loading}
                    onClick={handleGoogleSignIn}
                    className="w-full py-3 px-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl border border-slate-300 hover:border-slate-400 shadow-sm hover:shadow transition-all flex items-center justify-center gap-3 disabled:opacity-60 active:scale-[0.99]"
                  >
                    {googleLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
                    ) : (
                      <GoogleIcon className="w-5 h-5" />
                    )}
                    <span>{googleLoading ? 'Connecting to Google...' : 'Continue with Google'}</span>
                  </button>

                  {/* Divider */}
                  <div className="flex items-center gap-3 my-2">
                    <div className="flex-1 h-px bg-slate-200" />
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 select-none">
                      or continue with email
                    </span>
                    <div className="flex-1 h-px bg-slate-200" />
                  </div>
                </div>
              )}

              <form className="space-y-5 relative z-10" onSubmit={!currentUser && authStep === 1 ? handleSendOtp : handleSubmit}>
                {/* WhatsApp Mobile Number Field */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center justify-between">
                    <span>WhatsApp / Mobile Number</span>
                    <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                      <MessageCircle className="w-3 h-3" /> For customer orders
                    </span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Phone className="w-4 h-4 text-emerald-600" />
                    </div>
                    <input
                      type="tel"
                      placeholder="e.g. 9876543210 (10-digit WhatsApp number)"
                      className="block w-full pl-11 pr-3 py-3 rounded-xl border border-slate-200 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all sm:text-sm"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    When visitors buy products or checkout on your website, orders are sent directly to this WhatsApp number.
                  </p>
                </div>

                {!currentUser && authStep === 1 && (
                  <>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">Email address</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Mail className="w-5 h-5" />
                        </div>
                        <input
                          type="email"
                          required
                          placeholder="Enter your email"
                          className="block w-full pl-11 pr-3 py-3 rounded-xl border border-slate-200 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>
                  </>
                )}

                {!currentUser && authStep === 2 && (
                  <>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">Email address</label>
                      <p className="text-xs text-slate-500 mb-2">We sent a code to <span className="font-semibold text-slate-700">{email}</span>. <button type="button" onClick={() => setAuthStep(1)} className="text-indigo-600 hover:underline">Change</button></p>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">Enter 6-Digit Code</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <KeyRound className="w-5 h-5" />
                        </div>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          placeholder="123456"
                          className="block w-full pl-11 pr-3 py-3 rounded-xl border border-slate-200 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-lg tracking-widest font-mono text-center"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        />
                      </div>
                    </div>
                  </>
                )}
                
                <div className="pt-2">
                  <button
                    disabled={loading || (!currentUser && authStep === 2 && otp.length < 6)}
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-white text-indigo-600 border border-indigo-200 hover:border-indigo-300 shadow-indigo-100/50 hover:shadow-indigo-200/50 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all shadow-md disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> 
                        {isGeneratingAi ? 'Setting up...' : (!currentUser && authStep === 1 ? 'Sending Code...' : 'Generating...')}
                      </>
                    ) : (
                      <>
                        {!currentUser && authStep === 1 ? 'Send Login Code' : 'Generate Site'} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
