"use client";

import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import SectionRenderer from './SectionRenderer';
import SiteFooter from './SiteFooter';
import { Loader2, Monitor, Palette, CheckCircle, LayoutTemplate, X, Edit3, Trash2, Plus, AlertCircle, ChevronDown, Wand2, ExternalLink, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { plans } from '../lib/plans';

export default function VisualEditor({ initialData }) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [saving, setSaving] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [pendingPlanId, setPendingPlanId] = useState(null);
  const [currentPageId, setCurrentPageId] = useState(data.pages[0]?.id || 'home');
  const [editingSectionIndex, setEditingSectionIndex] = useState(null);
  const [showAiReasoning, setShowAiReasoning] = useState(true);
  const [aiPrompt, setAiPrompt] = useState("");
  const [isModifyingAi, setIsModifyingAi] = useState(false);
  const [aiTargetSection, setAiTargetSection] = useState(null);
  const [aiError, setAiError] = useState(null);

  // Debounced save
  useEffect(() => {
    const saveChanges = async () => {
      setSaving(true);
      try {
        await updateDoc(doc(db, 'clients', data.id), {
          theme_color: data.theme_color,
          pages: data.pages
        });
      } catch (err) {
        console.error("Failed to save changes", err);
      } finally {
        setSaving(false);
      }
    };

    const timeout = setTimeout(saveChanges, 1000);
    return () => clearTimeout(timeout);
  }, [data]);

  const hasPlaceholders = () => {
    let placeholdersExist = false;
    data.pages.forEach(p => {
      p.sections.forEach(s => {
        if (s.data?._isPlaceholder) placeholdersExist = true;
      });
    });
    return placeholdersExist;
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

  const handlePublish = async (selectedPlanId = null, skipCheck = false) => {
    if (!skipCheck && hasPlaceholders()) {
      setPendingPlanId(selectedPlanId);
      setShowWarningModal(true);
      return;
    }
    
    try {
      if (data.planStatus !== 'active') {
        // Show modal if they haven't explicitly selected a plan from it yet
        if (!selectedPlanId) {
          setShowPlanModal(true);
          return;
        }

        setSaving(true);
        let planId = selectedPlanId || data.planId || 'monthly';
        if (planId === 'starter-monthly' || planId === 'basic') planId = 'monthly';
        
        const res = await loadRazorpay();
        if (!res) {
          alert('Razorpay SDK failed to load. Are you online?');
          setSaving(false);
          return;
        }

        const orderData = await fetch('/api/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ planId })
        }).then((t) => t.json());

        if (orderData.error) {
          alert(orderData.error);
          setSaving(false);
          return;
        }

        const options = {
          key: orderData.keyId,
          amount: orderData.amount,
          currency: 'INR',
          name: 'Sitezo',
          description: 'Website Subscription',
          order_id: orderData.orderId,
          prefill: {
            email: data.ownerEmail,
            contact: data.global_phone || ''
          },
          handler: async function (response) {
            try {
              const verifyRes = await fetch('/api/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  clientId: data.id,
                  planId: planId
                })
              }).then(t => t.json());

              if (verifyRes.success) {
                router.push('/dashboard');
              } else {
                alert('Payment verification failed.');
                setSaving(false);
              }
            } catch (err) {
              console.error(err);
              alert('Payment verification failed.');
              setSaving(false);
            }
          },
          modal: {
            ondismiss: function() {
              setSaving(false);
            }
          },
          theme: {
            color: data.theme_color || '#3b82f6'
          }
        };

        const paymentObject = new window.Razorpay(options);
        paymentObject.on('payment.failed', function (response) {
          alert("Payment failed, please try again.");
          setSaving(false);
        });
        paymentObject.open();
        return;
      }

      setSaving(true);
      await updateDoc(doc(db, 'clients', data.id), { published: true });
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
      setSaving(false);
    }
  };

  const handleAiModify = async () => {
    if (!aiPrompt.trim() || isModifyingAi) return;
    setIsModifyingAi(true);
    setAiError(null);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000);
    try {
      const res = await fetch('/api/ai-modify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          currentData: { pages: data.pages, theme_color: data.theme_color },
          prompt: aiPrompt,
          targetSection: aiTargetSection
        })
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const modifiedData = await res.json();
        let nextCurrentPageId = currentPageId;
        if (!modifiedData.pages.find(p => p.id === currentPageId)) {
          nextCurrentPageId = modifiedData.pages[0]?.id || 'home';
        }
        setData({ ...data, pages: modifiedData.pages, theme_color: modifiedData.theme_color });
        setCurrentPageId(nextCurrentPageId);
        setAiPrompt("");
        setAiError(null);
      } else {
        const errBody = await res.json().catch(() => ({}));
        setAiError(errBody.details || 'AI modification failed. Please try again.');
      }
    } catch (e) {
      clearTimeout(timeoutId);
      if (e.name === 'AbortError') {
        setAiError('Request timed out. Try a shorter/simpler prompt.');
      } else {
        console.error(e);
        setAiError('Could not reach AI service. Check your connection.');
      }
    } finally {
      setIsModifyingAi(false);
    }
  };


  const currentPageIndex = data.pages.findIndex(p => p.id === currentPageId);
  const currentPage = data.pages[currentPageIndex];

  const updateVariant = (pageIndex, sectionIndex, newVariant) => {
    const newPages = [...data.pages];
    newPages[pageIndex].sections[sectionIndex].variant = newVariant;
    setData({ ...data, pages: newPages });
  };

  const setGlobalVariant = (newVariant) => {
    if (!window.confirm(`Are you sure you want to change all sections across the entire site to Style ${newVariant}?`)) return;
    const newPages = data.pages.map(page => ({
      ...page,
      sections: page.sections.map(section => ({
        ...section,
        variant: newVariant
      }))
    }));
    setData({ ...data, pages: newPages });
  };

  const updateSectionData = (field, value) => {
    if (editingSectionIndex === null) return;
    const newPages = [...data.pages];
    const sectionData = newPages[currentPageIndex].sections[editingSectionIndex].data;
    
    sectionData[field] = value;
    if (sectionData._isPlaceholder) delete sectionData._isPlaceholder; // Remove placeholder flag on edit

    setData({ ...data, pages: newPages });
  };

  // ARRAY HELPERS
  const updateArrayData = (arrayField, index, objectField, value) => {
    if (editingSectionIndex === null) return;
    const newPages = [...data.pages];
    const sectionData = newPages[currentPageIndex].sections[editingSectionIndex].data;
    
    if (objectField === null) {
      sectionData[arrayField][index] = value;
    } else {
      sectionData[arrayField][index][objectField] = value;
    }
    
    if (sectionData._isPlaceholder) delete sectionData._isPlaceholder;
    setData({ ...data, pages: newPages });
  };

  const addArrayItem = (arrayField, emptyObject) => {
    if (editingSectionIndex === null) return;
    const newPages = [...data.pages];
    const sectionData = newPages[currentPageIndex].sections[editingSectionIndex].data;
    sectionData[arrayField] = [...(sectionData[arrayField] || []), emptyObject];
    if (sectionData._isPlaceholder) delete sectionData._isPlaceholder;
    setData({ ...data, pages: newPages });
  };

  const removeArrayItem = (arrayField, index) => {
    if (editingSectionIndex === null) return;
    const newPages = [...data.pages];
    const sectionData = newPages[currentPageIndex].sections[editingSectionIndex].data;
    sectionData[arrayField].splice(index, 1);
    if (sectionData._isPlaceholder) delete sectionData._isPlaceholder;
    setData({ ...data, pages: newPages });
  };

  const deleteSection = (sectionIndex) => {
    if (!window.confirm("Are you sure you want to delete this section?")) return;
    const newPages = [...data.pages];
    newPages[currentPageIndex].sections.splice(sectionIndex, 1);
    setData({ ...data, pages: newPages });
    if (editingSectionIndex === sectionIndex) {
      setEditingSectionIndex(null);
    } else if (editingSectionIndex > sectionIndex) {
      setEditingSectionIndex(editingSectionIndex - 1);
    }
  };

  // Form Renderer for active section
  const renderEditForm = () => {
    if (editingSectionIndex === null) return null;

    if (editingSectionIndex === 'footer') {
      return (
        <div className="space-y-6">
          <div>
            <label className="text-[10px] uppercase font-bold text-slate-500">Footer Style</label>
            <select value={data.footerVariant || 'A'} onChange={e => setData({...data, footerVariant: e.target.value})} className="w-full mt-1 p-2 bg-slate-900 text-white rounded text-sm border border-slate-700">
              <option value="A">Standard 3-Column</option>
              <option value="D">Luxury Minimal</option>
              <option value="E">Modern Dark Bento</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] uppercase font-bold text-slate-500">Phone</label>
            <input placeholder="e.g. +1 (555) 123-4567" value={data.global_phone || ''} onChange={e => setData({...data, global_phone: e.target.value})} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" />
          </div>
          <div>
            <label className="text-[10px] uppercase font-bold text-slate-500">Email</label>
            <input placeholder="e.g. contact@example.com" value={data.global_email || ''} onChange={e => setData({...data, global_email: e.target.value})} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" />
          </div>
          <div>
            <label className="text-[10px] uppercase font-bold text-slate-500">Address</label>
            <textarea placeholder="e.g. 123 Business Ave" value={data.global_address || ''} onChange={e => setData({...data, global_address: e.target.value})} rows={2} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" />
          </div>
        </div>
      );
    }

    const section = currentPage.sections[editingSectionIndex];
    const sd = section.data || {};

    return (
      <div className="space-y-6">
        {/* Global Section Effects */}
        <details className="group p-3 bg-slate-800 rounded border border-slate-700 mb-4 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex justify-between items-center cursor-pointer list-none">
            <h4 className="text-xs font-bold text-blue-400 uppercase">✨ Effects & Animations</h4>
            <ChevronDown className="w-4 h-4 text-blue-400 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <div className="space-y-3 mt-4 border-t border-slate-700 pt-3">
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500">Background Effect</label>
              <select value={sd.backgroundEffect || 'none'} onChange={e => updateSectionData('backgroundEffect', e.target.value)} className="w-full mt-1 p-2 bg-slate-900 text-white rounded text-sm border-0">
                <option value="none">None</option>
                <option value="particles">Particles</option>
                <option value="aurora">Soft Aurora</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500">Interactive Cursor/Hover</label>
              <select value={sd.cursorEffect || 'none'} onChange={e => updateSectionData('cursorEffect', e.target.value)} className="w-full mt-1 p-2 bg-slate-900 text-white rounded text-sm border-0">
                <option value="none">None</option>
                <option value="splash">Splash Cursor (Click & Drag)</option>
                <option value="glare">Glare Hover</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500">Text Animation</label>
              <select value={sd.textEffect || 'none'} onChange={e => updateSectionData('textEffect', e.target.value)} className="w-full mt-1 p-2 bg-slate-900 text-white rounded text-sm border-0">
                <option value="none">None</option>
                <option value="shiny">Shiny Text</option>
                <option value="split">Split Text</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500">Button Style</label>
              <select value={sd.buttonEffect || 'none'} onChange={e => updateSectionData('buttonEffect', e.target.value)} className="w-full mt-1 p-2 bg-slate-900 text-white rounded text-sm border-0">
                <option value="none">Default</option>
                <option value="specular">Specular Glow Button</option>
              </select>
            </div>
            {(section.type === 'about' || section.type === 'gallery') && (
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500">Image Gallery Style</label>
                <select value={sd.imageEffect || 'none'} onChange={e => updateSectionData('imageEffect', e.target.value)} className="w-full mt-1 p-2 bg-slate-900 text-white rounded text-sm border-0">
                  <option value="none">Default Grid</option>
                  <option value="orbit">Orbiting Images</option>
                </select>
              </div>
            )}
            {(section.type === 'services' || section.type === 'products') && (
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500">List/Grid Style</label>
                <select value={sd.listEffect || 'none'} onChange={e => updateSectionData('listEffect', e.target.value)} className="w-full mt-1 p-2 bg-slate-900 text-white rounded text-sm border-0">
                  <option value="none">Default Grid</option>
                  <option value="bento">Magic Bento Boxes</option>
                </select>
              </div>
            )}
          </div>
        </details>

        {section.type === 'hero' && (
          <>
            <div><label className="text-xs font-bold text-slate-500 uppercase">Business Name</label><input type="text" value={sd.business_name || ''} onChange={e => updateSectionData('business_name', e.target.value)} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" /></div>
            <div><label className="text-xs font-bold text-slate-500 uppercase">Tagline</label><textarea value={sd.tagline || ''} onChange={e => updateSectionData('tagline', e.target.value)} rows={3} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" /></div>
          </>
        )}
        
        {section.type === 'about' && (
          <div><label className="text-xs font-bold text-slate-500 uppercase">About Text</label><textarea value={sd.about_text || ''} onChange={e => updateSectionData('about_text', e.target.value)} rows={6} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" /></div>
        )}

        {section.type === 'services' && (
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Services List</label>
            {(sd.services || []).map((srv, i) => (
              <div key={i} className="mb-4 p-3 bg-slate-800 rounded border border-slate-700 relative">
                <button onClick={() => removeArrayItem('services', i)} className="absolute top-2 right-2 text-red-400"><Trash2 className="w-4 h-4"/></button>
                <input type="text" placeholder="Name" value={srv.name || ''} onChange={e => updateArrayData('services', i, 'name', e.target.value)} className="w-full mb-2 p-2 bg-slate-900 text-white rounded text-sm border-0" />
                <input type="text" placeholder="Description" value={srv.description || ''} onChange={e => updateArrayData('services', i, 'description', e.target.value)} className="w-full mb-2 p-2 bg-slate-900 text-white rounded text-sm border-0" />
                <input type="text" placeholder="Price" value={srv.price || ''} onChange={e => updateArrayData('services', i, 'price', e.target.value)} className="w-full p-2 bg-slate-900 text-white rounded text-sm border-0" />
              </div>
            ))}
            <button onClick={() => addArrayItem('services', {name:'', description:'', price:''})} className="text-xs font-bold text-blue-400 flex items-center gap-1"><Plus className="w-4 h-4"/> Add Service</button>
          </div>
        )}

        {section.type === 'products' && (
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Products List</label>
            {(sd.products || []).map((prod, i) => (
              <div key={i} className="mb-4 p-3 bg-slate-800 rounded border border-slate-700 relative">
                <button onClick={() => removeArrayItem('products', i)} className="absolute top-2 right-2 text-red-400"><Trash2 className="w-4 h-4"/></button>
                <input type="text" placeholder="Product Name" value={prod.name || ''} onChange={e => updateArrayData('products', i, 'name', e.target.value)} className="w-full mb-2 p-2 bg-slate-900 text-white rounded text-sm border-0" />
                <input type="text" placeholder="Price" value={prod.price || ''} onChange={e => updateArrayData('products', i, 'price', e.target.value)} className="w-full mb-2 p-2 bg-slate-900 text-white rounded text-sm border-0" />
                <input type="text" placeholder="Description" value={prod.description || ''} onChange={e => updateArrayData('products', i, 'description', e.target.value)} className="w-full mb-2 p-2 bg-slate-900 text-white rounded text-sm border-0" />
                <input type="url" placeholder="Image URL" value={prod.image || ''} onChange={e => updateArrayData('products', i, 'image', e.target.value)} className="w-full p-2 bg-slate-900 text-white rounded text-sm border-0" />
              </div>
            ))}
            <button onClick={() => addArrayItem('products', {name:'', price:'', description:'', image:''})} className="text-xs font-bold text-blue-400 flex items-center gap-1"><Plus className="w-4 h-4"/> Add Product</button>
          </div>
        )}

        {section.type === 'gallery' && (
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Image URLs</label>
            {(sd.images || []).map((img, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input type="url" value={img || ''} onChange={e => updateArrayData('images', i, null, e.target.value)} className="flex-1 p-2 bg-slate-800 text-white rounded text-sm border border-slate-700" />
                <button onClick={() => removeArrayItem('images', i)} className="text-red-400"><Trash2 className="w-4 h-4"/></button>
              </div>
            ))}
            <button onClick={() => addArrayItem('images', '')} className="text-xs font-bold text-blue-400 flex items-center gap-1 mt-2"><Plus className="w-4 h-4"/> Add Image</button>
          </div>
        )}

        {section.type === 'testimonials' && (
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Testimonials</label>
            {(sd.testimonials || []).map((t, i) => (
              <div key={i} className="mb-4 p-3 bg-slate-800 rounded border border-slate-700 relative">
                <button onClick={() => removeArrayItem('testimonials', i)} className="absolute top-2 right-2 text-red-400"><Trash2 className="w-4 h-4"/></button>
                <input type="text" placeholder="Client Name" value={t.name || ''} onChange={e => updateArrayData('testimonials', i, 'name', e.target.value)} className="w-full mb-2 p-2 bg-slate-900 text-white rounded text-sm border-0" />
                <textarea placeholder="Quote" value={t.quote || ''} onChange={e => updateArrayData('testimonials', i, 'quote', e.target.value)} rows={3} className="w-full p-2 bg-slate-900 text-white rounded text-sm border-0" />
              </div>
            ))}
            <button onClick={() => addArrayItem('testimonials', {name:'', quote:''})} className="text-xs font-bold text-blue-400 flex items-center gap-1"><Plus className="w-4 h-4"/> Add Testimonial</button>
          </div>
        )}

        {section.type === 'contact' && (
          <>
            <div><label className="text-xs font-bold text-slate-500 uppercase">Phone</label><input type="tel" value={sd.contact_phone || ''} onChange={e => updateSectionData('contact_phone', e.target.value)} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" /></div>
            <div><label className="text-xs font-bold text-slate-500 uppercase">Email</label><input type="email" value={sd.contact_email || ''} onChange={e => updateSectionData('contact_email', e.target.value)} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" /></div>
            <div><label className="text-xs font-bold text-slate-500 uppercase">Address</label><textarea value={sd.address || ''} onChange={e => updateSectionData('address', e.target.value)} rows={3} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" /></div>
          </>
        )}

        {section.type === 'cta' && (
          <>
            <div><label className="text-xs font-bold text-slate-500 uppercase">Heading</label><input type="text" value={sd.text || ''} onChange={e => updateSectionData('text', e.target.value)} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" /></div>
            <div><label className="text-xs font-bold text-slate-500 uppercase">Button Text</label><input type="text" value={sd.button_text || ''} onChange={e => updateSectionData('button_text', e.target.value)} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" /></div>
            <div><label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">WhatsApp Number <span className="text-green-400 normal-case text-[10px]">(Redirects button)</span></label><input type="text" placeholder="e.g. 15551234567" value={sd.whatsapp || ''} onChange={e => updateSectionData('whatsapp', e.target.value)} className="w-full mt-1 p-2 bg-slate-800 text-white rounded border border-slate-700" /></div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-900">
      
      {/* SIDEBAR / TOOLBAR */}
      <div className="w-72 flex-shrink-0 bg-slate-900 text-white flex flex-col border-r border-slate-800 overflow-y-auto">
        <div className="p-4 border-b border-slate-800 sticky top-0 bg-slate-900 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-lg">
              <Monitor className="w-5 h-5 text-blue-500" /> Site Builder
            </div>
            {editingSectionIndex !== null && (
              <button onClick={() => setEditingSectionIndex(null)} className="p-1 hover:bg-slate-800 rounded"><X className="w-5 h-5"/></button>
            )}
          </div>
          <div className="text-xs text-slate-400 mt-2 flex items-center gap-2">
            {saving ? <><Loader2 className="w-3 h-3 animate-spin" /> Saving...</> : <><CheckCircle className="w-3 h-3 text-green-500" /> Saved</>}
          </div>
        </div>

        <div className="flex-1 p-4">
          {editingSectionIndex !== null ? (
            // CONTENT EDITOR MODE
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-6 flex items-center gap-2">
                <Edit3 className="w-4 h-4"/> Edit {editingSectionIndex === 'footer' ? 'Footer' : currentPage.sections[editingSectionIndex].type}
              </h3>
              {renderEditForm()}
            </div>
          ) : (
            // GLOBAL CONTROLS MODE
            <div className="space-y-8 animate-in fade-in duration-300">
              
              {/* Pages Nav */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2"><LayoutTemplate className="w-4 h-4"/> Navigate Pages</h3>
                <div className="space-y-1">
                  {data.pages.map(page => (
                    <button 
                      key={page.id}
                      onClick={() => setCurrentPageId(page.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPageId === page.id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
                    >
                      {page.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Global Template */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2"><LayoutTemplate className="w-4 h-4"/> Global Template</h3>
                <div className="flex flex-col gap-2">
                  {[
                    { id: 'A', name: 'Modern Minimal' },
                    { id: 'B', name: 'Bold & Vibrant' },
                    { id: 'C', name: 'Classic Elegance' }
                  ].map(template => (
                    <button
                      key={template.id}
                      onClick={() => setGlobalVariant(template.id)}
                      className="w-full py-3 rounded-lg font-bold text-sm transition-colors bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700 text-left px-4 flex justify-between items-center"
                    >
                      <span>{template.name}</span>
                      <span className="text-[10px] text-slate-500 font-normal border border-slate-600 px-2 py-0.5 rounded">Apply</span>
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-slate-500 mt-2 leading-tight">Selecting a template will instantly update the design of every section across your entire website.</p>
              </div>

              {/* Theme Color */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2"><Palette className="w-4 h-4"/> Global Theme</h3>
                <input 
                  type="color" 
                  value={data.theme_color || '#3b82f6'}
                  onChange={e => setData({...data, theme_color: e.target.value})}
                  className="w-full h-10 p-0 rounded cursor-pointer border-0"
                />
                <div className="text-center text-xs font-mono mt-1 text-slate-400 uppercase">{data.theme_color || '#3b82f6'}</div>
              </div>

              {/* Custom Requirements */}
              {data.customRequirements && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2"><Edit3 className="w-4 h-4"/> Custom Requests</h3>
                  <div className="p-3 bg-slate-800 rounded-lg border border-slate-700 text-sm text-slate-300 italic">
                    "{data.customRequirements}"
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 leading-tight">These requests are saved to your profile for future custom development.</p>
                </div>
              )}
              
              {hasPlaceholders() && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-400">Your site contains dummy content. Hover over sections and click 'Edit Content' to add your real details.</p>
                </div>
              )}


            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-800 sticky bottom-0 bg-slate-900 flex gap-3">
          <button 
            onClick={() => window.open(`/site/${data.slug}`, '_blank')}
            className="flex-1 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200 font-bold py-3 px-2 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <ExternalLink className="w-4 h-4" /> Preview
          </button>
          <button 
            onClick={() => handlePublish()}
            className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-2 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
          >
            Publish Site
          </button>
        </div>
      </div>

      {/* LIVE PREVIEW CANVAS */}
      <div className="flex-1 overflow-y-auto bg-slate-50 relative">
        <div className="min-h-full font-sans" style={{ '--theme-color': data.theme_color || '#3b82f6' }}>
          
          {/* Mock Navbar inside preview */}
          {(!currentPage?.sections?.some(s => s.type === 'Navbar')) && data.pages.length > 1 && (
            <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                  <div className="font-extrabold text-xl tracking-tight" style={{ color: data.theme_color }}>
                    {data.pages[0].sections.find(s=>s.type==='hero')?.data?.business_name || 'My Business'}
                  </div>
                  <div className="flex gap-6">
                    {data.pages.map((page) => (
                      <button 
                        key={page.id} 
                        onClick={() => setCurrentPageId(page.id)}
                        className={`text-sm font-medium transition-colors hover:opacity-80 cursor-pointer ${currentPageId === page.id ? 'opacity-100' : 'text-slate-500'}`}
                        style={currentPageId === page.id ? { color: data.theme_color } : {}}
                      >
                        {page.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </nav>
          )}

          {/* Interactive Sections */}
          <main>
            {currentPage?.sections.map((section, sectionIndex) => (
              <div 
                key={sectionIndex} 
                onClick={() => setAiTargetSection(section.type)}
                className={`group relative border-2 transition-all cursor-pointer ${editingSectionIndex === sectionIndex ? 'border-blue-500 z-30 shadow-2xl' : aiTargetSection === section.type ? 'border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)] z-20' : 'border-transparent hover:border-blue-300'}`}
              >
                
                {/* Editing Overlays */}
                <div className="absolute top-4 right-4 z-50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-2 items-end">
                  
                  {/* Edit Content Button */}
                  <button 
                    onClick={(e) => { e.stopPropagation(); setEditingSectionIndex(sectionIndex); }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-xl font-bold text-sm hover:bg-blue-700 flex items-center gap-2"
                  >
                    <Edit3 className="w-4 h-4" /> Edit Content
                  </button>
                  
                  {/* Delete Section Button */}
                  <button 
                    onClick={(e) => { e.stopPropagation(); deleteSection(sectionIndex); }}
                    className="bg-red-500/90 text-white px-3 py-2 rounded-lg shadow-xl font-bold text-sm hover:bg-red-600 flex items-center gap-2 backdrop-blur-md"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </div>

                {/* Render Section */}
                <div className={`transition-all ${section.variant ? 'opacity-100' : 'opacity-0'} ${editingSectionIndex !== null && editingSectionIndex !== sectionIndex ? 'opacity-40' : ''}`}>
                  <SectionRenderer 
                    type={section.type}
                    variant={section.variant}
                    data={section.data || {}}
                    themeColor={data.theme_color}
                  />
                </div>
              </div>
            ))}
          </main>
          
          {data.aiReasoning && showAiReasoning && (
            <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-white rounded-xl shadow-2xl border border-blue-200 p-5 animate-in slide-in-from-bottom-8 fade-in duration-500">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-blue-600 flex items-center gap-2">
                  <span className="text-xl">✨</span> AI Setup Complete
                </h4>
                <button onClick={() => setShowAiReasoning(false)} className="text-slate-400 hover:text-slate-600 p-1">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm font-medium text-slate-800 mb-2">Based on your description, we've set up your site — feel free to customize anything!</p>
              <p className="text-xs text-slate-500 italic leading-relaxed">"{data.aiReasoning}"</p>
            </div>
          )}

          {/* Interactive Footer */}
          {!currentPage?.sections?.some(s => s.type === 'Footer') && (
          <div className="pb-32">
            <div 
              onClick={() => setAiTargetSection('footer')}
              className={`group relative border-2 transition-all cursor-pointer ${editingSectionIndex === 'footer' ? 'border-blue-500 z-30 shadow-2xl' : aiTargetSection === 'footer' ? 'border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)] z-20' : 'border-transparent hover:border-blue-300'}`}
            >
              <div className="absolute top-4 right-4 z-50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-2 items-end">
                <button 
                  onClick={(e) => { e.stopPropagation(); setEditingSectionIndex('footer'); }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-xl font-bold text-sm hover:bg-blue-700 flex items-center gap-2"
                >
                  <Edit3 className="w-4 h-4" /> Edit Content
                </button>
              </div>

              <div className={`transition-all ${editingSectionIndex !== null && editingSectionIndex !== 'footer' ? 'opacity-40' : ''}`}>
                <SiteFooter data={data} currentSlug={initialData.slug} />
              </div>
            </div>
          </div>
          )}
        </div>

        {/* Floating Iterative AI Edit */}
        <div className="fixed bottom-6 left-[calc(50%+144px)] -translate-x-1/2 z-50 w-full max-w-2xl px-4 animate-in slide-in-from-bottom-8 duration-500">
          <div className="bg-slate-900/95 backdrop-blur-xl border border-slate-700 shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-2xl p-2 flex flex-col">
            
            {aiTargetSection && (
              <div className="w-full px-3 pt-2 pb-2 border-b border-slate-800 flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold text-slate-500">Targeting:</span>
                <div className="bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider">
                  {aiTargetSection}
                  <button onClick={() => setAiTargetSection(null)} className="hover:text-white transition-colors ml-1 p-0.5"><X className="w-3 h-3" /></button>
                </div>
              </div>
            )}

            <div className="w-full relative flex items-center">
              <Wand2 className="w-5 h-5 text-blue-400 absolute left-4 pointer-events-none" />
              <input 
                type="text"
                value={aiPrompt}
                onChange={e => { setAiPrompt(e.target.value); if (aiError) setAiError(null); }}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleAiModify();
                  }
                }}
                placeholder="Ask AI to modify your site..."
                className="w-full bg-transparent border-0 focus:ring-0 outline-none pl-12 pr-16 py-4 text-white placeholder:text-slate-500 text-base"
              />
              <button 
                onClick={handleAiModify}
                disabled={isModifyingAi || !aiPrompt.trim()}
                className="absolute right-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl p-2 transition-colors flex items-center justify-center shadow-lg"
              >
                {isModifyingAi ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
              </button>
            </div>
            {isModifyingAi && (
              <div className="w-full text-center pb-2 pt-1 border-t border-slate-800">
                <span className="text-xs font-medium text-blue-400 animate-pulse flex items-center justify-center gap-2">
                  <Loader2 className="w-3 h-3 animate-spin" /> AI is magically updating your site...
                </span>
              </div>
            )}
            {!isModifyingAi && aiError && (
              <div className="w-full px-4 pb-2 pt-1 border-t border-red-900/40">
                <span className="text-xs font-medium text-red-400 flex items-center gap-2">
                  <X className="w-3 h-3 flex-shrink-0" /> {aiError}
                  <button onClick={() => setAiError(null)} className="ml-auto text-slate-500 hover:text-slate-300 transition-colors"><X className="w-3 h-3" /></button>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Plan Selection Modal */}
      {showPlanModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl w-full max-w-4xl p-6 md:p-10 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowPlanModal(false)} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 bg-slate-100 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Activate Your Site</h2>
              <p className="text-slate-500 mt-3 text-lg">Choose a plan to publish your website and make it live.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {plans.map(plan => (
                <div key={plan.id} className={`border-2 rounded-3xl p-8 relative transition-all ${plan.highlight ? 'border-blue-600 bg-blue-50/30' : 'border-slate-200 hover:border-slate-300'}`}>
                  {plan.badge && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-slate-900">₹{plan.price}</span>
                    <span className="text-slate-500 font-medium">{plan.period}</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-3 mb-8">{plan.desc}</p>
                  
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => {
                      setShowPlanModal(false);
                      handlePublish(plan.id, true);
                    }}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold transition-all shadow-sm ${plan.highlight ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                  >
                    Publish & Pay ₹{plan.price}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Warning Modal */}
      {showWarningModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 sm:p-8 shadow-2xl relative">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-amber-500" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-2">Wait a second!</h2>
            <p className="text-slate-500 text-center mb-8">
              Some sections on your website still contain example placeholder content. Are you sure you want to publish?
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowWarningModal(false)}
                className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setShowWarningModal(false);
                  handlePublish(pendingPlanId, true);
                }}
                className="flex-1 px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-colors"
              >
                Publish Anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
