"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { db, auth } from '../../lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { Loader2, Plus, Trash2, ExternalLink, LogOut, Check } from 'lucide-react';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedStatus, setSavedStatus] = useState(false);
  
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
        const docRef = doc(db, 'clients', currentUser.uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          // Ensure arrays exist to prevent undefined map errors
          setFormData({
            ...data,
            services: data.services || [],
            images: data.images || []
          });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedStatus(false);

    try {
      const docRef = doc(db, 'clients', user.uid);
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
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Welcome, {formData.business_name || 'Business Owner'}</h1>
            <p className="text-slate-600 mt-1">Manage your website content here.</p>
          </div>
          <div className="flex items-center gap-4">
            {formData.pages && (
              <a 
                href={`/preview/${formData.slug}`} 
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-bold shadow-sm"
              >
                Design Editor
              </a>
            )}
            {formData.slug && (
              <a 
                href={`/site/${formData.slug}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-medium"
              >
                View Live Site <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <button onClick={handleLogout} className="flex items-center gap-2 text-slate-500 hover:text-slate-700 text-sm font-medium">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {formData.pages ? (
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-12 text-center">
            <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <ExternalLink className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Design & Content Editor</h2>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">
              Your website uses the new modular builder. All content editing, layout changes, and color selections happen in the live Visual Editor.
            </p>
            <a 
              href={\`/preview/\${formData.slug}\`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-bold shadow-lg"
            >
              Open Visual Editor
            </a>
          </div>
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
    </div>
  );
}
