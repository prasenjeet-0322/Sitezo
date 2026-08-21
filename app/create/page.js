"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { db, auth } from '../../lib/firebase';
import { doc, setDoc, query, collection, where, getDocs } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { Loader2, Plus, Trash2, CheckCircle2, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function CreateSite() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');

  // Step 1: Pages
  const [selectedPages, setSelectedPages] = useState({
    home: true,
    about: false,
    services: false,
    gallery: false,
    testimonials: false,
    contact: false,
  });

  // Step 2: Content & Auth
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [content, setContent] = useState({
    business_name: '',
    tagline: '',
    about_text: '',
    contact_phone: '',
    contact_email: '',
    images: [''],
    services: [{ name: '', description: '', price: '' }],
    testimonials: [{ name: '', quote: '' }]
  });

  // Step 3: Style
  const [themeColor, setThemeColor] = useState('#3b82f6');

  const handlePageToggle = (pageId) => {
    if (pageId === 'home') return; // locked
    setSelectedPages(prev => ({ ...prev, [pageId]: !prev[pageId] }));
  };

  const updateArrayItem = (arrayName, index, field, value) => {
    const newArray = [...content[arrayName]];
    if (field === null) {
      newArray[index] = value; // for simple arrays like images
    } else {
      newArray[index][field] = value; // for object arrays like services
    }
    setContent({ ...content, [arrayName]: newArray });
  };

  const generateSlug = (name) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const checkSlugUnique = async (slug) => {
    const q = query(collection(db, 'clients'), where('slug', '==', slug));
    const querySnapshot = await getDocs(q);
    return querySnapshot.empty;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      // 1. Check/Generate Slug
      let slug = generateSlug(content.business_name || 'my-site');
      const isUnique = await checkSlugUnique(slug);
      if (!isUnique) slug = `${slug}-${Math.floor(Math.random() * 1000)}`;

      // 2. Build Modular Data Structure
      const pagesArray = [];
      
      // Home Page
      if (selectedPages.home) {
        pagesArray.push({
          id: 'home',
          title: 'Home',
          sections: [
            { type: 'hero', variant: 'A' },
            // Include a CTA on home automatically
            { type: 'cta', variant: 'A' }
          ]
        });
      }
      
      // About Page
      if (selectedPages.about) {
        pagesArray.push({
          id: 'about',
          title: 'About Us',
          sections: [
            { type: 'about', variant: 'A' }
          ]
        });
      }

      // Services Page
      if (selectedPages.services) {
        pagesArray.push({
          id: 'services',
          title: 'Services',
          sections: [
            { type: 'services', variant: 'A' }
          ]
        });
      }

      // Gallery Page
      if (selectedPages.gallery) {
        pagesArray.push({
          id: 'gallery',
          title: 'Gallery',
          sections: [
            { type: 'gallery', variant: 'A' }
          ]
        });
      }

      // Testimonials Page
      if (selectedPages.testimonials) {
        pagesArray.push({
          id: 'testimonials',
          title: 'Testimonials',
          sections: [
            { type: 'testimonials', variant: 'A' }
          ]
        });
      }

      // Contact Page
      if (selectedPages.contact) {
        pagesArray.push({
          id: 'contact',
          title: 'Contact',
          sections: [
            { type: 'contact', variant: 'A' }
          ]
        });
      }

      // 3. Create Firebase Auth User
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 4. Save to Firestore
      const clientData = {
        business_name: content.business_name,
        tagline: content.tagline,
        about_text: content.about_text,
        contact_email: content.contact_email,
        contact_phone: content.contact_phone,
        services: content.services,
        images: content.images.filter(i => i),
        testimonials: content.testimonials.filter(t => t.name),
        theme_color: themeColor,
        slug,
        ownerEmail: user.email,
        created_at: new Date().toISOString(),
        pages: pagesArray,
        published: false
      };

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
      <div className="max-w-3xl mx-auto flex justify-end mb-4">
        <Link href="/login" className="text-sm font-medium text-blue-600 hover:text-blue-500">
          Already have an account? Log in
        </Link>
      </div>

      <div className="max-w-3xl mx-auto mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-center text-slate-900">Website Builder</h1>
        
        {/* Progress Bar */}
        <div className="mt-8 flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 -z-10" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 -z-10 transition-all duration-300" style={{ width: \`\${((step - 1) / 3) * 100}%\` }} />
          
          {['Pages', 'Content', 'Style', 'Review'].map((label, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className={\`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors \${step >= i + 1 ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-400 border-2 border-slate-200'}\`}>
                {step > i + 1 ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
              </div>
              <span className={\`text-xs font-semibold uppercase tracking-wider \${step >= i + 1 ? 'text-blue-600' : 'text-slate-400'}\`}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 p-8">
        {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">{error}</div>}

        {/* STEP 1: PAGES */}
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">What pages do you need?</h2>
              <p className="text-slate-500 mt-1">Select the pages you want on your website. You can always change this later.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.keys(selectedPages).map((pageKey) => (
                <div 
                  key={pageKey}
                  onClick={() => handlePageToggle(pageKey)}
                  className={\`p-4 rounded-xl border-2 flex items-center gap-4 cursor-pointer transition-all \${selectedPages[pageKey] ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-blue-200'} \${pageKey === 'home' ? 'opacity-70' : ''}\`}
                >
                  <div className={\`w-6 h-6 rounded border flex items-center justify-center \${selectedPages[pageKey] ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'}\`}>
                    {selectedPages[pageKey] && <CheckCircle2 className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="font-bold capitalize text-slate-900">{pageKey}</div>
                    {pageKey === 'home' && <div className="text-xs text-slate-500">Required</div>}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 flex justify-end border-t border-slate-100">
              <button onClick={() => setStep(2)} className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors">
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: CONTENT & AUTH */}
        {step === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Provide your content</h2>
              <p className="text-slate-500 mt-1">Fill out the basic information for your selected pages.</p>
            </div>

            <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
              
              {/* Account Setup */}
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-4">
                <h3 className="font-bold text-lg">Account Login</h3>
                <div className="grid grid-cols-2 gap-4">
                  <input required type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} className="w-full rounded-lg border-slate-300 border p-3 text-sm focus:ring-2 focus:ring-blue-600" />
                  <input required type="password" placeholder="Password (min 6 chars)" minLength={6} value={password} onChange={e => setPassword(e.target.value)} className="w-full rounded-lg border-slate-300 border p-3 text-sm focus:ring-2 focus:ring-blue-600" />
                </div>
              </div>

              {/* Home Fields */}
              <div className="space-y-4">
                <h3 className="font-bold text-lg border-b pb-2">Home Page Details</h3>
                <input required type="text" placeholder="Business Name" value={content.business_name} onChange={e => setContent({...content, business_name: e.target.value})} className="w-full rounded-lg border-slate-300 border p-3 text-sm" />
                <input required type="text" placeholder="Tagline (e.g., Premium Services)" value={content.tagline} onChange={e => setContent({...content, tagline: e.target.value})} className="w-full rounded-lg border-slate-300 border p-3 text-sm" />
              </div>

              {/* About Fields */}
              {selectedPages.about && (
                <div className="space-y-4">
                  <h3 className="font-bold text-lg border-b pb-2">About Page</h3>
                  <textarea required rows={4} placeholder="Tell your story..." value={content.about_text} onChange={e => setContent({...content, about_text: e.target.value})} className="w-full rounded-lg border-slate-300 border p-3 text-sm" />
                </div>
              )}

              {/* Services Fields */}
              {selectedPages.services && (
                <div className="space-y-4">
                  <h3 className="font-bold text-lg border-b pb-2">Services</h3>
                  {content.services.map((s, i) => (
                    <div key={i} className="flex gap-2">
                      <input required type="text" placeholder="Name" value={s.name} onChange={e => updateArrayItem('services', i, 'name', e.target.value)} className="flex-1 rounded-lg border p-2 text-sm" />
                      <input required type="text" placeholder="Desc" value={s.description} onChange={e => updateArrayItem('services', i, 'description', e.target.value)} className="flex-1 rounded-lg border p-2 text-sm" />
                      <input required type="text" placeholder="Price" value={s.price} onChange={e => updateArrayItem('services', i, 'price', e.target.value)} className="w-24 rounded-lg border p-2 text-sm" />
                    </div>
                  ))}
                  <button type="button" onClick={() => setContent({...content, services: [...content.services, {name:'', description:'', price:''}]})} className="text-sm text-blue-600 font-bold">+ Add Service</button>
                </div>
              )}

              {/* Gallery Fields */}
              {selectedPages.gallery && (
                <div className="space-y-4">
                  <h3 className="font-bold text-lg border-b pb-2">Gallery Image URLs</h3>
                  {content.images.map((img, i) => (
                    <input key={i} required type="url" placeholder="https://image-url..." value={img} onChange={e => updateArrayItem('images', i, null, e.target.value)} className="w-full rounded-lg border p-2 text-sm mb-2" />
                  ))}
                  <button type="button" onClick={() => setContent({...content, images: [...content.images, '']})} className="text-sm text-blue-600 font-bold">+ Add Image</button>
                </div>
              )}

              {/* Testimonials Fields */}
              {selectedPages.testimonials && (
                <div className="space-y-4">
                  <h3 className="font-bold text-lg border-b pb-2">Testimonials</h3>
                  {content.testimonials.map((t, i) => (
                    <div key={i} className="flex gap-2">
                      <input required type="text" placeholder="Customer Name" value={t.name} onChange={e => updateArrayItem('testimonials', i, 'name', e.target.value)} className="w-1/3 rounded-lg border p-2 text-sm" />
                      <input required type="text" placeholder="Quote..." value={t.quote} onChange={e => updateArrayItem('testimonials', i, 'quote', e.target.value)} className="flex-1 rounded-lg border p-2 text-sm" />
                    </div>
                  ))}
                  <button type="button" onClick={() => setContent({...content, testimonials: [...content.testimonials, {name:'', quote:''}]})} className="text-sm text-blue-600 font-bold">+ Add Testimonial</button>
                </div>
              )}

              {/* Contact Fields */}
              {selectedPages.contact && (
                <div className="space-y-4">
                  <h3 className="font-bold text-lg border-b pb-2">Contact Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="tel" placeholder="Phone Number" value={content.contact_phone} onChange={e => setContent({...content, contact_phone: e.target.value})} className="w-full rounded-lg border p-3 text-sm" />
                    <input required type="email" placeholder="Public Email" value={content.contact_email} onChange={e => setContent({...content, contact_email: e.target.value})} className="w-full rounded-lg border p-3 text-sm" />
                  </div>
                </div>
              )}

              <div className="pt-6 flex justify-between border-t border-slate-100">
                <button type="button" onClick={() => setStep(1)} className="px-6 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors">
                  Back
                </button>
                <button type="submit" className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors">
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 3: STYLE */}
        {step === 3 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Choose a Theme Color</h2>
              <p className="text-slate-500 mt-1">This will be used as the primary accent color across your site.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { name: 'Ocean Blue', hex: '#2563eb' },
                { name: 'Emerald', hex: '#059669' },
                { name: 'Rose', hex: '#e11d48' },
                { name: 'Amber', hex: '#d97706' },
                { name: 'Amethyst', hex: '#7c3aed' },
                { name: 'Slate', hex: '#334155' },
                { name: 'Obsidian', hex: '#0f172a' },
              ].map(color => (
                <div 
                  key={color.hex}
                  onClick={() => setThemeColor(color.hex)}
                  className={\`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center gap-3 transition-all \${themeColor === color.hex ? 'border-slate-900 shadow-md' : 'border-slate-200 hover:border-slate-300'}\`}
                >
                  <div className="w-12 h-12 rounded-full shadow-sm" style={{ backgroundColor: color.hex }} />
                  <span className="text-sm font-semibold">{color.name}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-sm font-semibold text-slate-700">Custom Color:</span>
              <input type="color" value={themeColor} onChange={e => setThemeColor(e.target.value)} className="w-10 h-10 p-0 border-0 rounded cursor-pointer" />
              <span className="text-sm uppercase font-mono">{themeColor}</span>
            </div>

            <div className="pt-6 flex justify-between border-t border-slate-100">
              <button onClick={() => setStep(2)} className="px-6 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors">
                Back
              </button>
              <button onClick={() => setStep(4)} className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-slate-800 transition-colors">
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: REVIEW */}
        {step === 4 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Ready to build!</h2>
              <p className="text-slate-500 mt-2">Review your selections below. We will generate your site and take you to the visual builder to customize the design.</p>
            </div>

            <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-medium">Business Name</span>
                <span className="font-bold">{content.business_name || 'Not provided'}</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-medium">Pages</span>
                <span className="font-bold">
                  {Object.entries(selectedPages).filter(([_, v]) => v).map(([k]) => k).join(', ')}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Theme Color</span>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: themeColor }} />
                  <span className="font-bold uppercase">{themeColor}</span>
                </div>
              </div>
            </div>

            <div className="pt-6 flex justify-between border-t border-slate-100">
              <button onClick={() => setStep(3)} className="px-6 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors">
                Back
              </button>
              <button 
                onClick={handleSubmit} 
                disabled={loading}
                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Generate & Enter Visual Builder'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
