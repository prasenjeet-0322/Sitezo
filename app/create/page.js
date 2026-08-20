"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { db, auth } from '../../lib/firebase';
import { collection, doc, setDoc, query, where, getDocs } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function CreateSite() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  // Auth state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Site state
  const [formData, setFormData] = useState({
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

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto flex justify-end mb-4">
        <Link href="/login" className="text-sm font-medium text-blue-600 hover:text-blue-500">
          Already have an account? Log in
        </Link>
      </div>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight">Create Your Website</h1>
          <p className="mt-4 text-lg text-slate-600">Create an account and fill in your business details.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            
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
              <button disabled={loading} type="submit" className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all">
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Sign Up & Generate Website"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
