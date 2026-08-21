"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { db, auth } from '../../lib/firebase';
import { collection, doc, setDoc, query, where, getDocs } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { Loader2, Plus, Trash2, Eye, X } from 'lucide-react';
import Link from 'next/link';

import ModernMinimal from '../../components/templates/ModernMinimal';
import BoldVibrant from '../../components/templates/BoldVibrant';
import ElegantClassic from '../../components/templates/ElegantClassic';

export default function CreateSite() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [previewTemplate, setPreviewTemplate] = useState(null); // holds templateId to preview
  
  // Auth state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Site state
  const [formData, setFormData] = useState({
    templateId: 'modern-minimal',
    business_name: '',
    tagline: '',
    about_text: '',
    contact_phone: '',
    contact_email: '',
    theme_color: '#3b82f6',
    images: [''],
    services: [{ name: '', description: '', price: '' }],
  });

  const generateSlug = (name) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const checkSlugUnique = async (slug) => {
    const q = query(collection(db, 'clients'), where('slug', '==', slug));
    const querySnapshot = await getDocs(q);
    return querySnapshot.empty;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Check/Generate Slug
      let slug = generateSlug(formData.business_name);
      const isUnique = await checkSlugUnique(slug);
      if (!isUnique) {
        // If they hit a collision, we can append a random number for now
        slug = `${slug}-${Math.floor(Math.random() * 1000)}`;
      }

      // 2. Create Firebase Auth User
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 3. Save Site Data to Firestore (using UID as doc ID)
      const clientData = {
        ...formData,
        slug,
        ownerEmail: user.email,
        created_at: new Date().toISOString()
      };

      await setDoc(doc(db, 'clients', user.uid), clientData);
      
      // 4. Redirect to Dashboard
      router.push(`/dashboard`);
    } catch (error) {
      console.error("Error creating site:", error);
      alert(error.message || "Error creating site. Please check console.");
    } finally {
      setLoading(false);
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

  const renderPreview = () => {
    if (!previewTemplate) return null;
    let TemplateComponent;
    if (previewTemplate === 'modern-minimal') TemplateComponent = ModernMinimal;
    if (previewTemplate === 'bold-vibrant') TemplateComponent = BoldVibrant;
    if (previewTemplate === 'elegant-classic') TemplateComponent = ElegantClassic;

    return (
      <div className="fixed inset-0 z-[100] bg-white flex flex-col">
        <div className="flex items-center justify-between p-4 bg-slate-900 text-white shadow-md z-[110]">
          <div className="font-medium flex items-center gap-2">
            <Eye className="w-5 h-5" /> Live Preview
          </div>
          <button 
            onClick={() => setPreviewTemplate(null)}
            className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors text-sm font-bold"
          >
            <X className="w-4 h-4" /> Close Preview
          </button>
        </div>
        <div className="flex-1 overflow-y-auto relative bg-slate-100">
          <div className="w-full bg-white shadow-2xl origin-top">
            <TemplateComponent data={formData} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {renderPreview()}
      <div className="max-w-3xl mx-auto flex justify-end mb-4">
        <Link href="/login" className="text-sm font-medium text-blue-600 hover:text-blue-500">
          Already have an account? Log in
        </Link>
      </div>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight">Create Your Website</h1>
          <p className="mt-4 text-lg text-slate-600">
            {step === 1 ? "Step 1: Fill in your business details" : "Step 2: Choose your template"}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 p-8">
          {step === 2 ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { id: 'modern-minimal', name: 'Modern Minimal', desc: 'Clean, spacious, professional. Ideal for consultants.', color: 'bg-blue-100' },
                  { id: 'bold-vibrant', name: 'Bold & Vibrant', desc: 'High energy, gradients, animations. Ideal for creatives.', color: 'bg-pink-100' },
                  { id: 'elegant-classic', name: 'Elegant Classic', desc: 'Refined, sophisticated, serif fonts. Ideal for boutiques.', color: 'bg-amber-100' },
                ].map((tpl) => (
                  <div 
                    key={tpl.id} 
                    onClick={() => setFormData({...formData, templateId: tpl.id})}
                    className={`cursor-pointer rounded-2xl border-2 transition-all p-6 ${formData.templateId === tpl.id ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-slate-200 hover:border-blue-300'}`}
                  >
                    <div className={`w-full aspect-[4/3] rounded-xl mb-4 ${tpl.color}`} />
                    <h3 className="font-bold text-lg text-slate-900 mb-2">{tpl.name}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{tpl.desc}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${formData.templateId === tpl.id ? 'border-blue-600 bg-blue-600' : 'border-slate-300'}`}>
                          {formData.templateId === tpl.id && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                        <span className="text-sm font-medium text-slate-700">Select</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewTemplate(tpl.id);
                        }}
                        className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" /> Preview
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button 
                  onClick={() => setStep(1)}
                  className="px-6 py-4 border border-slate-300 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors"
                >
                  &larr; Back
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={loading}
                  className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin inline" /> : "Sign Up & Generate Website"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-8">
            
            {/* Account Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold border-b pb-2 border-slate-100">Account Details</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Account Email</label>
                  <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Password</label>
                  <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" placeholder="Min 6 characters" minLength="6" />
                </div>
              </div>
            </div>

            {/* Basic Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold border-b pb-2 border-slate-100">Business Information</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Business Name</label>
                  <input required type="text" value={formData.business_name} onChange={e => setFormData({...formData, business_name: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" placeholder="e.g. Rahul Salon" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Tagline</label>
                  <input required type="text" value={formData.tagline} onChange={e => setFormData({...formData, tagline: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" placeholder="e.g. Premium Grooming" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">About Text</label>
                <textarea required rows={4} value={formData.about_text} onChange={e => setFormData({...formData, about_text: e.target.value})} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" placeholder="Tell us about your business..." />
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
                {formData.images.map((img, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <input type="url" value={img} onChange={e => updateImage(index, e.target.value)} className="flex-1 rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-2.5 text-sm" placeholder="https://source.unsplash.com/random" />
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

            <div className="pt-6">
              <button type="submit" className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all">
                Next Step &rarr;
              </button>
            </div>
          </form>
          )}
        </div>
      </div>
    </div>
  );
}
