"use client";

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { db, auth } from '../../lib/firebase';
import { doc, setDoc, query, collection, where, getDocs } from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { Loader2, CheckCircle2, ChevronRight, Camera, Scissors, Utensils, Briefcase, Store, HelpCircle, Shield, Rocket, Headphones, ArrowRight, Sparkles, LayoutTemplate, Wand2 } from 'lucide-react';
import Link from 'next/link';
import { businessTypes, getPlaceholderData } from '../../lib/businessTypes';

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

  // Step 1: Business Type
  const [creationMode, setCreationMode] = useState(null); // 'ai' or 'manual'
  const [selectedType, setSelectedType] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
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

  // When business type changes, pre-fill recommended pages
  useEffect(() => {
    if (selectedType) {
      const typeConfig = businessTypes.find(b => b.id === selectedType);
      if (typeConfig) {
        const newPages = { home: true, about: false, services: false, gallery: false, testimonials: false, contact: false };
        typeConfig.recommendedPages.forEach(p => { newPages[p] = true; });
        setSelectedPages(newPages);
      }
    }
  }, [selectedType]);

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
      if (businessDescription.trim()) {
        setIsGeneratingAi(true);
        try {
          const aiRes = await fetch('/api/ai-recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              description: businessDescription,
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
      const pagesArray = [];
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

      // 3. Create or SignIn Firebase Auth User
      let user;
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        user = userCredential.user;
      } catch (authErr) {
        if (authErr.code === 'auth/email-already-in-use') {
          const userCredential = await signInWithEmailAndPassword(auth, email, password);
          user = userCredential.user;
        } else {
          throw authErr;
        }
      }

      // 4. Save to Firestore
      const clientData = {
        businessType: selectedType,
        customRequirements: customRequirements,
        theme_color: aiRecommendations?.recommendedThemeColor || typeConfig.themeColor,
        footerVariant: aiRecommendations?.recommendedSections?.footer || 'A',
        slug,
        ownerEmail: user.email,
        created_at: new Date().toISOString(),
        pages: pagesArray,
        published: false,
        planId: urlPlanId,
        planStatus: 'pending'
      };
      
      if (aiRecommendations?.reasoning) {
        clientData.aiReasoning = aiRecommendations.reasoning;
      }

      await setDoc(doc(db, 'clients', user.uid), clientData);
      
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
      <div className="flex justify-between items-center py-6 px-4 sm:px-8 max-w-6xl mx-auto w-full relative z-10">
        <Link href="/" className="flex items-center">
          <Image src="/logo-transparent.png" alt="Sitezo" width={180} height={64} className="h-7 md:h-9 w-auto object-contain origin-left" />
        </Link>
        <div className="flex items-center gap-4">
          <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors bg-white shadow-sm">
            <HelpCircle className="w-5 h-5" />
          </button>
          <Link href="/login" className="text-sm font-bold text-slate-700 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 hover:text-slate-900 transition-colors px-6 py-2.5 rounded-full flex items-center gap-2">
            Already have an account? <span className="text-indigo-600">Log in</span>
          </Link>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full px-4 relative z-10 pt-8">
        
        {/* Title Section */}
        <div className="text-center mb-10 mt-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Sitezo <span className="text-indigo-600">Builder</span>
          </h1>
          <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto">
            Create a professional website in minutes. No coding, no hassle—just results.
          </p>
        </div>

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

            {creationMode === 'manual' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4">
                {businessTypes.map((type) => {
                  const IconComponent = IconMap[type.icon] || Store;
                  return (
                    <div 
                      key={type.id}
                      onClick={() => { setSelectedType(type.id); setBusinessDescription(''); setStep(2); }}
                      className={`p-6 rounded-2xl border-2 cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg ${selectedType === type.id ? 'border-blue-600 bg-blue-50' : 'border-slate-100 hover:border-blue-200'}`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${selectedType === type.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-lg text-slate-900">{type.name}</h3>
                      <p className="text-sm text-slate-500 mt-2">{type.description}</p>
                    </div>
                  );
                })}
              </div>
            )}
            
            {creationMode === 'ai' && (
              <div className="max-w-2xl mx-auto p-8 bg-blue-50/50 rounded-2xl border border-blue-100 animate-in fade-in slide-in-from-bottom-4">
                <label className="block text-lg font-bold text-slate-900 mb-2">Describe your business</label>
                <textarea 
                  placeholder="e.g. I run a modern luxury watch store. I want dark, elegant colors and sleek layouts..." 
                  value={businessDescription} 
                  onChange={e => setBusinessDescription(e.target.value)} 
                  rows={4}
                  className="w-full rounded-xl border-slate-300 border p-4 text-sm focus:ring-2 focus:ring-blue-600 outline-none resize-none" 
                />
                <p className="text-sm text-slate-500 mt-2">Our AI will automatically select the best templates, colors, and generate introductory text for you.</p>
                
                <div className="mt-6 flex justify-end">
                  <button 
                    disabled={!businessDescription.trim()}
                    onClick={() => {
                      if (!selectedType) setSelectedType('other');
                      setStep(3); // Skip manual page selection for AI mode
                    }} 
                    className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-colors disabled:opacity-50"
                  >
                    Continue <ChevronRight className="w-4 h-4" />
                  </button>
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
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-md mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Store className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Save Your Progress</h2>
              <p className="text-slate-500 mt-2">Create an account so we can save your demo site. You'll jump right into the visual editor to customize it next.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input required type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className="w-full rounded-xl border-slate-300 border p-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                <input required type="password" placeholder="Min 6 characters" minLength={6} value={password} onChange={e => setPassword(e.target.value)} className="w-full rounded-xl border-slate-300 border p-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none" />
              </div>

              <div className="pt-4 flex gap-4">
                <button type="button" onClick={() => setStep(creationMode === 'ai' ? 1 : 2)} className="px-4 py-3 text-slate-500 font-bold hover:bg-slate-100 rounded-xl transition-colors">
                  Back
                </button>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> 
                      {isGeneratingAi ? 'Setting up your site using AI...' : 'Generating My Site...'}
                    </>
                  ) : 'Generate My Site'}
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

    </div>
  );
}
