"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { db, auth } from '../../lib/firebase';
import { doc, setDoc, query, collection, where, getDocs } from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { Loader2, CheckCircle2, ChevronRight, Camera, Scissors, Utensils, Briefcase, Store } from 'lucide-react';
import Link from 'next/link';
import { businessTypes, getPlaceholderData } from '../../lib/businessTypes';

const IconMap = {
  Camera, Scissors, Utensils, Briefcase, Store
};

export default function CreateSite() {
  const router = useRouter();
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
        published: false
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
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-4xl mx-auto flex justify-end mb-4">
        <Link href="/login" className="text-sm font-medium text-blue-600 hover:text-blue-500">
          Already have an account? Log in
        </Link>
      </div>

      <div className="max-w-4xl mx-auto mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-center text-slate-900">Website Builder</h1>
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 p-8">
        {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">{error}</div>}

        {/* STEP 1: BUSINESS TYPE */}
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900">How do you want to build your site?</h2>
              <p className="text-slate-500 mt-2 text-lg">Choose between AI magic or manual template selection.</p>
            </div>
            
            <div className="flex justify-center gap-4 mb-8">
              <button 
                onClick={() => setCreationMode('ai')}
                className={`px-6 py-4 rounded-xl font-bold text-sm transition-all flex flex-col items-center justify-center gap-2 w-48 ${creationMode === 'ai' ? 'bg-blue-600 text-white shadow-md border-blue-600' : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-blue-200'}`}
              >
                <span className="text-2xl">✨</span>
                Generate with AI
              </button>
              <button 
                onClick={() => setCreationMode('manual')}
                className={`px-6 py-4 rounded-xl font-bold text-sm transition-all flex flex-col items-center justify-center gap-2 w-48 ${creationMode === 'manual' ? 'bg-blue-600 text-white shadow-md border-blue-600' : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-blue-200'}`}
              >
                <span className="text-2xl">📋</span>
                Manual Selection
              </button>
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
