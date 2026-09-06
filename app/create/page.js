"use client";

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { db, auth, googleProvider } from '../../lib/firebase';
import { doc, setDoc, query, collection, where, getDocs } from 'firebase/firestore';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithPopup } from 'firebase/auth';
import { Loader2, CheckCircle2, ChevronRight, Camera, Scissors, Utensils, Briefcase, Store, HelpCircle, Shield, Rocket, Headphones, ArrowRight, Sparkles, LayoutTemplate, Wand2, X, ExternalLink, Lock, Mail, ArrowLeft, Check, User } from 'lucide-react';
import Link from 'next/link';
import { businessTypes, getPlaceholderData } from '../../lib/businessTypes';
import SectionRenderer from '../../components/SectionRenderer';
import CursorGrid from '../../components/CursorGrid';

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

  // Step 3: Auth & Setup
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
    return `site-${Math.random().toString(36).substring(2, 8)}`;
  };

  const checkSlugUnique = async (slug) => {
    const q = query(collection(db, 'clients'), where('slug', '==', slug));
    const querySnapshot = await getDocs(q);
    return querySnapshot.empty;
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
      let pagesArray = [];
      const addPage = (id, title, sections) => {
        pagesArray.push({
          id, title, 
          sections: sections.map(secType => {
            const { variant: defaultVariant, data } = getPlaceholderData(selectedType, secType);
            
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
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          user = userCredential.user;
        } catch (authErr) {
          if (authErr.code === 'auth/email-already-in-use') {
            throw new Error('An account with this email already exists. Please sign in to your account.');
          } else {
            throw authErr;
          }
        }
      }

      // Check Plan Limits
      const userSitesQuery = query(collection(db, 'clients'), where('ownerId', '==', user.uid));
      const userSitesSnapshot = await getDocs(userSitesQuery);
      const userSites = userSitesSnapshot.docs.map(doc => doc.data());
      
      let maxSites = 1;
      if (userSites.some(site => site.planId === '6month')) {
        maxSites = 3;
      }
      
      if (userSites.length >= maxSites) {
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
        customRequirements: creationMode === 'ai' ? combinedDescription : (customRequirements || ''),
        paymentMethod: paymentMethod || null,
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
                {/* AI Option */}
                <button 
                  onClick={() => setCreationMode('ai')}
                  className={`group relative overflow-hidden text-left p-5 rounded-3xl border-2 transition-all hover:-translate-y-1 hover:shadow-xl ${creationMode === 'ai' ? 'border-indigo-600 bg-indigo-50/30 ring-4 ring-indigo-50' : 'border-slate-100 bg-gradient-to-br from-indigo-50/50 to-white hover:border-indigo-200'}`}
                >
                  <div className="flex flex-col h-full">
                    <h3 className="text-lg font-bold text-slate-900 mb-1.5">Generate with AI</h3>
                    <p className="text-slate-500 text-[13px] leading-relaxed mb-5 pr-2">
                      Answer a few questions and let AI build your perfect website in seconds.
                    </p>
                    
                    {/* Abstract Graphic representation */}
                    <div className="relative h-20 w-full bg-white rounded-xl shadow-sm border border-indigo-50/50 overflow-hidden mb-5 group-hover:scale-105 transition-transform duration-500">
                      <div className="absolute top-3 left-3 flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                        <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                      </div>
                      <div className="absolute top-10 left-4 w-32 h-2 bg-slate-100 rounded-full"></div>
                      <div className="absolute top-16 left-4 w-24 h-2 bg-slate-100 rounded-full"></div>
                      <div className="absolute bottom-4 right-4 w-12 h-8 bg-indigo-100 rounded flex items-center justify-center">
                         <div className="w-4 h-0.5 bg-indigo-300 rounded"></div>
                      </div>
                      <Wand2 className="absolute bottom-6 left-12 w-12 h-12 text-indigo-500 rotate-12 drop-shadow-md" />
                      <Sparkles className="absolute top-8 right-12 w-6 h-6 text-indigo-400" />
                    </div>

                    <div className={`mt-auto w-10 h-10 rounded-full flex items-center justify-center transition-colors ${creationMode === 'ai' ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white'}`}>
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

            {/* Template Selection Modal */}
            {creationMode === 'manual' && (
              <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-white rounded-3xl w-full max-w-5xl p-6 md:p-10 relative shadow-2xl animate-in zoom-in-95 duration-300 my-8">
                  <button onClick={() => setCreationMode(null)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 bg-slate-100 rounded-full transition-colors z-10">
                    <X className="w-5 h-5" />
                  </button>
                  
                  <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-slate-900">Choose a Template</h2>
                    <p className="text-slate-500 mt-2">Select a beautifully crafted template to start your website.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {businessTypes.map((type) => (
                      <div 
                        key={type.id}
                        onClick={() => router.push(`/template-preview/${type.id}`)}
                        className="group bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer transition-all hover:-translate-y-2 hover:shadow-xl hover:border-indigo-300 flex flex-col"
                      >
                        <div className="h-48 relative overflow-hidden bg-slate-100">
                           {(() => {
                             const heroSection = type.defaultSections?.find(s => s.type === 'Hero');
                             const previewSections = heroSection ? [heroSection] : (type.defaultSections?.slice(0, 2) || []);
                             if (previewSections.length > 0) {
                               return (
                                 <div 
                                   className="absolute top-0 left-0 w-[400%] h-[400%] origin-top-left pointer-events-none select-none transition-transform duration-700 group-hover:scale-[0.26]"
                                   style={{ transform: 'scale(0.25)' }}
                                 >
                                   {previewSections.map((sec, idx) => (
                                     <SectionRenderer 
                                       key={idx}
                                       type={sec.type} 
                                       variant={sec.variant} 
                                       data={sec.data} 
                                       themeColor={type.theme_color || '#B58455'} 
                                     />
                                   ))}
                                 </div>
                               );
                             }
                             return type.thumbnail ? (
                               <img src={type.thumbnail} alt={type.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                             ) : (
                               <div className="absolute inset-0 opacity-20" style={{ backgroundColor: type.theme_color || '#B58455' }}></div>
                             );
                           })()}
                           <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                              <span className="text-white font-medium text-sm flex items-center gap-2">
                                 Preview Template <ExternalLink className="w-4 h-4" />
                              </span>
                           </div>
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                          <h3 className="font-bold text-lg text-slate-900 mb-2">{type.name}</h3>
                          <p className="text-sm text-slate-500 mb-4 flex-grow">{type.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {type.tags?.map(tag => (
                              <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-1 rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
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
                      <label className="block text-sm font-bold text-slate-900 mb-1">Payment Method</label>
                      <select 
                        value={paymentMethod}
                        onChange={e => setPaymentMethod(e.target.value)}
                        className="w-full rounded-xl border-slate-200 border p-3 text-sm focus:ring-2 focus:ring-indigo-600 outline-none bg-slate-50 focus:bg-white transition-colors appearance-none"
                      >
                        <option value="">Select a payment process...</option>
                        <option value="Inbuilt Payment Gateway">Inbuilt Payment Gateway (Credit Card/UPI)</option>
                        <option value="Direct WhatsApp">Direct WhatsApp Ordering</option>
                      </select>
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
              <p className="text-slate-500 mt-2 text-lg">We've pre-selected the best pages for a {businessTypes.find(b => b.id === selectedType)?.name}. You can customize this now or later.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
              {Object.keys(selectedPages).map((pageKey) => (
                <div 
                  key={pageKey}
                  onClick={() => handlePageToggle(pageKey)}
                  className={`p-4 rounded-xl border-2 flex items-center gap-4 cursor-pointer transition-all ${selectedPages[pageKey] ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-blue-200'} ${pageKey === 'home' ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  <div className={`w-6 h-6 rounded flex flex-shrink-0 items-center justify-center ${selectedPages[pageKey] ? 'bg-blue-600 text-white' : 'border-2 border-slate-300'}`}>
                    {selectedPages[pageKey] && <CheckCircle2 className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="font-bold capitalize text-slate-900">{pageKey}</div>
                    {pageKey === 'home' && <div className="text-xs text-slate-500">Required starting page</div>}
                  </div>
                </div>
              ))}
            </div>

            <div className="max-w-3xl mx-auto mt-8">
              <label className="block text-sm font-bold text-slate-700 mb-2">Need something else? (Optional)</label>
              <textarea 
                placeholder="e.g. I want to sell products online, write a blog, or take booking appointments..." 
                value={customRequirements} 
                onChange={e => setCustomRequirements(e.target.value)} 
                rows={3}
                className="w-full rounded-xl border-slate-300 border p-4 text-sm focus:ring-2 focus:ring-blue-600 outline-none resize-none" 
              />
            </div>

            <div className="pt-8 flex justify-between border-t border-slate-100 max-w-3xl mx-auto">
              <button onClick={() => setStep(1)} className="px-6 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors">
                Back
              </button>
              <button onClick={() => setStep(3)} className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors">
                Continue <ChevronRight className="w-4 h-4" />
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

              <form className="space-y-5 relative z-10" onSubmit={handleSubmit}>
                {!currentUser && (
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
                    
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5">Password</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Lock className="w-5 h-5" />
                        </div>
                        <input
                          type="password"
                          required
                          minLength={6}
                          placeholder="Min 6 characters"
                          className="block w-full pl-11 pr-11 py-3 rounded-xl border border-slate-200 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                    </div>
                  </>
                )}
                
                <div className="pt-2">
                  <button
                    disabled={loading}
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-white text-indigo-600 border border-indigo-200 hover:border-indigo-300 shadow-indigo-100/50 hover:shadow-indigo-200/50 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all shadow-md disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> 
                        {isGeneratingAi ? 'Setting up...' : 'Generating...'}
                      </>
                    ) : (
                      <>
                        Generate Site <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
