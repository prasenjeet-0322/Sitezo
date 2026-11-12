"use client";

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { db, auth } from '../lib/firebase';
import { doc, updateDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import SectionRenderer from './SectionRenderer';
import SiteFooter from './SiteFooter';
import { resolveSitePage } from '../lib/pageResolver';
import { useRouter } from 'next/navigation';
import { Loader2, Monitor, Smartphone, Palette, CheckCircle, LayoutTemplate, X, Edit3, Trash2, Plus, AlertCircle, ChevronDown, Wand2, ExternalLink, CheckCircle2, HelpCircle, MousePointerClick, ArrowRight, ArrowLeft, Sparkles, Heart, MessageCircle, ShoppingBag, Eye, Star, Upload, Globe, Link2, Copy, Rocket, Check, RotateCcw, RotateCw, Undo2, Redo2, Clock } from 'lucide-react';
import { plans } from '../lib/plans';

const IframePreview = ({ children, themeColor, className, onNavigate, pageKey }) => {
  const [contentRef, setContentRef] = useState(null);
  const mountNode = contentRef?.contentWindow?.document?.body;

  // Inject CSS and handle clicks once when contentRef is ready
  useEffect(() => {
    if (contentRef && contentRef.contentWindow) {
      const doc = contentRef.contentWindow.document;
      
      if (!doc.head.dataset.stylesInjected) {
        doc.head.innerHTML = '';
        Array.from(document.head.querySelectorAll('style, link[rel="stylesheet"]')).forEach(node => {
          doc.head.appendChild(node.cloneNode(true));
        });
        doc.body.style.margin = '0';
        doc.body.style.padding = '0';
        doc.body.style.backgroundColor = 'transparent';
        
        const parentStyle = window.getComputedStyle(document.body);
        doc.body.style.fontFamily = parentStyle.fontFamily;
        doc.head.dataset.stylesInjected = "true";
      }

      const handleClick = (e) => {
        const targetEl = e.target instanceof Element ? e.target : e.target?.parentElement;
        const a = targetEl?.closest?.('a');
        if (!a) return;

        const href = a.getAttribute('href');
        if (!href) return;

        if (href.includes('?pageId=')) {
          e.preventDefault();
          e.stopPropagation();
          if (onNavigate) {
            const url = new URL(href, 'http://localhost');
            const pageId = url.searchParams.get('pageId');
            if (pageId) onNavigate(pageId);
          }
        } else if (href.startsWith('/site/')) {
          e.preventDefault();
          e.stopPropagation();
          const url = new URL(href, 'http://localhost');
          const parts = url.pathname.split('/').filter(Boolean);
          const targetPageId = parts[2] || 'home';
          if (onNavigate) onNavigate(targetPageId);
        } else if (href.startsWith('#')) {
          e.preventDefault();
          if (href.length > 1) {
            const hashId = href.slice(1);
            const targetSection = doc.getElementById(hashId);
            if (targetSection) {
              targetSection.scrollIntoView({ behavior: 'smooth' });
            } else if (onNavigate) {
              onNavigate(hashId);
            }
          }
        } else {
          // Prevent external links from navigating the preview iframe away
          e.preventDefault();
          window.open(href, '_blank', 'noopener,noreferrer');
        }
      };

      // Use capture phase on document so navigation links work even inside clickable section wrappers
      doc.addEventListener('click', handleClick, true);
      return () => {
        doc.removeEventListener('click', handleClick, true);
      };
    }
  }, [contentRef, onNavigate]);

  // Reset scroll position inside iframe when switching preview pages
  useEffect(() => {
    if (contentRef?.contentWindow) {
      contentRef.contentWindow.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [contentRef, pageKey]);

  // Update theme color independently to avoid CSS remount flash
  useEffect(() => {
    if (contentRef && contentRef.contentWindow && themeColor) {
      contentRef.contentWindow.document.documentElement.style.setProperty('--theme-color', themeColor);
    }
  }, [contentRef, themeColor]);

  return (
    <iframe
      title="Mobile Preview"
      ref={setContentRef}
      className={className}
      style={{ border: 'none' }}
    >
      {mountNode && createPortal(children, mountNode)}
    </iframe>
  );
};

// Dynamic helper to extract store product categories from data
export const getStoreCategories = (data) => {
  let categories = [];
  if (data?.pages && Array.isArray(data.pages)) {
    data.pages.forEach(p => {
      p.sections?.forEach(s => {
        const typeStr = (s.type || '').toLowerCase();
        if ((typeStr === 'products' || typeStr === 'shop' || typeStr === 'featured_products' || typeStr === 'gallery') && s.data) {
          if (Array.isArray(s.data.categories) && s.data.categories.length > 0) {
            const list = s.data.categories
              .filter(c => c && c.id !== 'all' && (c.name || typeof c === 'string'))
              .map(c => typeof c === 'string' ? c : c.name)
              .filter(Boolean);
            if (list.length > 0) categories = list;
          } else if (Array.isArray(s.data.products) && s.data.products.length > 0) {
            const set = new Set(s.data.products.map(pr => pr.category).filter(Boolean));
            if (set.size > 0) categories = Array.from(set);
          }
        }
      });
    });
  }
  if (categories.length === 0 && Array.isArray(data?.nav_categories) && data.nav_categories.length > 0) {
    categories = data.nav_categories;
  }
  return categories;
};

// Social Link Editor with dedicated Delete Button
const SocialLinkField = ({ label, placeholder, value, onChange }) => {
  const hasValue = Boolean(value && value.trim() !== '');

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <label className="text-[10px] text-slate-600 font-bold block">{label}</label>
        {hasValue && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-[10px] text-red-500 hover:text-red-700 hover:underline flex items-center gap-1 font-medium transition-colors"
            title={`Delete ${label}`}
          >
            <Trash2 size={11} />
            <span>Remove</span>
          </button>
        )}
      </div>
      <div className="flex items-center gap-1.5">
        <input 
          type="url" 
          placeholder={placeholder} 
          value={value || ''} 
          onChange={e => onChange(e.target.value)} 
          className="flex-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none font-mono" 
        />
        {hasValue && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 border border-slate-200 rounded-lg transition-colors"
            title={`Delete ${label}`}
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  );
};

// Interactive Tag/Link Manager with (X) Delete Buttons
const TagListManager = ({ label, links = [], onUpdate, placeholder = "Add link...", defaultSuggestions = [] }) => {
  const [inputValue, setInputValue] = useState('');
  
  const items = Array.isArray(links) 
    ? links 
    : (typeof links === 'string' && links.trim() !== '' ? links.split(',').map(s => s.trim()).filter(Boolean) : []);

  const handleDelete = (index) => {
    const next = items.filter((_, i) => i !== index);
    onUpdate(next);
  };

  const handleAdd = () => {
    const val = inputValue.trim();
    if (!val) return;
    const splitItems = val.split(',').map(s => s.trim()).filter(Boolean);
    onUpdate([...items, ...splitItems]);
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-[10px] text-slate-600 font-bold block">{label}</label>
        {items.length > 0 && (
          <button
            type="button"
            onClick={() => onUpdate([])}
            className="text-[9px] text-red-500 hover:text-red-700 hover:underline flex items-center gap-0.5 font-medium"
            title="Clear all links"
          >
            <Trash2 size={10} />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Pill Chips with (X) Delete Button */}
      <div className="flex flex-wrap gap-1.5 p-2 bg-white rounded-lg border border-slate-200 min-h-[38px] items-center">
        {items.length === 0 ? (
          <span className="text-[11px] text-slate-400 italic">No links added yet.</span>
        ) : (
          items.map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-700 rounded-md text-xs font-medium border border-slate-200 hover:border-red-200 transition-colors"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => handleDelete(idx)}
                className="text-slate-400 hover:text-red-600 focus:outline-none p-0.5 rounded transition-colors"
                title={`Delete "${item}"`}
              >
                <X size={12} />
              </button>
            </span>
          ))
        )}
      </div>

      {/* Add input */}
      <div className="flex gap-1.5">
        <input
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!inputValue.trim()}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
        >
          <Plus size={13} />
          <span>Add</span>
        </button>
      </div>

      {defaultSuggestions.length > 0 && (
        <div className="flex items-center justify-between pt-0.5">
          <button
            type="button"
            onClick={() => onUpdate(defaultSuggestions)}
            className="text-[10px] text-blue-600 hover:underline font-medium"
          >
            ⚡ Sync with active store categories ({defaultSuggestions.slice(0, 3).join(', ')}...)
          </button>
        </div>
      )}
    </div>
  );
};

const defaultJewelryProducts = [
  {
    id: 1,
    name: "Amethyst Silver Wire Chain",
    category: "necklaces",
    price: "Rs. 1,450.00",
    originalPrice: "Rs. 1,950.00",
    inStock: true,
    tag: "BESTSELLER",
    metal: "92.5 Sterling Silver",
    sizes: "16 inch, 18 inch",
    description: "Handcrafted natural amethyst suspended in pure 92.5 sterling silver wire setting.",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Natural Fluorite Statement Ring",
    category: "rings",
    price: "Rs. 950.00",
    originalPrice: "Rs. 1,350.00",
    inStock: true,
    tag: "NEW",
    metal: "22KT Gold Polish",
    sizes: "Size 6, 7, 8 (Adjustable)",
    description: "Multi-tonal rainbow fluorite gem bezel-set with radiant mirror polish.",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Magnetic Hematite Energy Bracelet",
    category: "bracelets",
    price: "Rs. 650.00",
    originalPrice: "Rs. 899.00",
    inStock: true,
    metal: "Natural Mineral Beads",
    sizes: "7.5 inch Elastic",
    description: "Polished metallic hematite beads designed for grounding and balance.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Zodiac Manifestation Citrine Bracelet",
    category: "zodiac",
    price: "Rs. 1,200.00",
    originalPrice: "Rs. 1,600.00",
    inStock: true,
    tag: "POPULAR",
    metal: "18KT Gold Accents",
    sizes: "7 inch Stretch",
    description: "Solar plexus citrine quartz beads paired with floral crystal spacer.",
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Raw Amethyst Beaded Choker",
    category: "necklaces",
    price: "Rs. 1,650.00",
    originalPrice: "Rs. 2,200.00",
    inStock: true,
    metal: "92.5 Sterling Silver",
    sizes: "14 inch + 2 inch Extender",
    description: "Hand-strung raw tumbled amethyst beads with silver lobster clasp.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Rose Quartz Crystal Bonsai Tree",
    category: "trees",
    price: "Rs. 1,850.00",
    originalPrice: "Rs. 2,500.00",
    inStock: true,
    tag: "LIMITED",
    metal: "Twisted Golden Copper",
    sizes: "Height 7 inch",
    description: "300 genuine rose quartz gemstone chips hand-twisted onto golden wire bonsai base.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
  }
];

const defaultJewelryCategories = [
  { id: 'all', name: 'All Items', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=200&q=80' },
  { id: 'rings', name: 'Rings', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=200&q=80' },
  { id: 'necklaces', name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=200&q=80' },
  { id: 'bracelets', name: 'Bracelets', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=200&q=80' },
  { id: 'anklets', name: 'Anklets', image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=200&q=80' },
  { id: 'zodiac', name: 'Zodiac', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=200&q=80' },
  { id: 'trees', name: 'Gem Trees', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80' },
  { id: 'coasters', name: 'Coasters', image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=200&q=80' },
  { id: 'decor', name: 'Frames', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=200&q=80' },
  { id: 'combos', name: 'Combos', image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=200&q=80' },
  { id: 'charms', name: 'Charms', image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=200&q=80' }
];

const sanitizeSiteData = (raw) => {
  if (!raw || !raw.pages) return raw;
  const BROKEN_404_URL = "photo-1605100804763-247f67b2548e";
  const WORKING_RING_URL = "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80";
  const WORKING_RING_THUMB = "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=200&q=80";

  const sanitizedPages = raw.pages.map(page => ({
    ...page,
    sections: (page.sections || []).map(sec => {
      if (!sec.data) return sec;
      const sd = { ...sec.data };
      if (Array.isArray(sd.products)) {
        sd.products = sd.products.map(p => {
          if (p.image && p.image.includes(BROKEN_404_URL)) {
            return { ...p, image: WORKING_RING_URL };
          }
          return p;
        });
      }
      if (Array.isArray(sd.categories)) {
        sd.categories = sd.categories.map(c => {
          if (c.image && c.image.includes(BROKEN_404_URL)) {
            return { ...c, image: WORKING_RING_THUMB };
          }
          return c;
        });
      }
      return { ...sec, data: sd };
    })
  }));

  return { ...raw, pages: sanitizedPages };
};

export default function VisualEditor({ initialData }) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [currentPageId, setCurrentPageId] = useState(initialData.pages[0]?.id || 'home');
  const [editingSectionIndex, setEditingSectionIndex] = useState(null);
  const [saving, setSaving] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [pendingPlanId, setPendingPlanId] = useState(null);
  const [aiPrompt, setAiPrompt] = useState("");
  const [isModifyingAi, setIsModifyingAi] = useState(false);
  const [aiTargetSection, setAiTargetSection] = useState(null);
  const [aiError, setAiError] = useState(null);
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [editingProductIndex, setEditingProductIndex] = useState(null);
  const [productModalTab, setProductModalTab] = useState('main'); // 'main' or 'subpage'
  const [authStatus, setAuthStatus] = useState('checking'); // 'checking', 'authorized', 'forbidden'
  const [hasActivePlan, setHasActivePlan] = useState(
    data.planStatus === 'active' && Boolean(data.published) && (!data.planExpiryDate || new Date(data.planExpiryDate) > new Date())
  );
  const [viewportMode, setViewportMode] = useState('desktop'); // 'desktop' | 'mobile'

  // Publish Name & Subdomain configuration state
  const [showPublishNameModal, setShowPublishNameModal] = useState(false);
  const [publishSiteName, setPublishSiteName] = useState(
    data.business_name || data.pages?.[0]?.sections?.find(s => s.type === 'hero' || s.type === 'navbar')?.data?.business_name || 'My Jewelry Store'
  );
  const [publishSlug, setPublishSlug] = useState(data.slug || '');
  const [slugChecking, setSlugChecking] = useState(false);
  const [slugError, setSlugError] = useState('');
  const [publishedLiveUrl, setPublishedLiveUrl] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleSlugFormat = (val) => {
    const formatted = val
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-/, '');
    setPublishSlug(formatted);
    setSlugError('');
  };

  // Undo & Redo History State
  const [history, setHistory] = useState([JSON.parse(JSON.stringify(sanitizeSiteData(initialData)))]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const pushHistory = (newState) => {
    const clone = JSON.parse(JSON.stringify(newState));
    setHistory(prev => {
      const next = prev.slice(0, historyIndex + 1);
      next.push(clone);
      if (next.length > 30) next.shift();
      return next;
    });
    setHistoryIndex(prev => Math.min(prev + 1, 29));
  };

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const handleUndo = () => {
    if (historyIndex <= 0) return;
    const prevIndex = historyIndex - 1;
    const prevState = JSON.parse(JSON.stringify(history[prevIndex]));
    setHistoryIndex(prevIndex);
    setData(prevState);
  };

  const handleRedo = () => {
    if (historyIndex >= history.length - 1) return;
    const nextIndex = historyIndex + 1;
    const nextState = JSON.parse(JSON.stringify(history[nextIndex]));
    setHistoryIndex(nextIndex);
    setData(nextState);
  };

  // Keyboard shortcut listener (Ctrl+Z / Cmd+Z for Undo, Ctrl+Y / Cmd+Shift+Z for Redo)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [historyIndex, history]);

  // Check if user already owns an active subscription across any sites, on this specific site, or on user account
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push('/login');
        return;
      }

      // Security check: Only the owner of this website can edit it
      if (data.ownerId && currentUser.uid !== data.ownerId) {
        setAuthStatus('forbidden');
        return;
      }

      setAuthStatus('authorized');

      // If THIS specific site is already published with active, unexpired plan
      if (data.planStatus === 'active' && data.published) {
        if (!data.planExpiryDate || new Date(data.planExpiryDate) > new Date()) {
          setHasActivePlan(true);
          return;
        }
      }

      try {
        const ownerId = data.ownerId || currentUser.uid;
        
        // 1. Check user account subscription first
        let userPlan = null;
        try {
          const userDoc = await getDoc(doc(db, 'users', ownerId));
          if (userDoc.exists() && userDoc.data().subscription) {
            const sub = userDoc.data().subscription;
            if (sub.planStatus === 'active' && (!sub.planExpiryDate || new Date(sub.planExpiryDate) > new Date())) {
              userPlan = sub;
            }
          }
        } catch (e) {}

        // 2. Query all client sites owned by this user
        const q = query(collection(db, 'clients'), where('ownerId', '==', ownerId));
        const querySnapshot = await getDocs(q);
        
        const otherSites = [];
        let siteWithActivePlan = null;

        querySnapshot.forEach((docSnap) => {
          const s = docSnap.data();
          if (docSnap.id !== data.id) {
            otherSites.push({ id: docSnap.id, ...s });
          }
          if (s.planStatus === 'active' && (!s.planExpiryDate || new Date(s.planExpiryDate) > new Date())) {
            siteWithActivePlan = s;
          }
        });

        // If active plan found on a site but not on user account, sync it to user doc
        if (!userPlan && siteWithActivePlan) {
          userPlan = {
            planId: siteWithActivePlan.planId || 'monthly',
            planStatus: 'active',
            planStartDate: siteWithActivePlan.planStartDate || siteWithActivePlan.createdAt || new Date().toISOString(),
            planExpiryDate: siteWithActivePlan.planExpiryDate,
            durationDays: siteWithActivePlan.planId === '6month' ? 180 : 30
          };
          try {
            await setDoc(doc(db, 'users', ownerId), { subscription: userPlan }, { merge: true });
          } catch (e) {}
        }

        // Check if user has available plan quota
        if (userPlan && userPlan.planStatus === 'active') {
          const publishedOtherSites = otherSites.filter(s => s.published && s.planStatus === 'active');
          const maxAllowed = userPlan.planId === '6month' ? 3 : 1;
          
          // If this site is already active OR total other published sites is less than maxAllowed
          if (data.planStatus === 'active' || publishedOtherSites.length < maxAllowed) {
            setHasActivePlan(true);
            return;
          }
        }

        setHasActivePlan(false);
      } catch (e) {
        console.warn("Could not check user active plan:", e);
        setHasActivePlan(false);
      }
    });

    return () => unsubscribe();
  }, [data.id, data.ownerId, data.planStatus, data.published, data.planExpiryDate]);

  // Auto-launch guided tutorial for first-time visitors
  useEffect(() => {
    try {
      const tourCompleted = localStorage.getItem('sitezo_tour_completed');
      if (!tourCompleted) {
        const timer = setTimeout(() => {
          setShowTutorial(true);
        }, 800);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      console.warn("Could not check tour status from localStorage", e);
    }
  }, []);

  const completeTour = () => {
    try {
      localStorage.setItem('sitezo_tour_completed', 'true');
    } catch (e) {}
    setShowTutorial(false);
  };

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

  const handlePublishClick = () => {
    if (hasPlaceholders()) {
      setShowWarningModal(true);
      return;
    }
    setShowPublishNameModal(true);
  };

  const handlePublishConfirm = async () => {
    if (!publishSlug || publishSlug.trim().length < 3) {
      setSlugError('Please enter a website name/subdomain with at least 3 characters.');
      return;
    }

    setSlugChecking(true);
    setSlugError('');

    try {
      const cleanSlug = publishSlug.trim().toLowerCase();
      
      // Check if slug changed and if it is taken by another client
      if (cleanSlug !== data.slug) {
        const q = query(collection(db, 'clients'), where('slug', '==', cleanSlug));
        const snap = await getDocs(q);
        const existsOther = snap.docs.some(d => d.id !== data.id);
        if (existsOther) {
          setSlugError('This website name/subdomain is already taken. Please choose another.');
          setSlugChecking(false);
          return;
        }
      }

      // Update local state and Firestore
      const newBusinessName = publishSiteName.trim() || data.business_name || 'My Store';
      
      await updateDoc(doc(db, 'clients', data.id), {
        business_name: newBusinessName,
        slug: cleanSlug
      });

      setData(prev => ({
        ...prev,
        business_name: newBusinessName,
        slug: cleanSlug
      }));

      setShowPublishNameModal(false);
      setSlugChecking(false);

      // Now proceed to publish (if has active plan -> live; if not -> pricing modal)
      if (hasActivePlan) {
        setSaving(true);
        await updateDoc(doc(db, 'clients', data.id), { 
          published: true, 
          planStatus: 'active',
          business_name: newBusinessName,
          slug: cleanSlug
        });
        setData(prev => ({ ...prev, published: true, planStatus: 'active', slug: cleanSlug, business_name: newBusinessName }));
        setSaving(false);
        setPublishedLiveUrl(`${window.location.origin}/site/${cleanSlug}`);
      } else {
        setShowPlanModal(true);
      }
    } catch (err) {
      console.error(err);
      setSlugError(err.message || 'Failed to update website name');
      setSlugChecking(false);
    }
  };

  const handlePublish = async (selectedPlanId = null, skipCheck = false) => {
    if (!skipCheck && hasPlaceholders()) {
      setPendingPlanId(selectedPlanId);
      setShowWarningModal(true);
      return;
    }
    
    try {
      // If user already has an active plan quota or this site is already subscribed/published, publish directly
      if (hasActivePlan) {
        setSaving(true);
        await updateDoc(doc(db, 'clients', data.id), { 
          published: true, 
          planStatus: 'active' 
        });
        setData(prev => ({ ...prev, published: true, planStatus: 'active' }));
        setSaving(false);
        setPublishedLiveUrl(`${window.location.origin}/site/${data.slug || publishSlug}`);
        return;
      }

      // User does not have an active plan - show pricing modal if they haven't picked one yet
      if (!selectedPlanId) {
        setShowPlanModal(true);
        return;
      }

      setSaving(true);
      let planId = selectedPlanId || data.planId || 'monthly';
      if (planId === 'starter-monthly' || planId === 'basic') planId = 'monthly';
      
      // Handle Free 1-Day Trial (no payment gateway needed)
      if (planId === 'free-trial') {
        const trialRes = await fetch('/api/activate-trial', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            clientId: data.id,
            ownerId: currentUser?.uid
          })
        }).then(t => t.json());

        if (trialRes.success) {
          setData(prev => ({ 
            ...prev, 
            published: true, 
            planStatus: 'active', 
            planId: 'free-trial',
            planExpiryDate: trialRes.planExpiryDate
          }));
          setSaving(false);
          setPublishedLiveUrl(`${window.location.origin}/site/${data.slug || publishSlug}`);
          return;
        } else {
          alert(trialRes.error || 'Failed to activate free trial.');
          setSaving(false);
          return;
        }
      }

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
    } catch (err) {
      console.error(err);
      setSaving(false);
    }
  };

  const handleAiModify = async () => {
    if (!aiPrompt.trim() || isModifyingAi) return;
    setIsModifyingAi(true);
    setAiError(null);
    try {
      const res = await fetch('/api/ai-modify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentData: { pages: data.pages, theme_color: data.theme_color },
          prompt: aiPrompt,
          targetSection: aiTargetSection
        })
      });
      const result = await res.json();
      if (result.error) {
        setAiError(result.details || result.error);
      } else if (result.pages) {
        const nextState = {
          ...data,
          pages: result.pages,
          theme_color: result.theme_color || data.theme_color
        };
        pushHistory(nextState);
        setData(nextState);
        setAiPrompt("");
      }
    } catch (e) {
      console.error(e);
      setAiError('Could not reach AI service. Check your connection or the server logs.');
    } finally {
      setIsModifyingAi(false);
    }
  };


  const resolvedPageState = resolveSitePage(data.pages, currentPageId);
  const currentPageIndex = resolvedPageState.pageIndex;
  const currentPage = resolvedPageState.page;

  const ensureWritablePageIndex = (newPages) => {
    if (currentPageIndex !== -1) return currentPageIndex;
    if (!currentPage) return -1;
    const materializedPage = JSON.parse(JSON.stringify(currentPage));
    newPages.push(materializedPage);
    return newPages.length - 1;
  };

  const handlePreviewNavigate = (nextPageId) => {
    const resolved = resolveSitePage(data.pages, nextPageId);
    if (!resolved.page) return;
    setEditingSectionIndex(null);
    setAiTargetSection(null);
    setCurrentPageId(nextPageId);
  };

  const updateVariant = (pageIndex, sectionIndex, newVariant) => {
    const newPages = [...data.pages];
    const targetPageIndex = pageIndex !== -1 ? pageIndex : ensureWritablePageIndex(newPages);
    if (targetPageIndex === -1) return;
    newPages[targetPageIndex].sections[sectionIndex].variant = newVariant;
    const nextState = { ...data, pages: newPages };
    pushHistory(nextState);
    setData(nextState);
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
    const nextState = { ...data, pages: newPages };
    pushHistory(nextState);
    setData(nextState);
  };

  const updateSectionData = (field, value) => {
    if (editingSectionIndex === null) return;
    const newPages = [...data.pages];
    const targetPageIndex = ensureWritablePageIndex(newPages);
    if (targetPageIndex === -1) return;
    const sectionData = newPages[targetPageIndex].sections[editingSectionIndex].data;
    
    sectionData[field] = value;
    if (sectionData._isPlaceholder) delete sectionData._isPlaceholder; // Remove placeholder flag on edit

    const nextState = { ...data, pages: newPages };
    pushHistory(nextState);
    setData(nextState);
  };

  const defaultGalleryItems = [
    { url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80', caption: 'RINGS' },
    { url: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80', caption: 'NECKLACES' },
    { url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80', caption: 'EARRINGS' },
    { url: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80', caption: 'BRACELETS' },
    { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', caption: 'WATCHES' },
  ];

  const getInitialArray = (section, arrayField) => {
    const sd = section.data || {};
    if (sd[arrayField] && Array.isArray(sd[arrayField]) && sd[arrayField].length > 0) {
      return [...sd[arrayField]];
    }
    const type = (section.type || '').toLowerCase();
    if (type === 'products') {
      if (arrayField === 'products') return [...defaultJewelryProducts];
      if (arrayField === 'categories') return [...defaultJewelryCategories];
    }
    if (type === 'gallery' && (arrayField === 'images' || arrayField === 'items')) {
      return defaultGalleryItems.map(item => ({ ...item }));
    }
    if (type === 'services' && arrayField === 'services') {
      return [
        { name: 'Custom Design', description: 'Bespoke custom designs tailored to you', price: '₹5,000' },
        { name: 'Jewelry Polishing', description: 'Restore shine and pristine brilliance', price: '₹1,200' },
        { name: 'Ring Resizing', description: 'Precision sizing for comfort and perfect fit', price: '₹800' }
      ];
    }
    if (type === 'testimonials' && arrayField === 'testimonials') {
      return [
        { name: 'Priya Sharma', quote: 'Absolutely loved the finish and quality. The packaging was stunning!' },
        { name: 'Ananya Verma', quote: 'Ordered for my wedding and received endless compliments. Highly recommended.' }
      ];
    }
    if (type === 'cta') {
      if (arrayField === 'features') {
        return [
          { name: 'EASY RETURNS', description: '30-day hassle free returns' },
          { name: 'FREE SHIPPING', description: 'On orders over ₹1,999' },
          { name: 'SECURE PAYMENT', description: '100% secure & encrypted' },
          { name: 'LIFETIME WARRANTY', description: 'We stand behind our jewelry' },
        ];
      }
      if (arrayField === 'pressLogos' || arrayField === 'tags') {
        return [
          { name: 'VOGUE' },
          { name: 'ELLE' },
          { name: 'GRAZIA' },
          { name: 'BAZAAR' },
          { name: 'COSMOPOLITAN' },
          { name: 'FEMINA' },
        ];
      }
    }
    if (type === 'footer') {
      if (arrayField === 'col1_links' || arrayField === 'shop_links') {
        return ['All Jewelry', 'Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Watches', 'Gift Cards'];
      }
      if (arrayField === 'col2_links' || arrayField === 'collections_links') {
        return ['New Arrivals', 'Best Sellers', 'Diamond Collection', 'Gold Collection', 'Luxury Collection', 'Bridal Collection'];
      }
      if (arrayField === 'col3_links' || arrayField === 'customer_care_links') {
        return ['About Us', 'FAQs', 'Shipping & Delivery', 'Returns & Exchanges', 'Size Guide', 'Contact Us'];
      }
    }
    return [];
  };

  // ARRAY HELPERS
  const updateArrayData = (arrayField, index, objectField, value) => {
    if (editingSectionIndex === null) return;
    const newPages = [...data.pages];
    const targetPageIndex = ensureWritablePageIndex(newPages);
    if (targetPageIndex === -1) return;
    const section = newPages[targetPageIndex].sections[editingSectionIndex];
    if (!section.data) section.data = {};
    if (!section.data[arrayField] || !Array.isArray(section.data[arrayField]) || section.data[arrayField].length === 0) {
      section.data[arrayField] = getInitialArray(section, arrayField);
    }
    
    if (objectField === null) {
      section.data[arrayField][index] = value;
    } else {
      const curr = section.data[arrayField][index];
      const baseObj = (typeof curr === 'object' && curr !== null) ? { ...curr } : { url: curr || '' };
      section.data[arrayField][index] = {
        ...baseObj,
        [objectField]: value
      };
    }
    
    if (section.data._isPlaceholder) delete section.data._isPlaceholder;
    const nextState = { ...data, pages: newPages };
    pushHistory(nextState);
    setData(nextState);
  };

  const addArrayItem = (arrayField, emptyObject) => {
    if (editingSectionIndex === null) return;
    const newPages = [...data.pages];
    const targetPageIndex = ensureWritablePageIndex(newPages);
    if (targetPageIndex === -1) return;
    const section = newPages[targetPageIndex].sections[editingSectionIndex];
    if (!section.data) section.data = {};
    if (!section.data[arrayField] || !Array.isArray(section.data[arrayField]) || section.data[arrayField].length === 0) {
      section.data[arrayField] = getInitialArray(section, arrayField);
    }
    section.data[arrayField] = [...section.data[arrayField], emptyObject];
    if (section.data._isPlaceholder) delete section.data._isPlaceholder;
    const nextState = { ...data, pages: newPages };
    pushHistory(nextState);
    setData(nextState);
  };

  const removeArrayItem = (arrayField, index) => {
    if (editingSectionIndex === null) return;
    const newPages = [...data.pages];
    const targetPageIndex = ensureWritablePageIndex(newPages);
    if (targetPageIndex === -1) return;
    const section = newPages[targetPageIndex].sections[editingSectionIndex];
    if (!section.data) section.data = {};
    if (!section.data[arrayField] || !Array.isArray(section.data[arrayField]) || section.data[arrayField].length === 0) {
      section.data[arrayField] = getInitialArray(section, arrayField);
    }
    section.data[arrayField].splice(index, 1);
    if (section.data._isPlaceholder) delete section.data._isPlaceholder;
    const nextState = { ...data, pages: newPages };
    pushHistory(nextState);
    setData(nextState);
  };

  const deleteSection = (sectionIndex) => {
    if (!window.confirm("Are you sure you want to delete this section?")) return;
    const newPages = [...data.pages];
    const targetPageIndex = ensureWritablePageIndex(newPages);
    if (targetPageIndex === -1) return;
    newPages[targetPageIndex].sections.splice(sectionIndex, 1);
    const nextState = { ...data, pages: newPages };
    pushHistory(nextState);
    setData(nextState);
    if (editingSectionIndex === sectionIndex) {
      setEditingSectionIndex(null);
    } else if (editingSectionIndex > sectionIndex) {
      setEditingSectionIndex(editingSectionIndex - 1);
    }
  };

  // High-performance client-side image compression to prevent large base64 strings while preserving transparency
  const compressImageFile = (file, maxWidth = 1000, maxHeight = 1000, quality = 0.85) => {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new Error("No file selected"));

      // 1. Direct pass-through for SVGs
      if (file.type === 'image/svg+xml' || file.name?.toLowerCase().endsWith('.svg')) {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      // 2. Direct pass-through if file is already compact (under 350 KB)
      // Preserves 100% original quality, crisp alpha transparency, and avoids any canvas re-encoding bugs
      if (file.size <= 350 * 1024) {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      // 3. For larger files, scale down using canvas
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target.result;
        const img = new window.Image();

        img.onload = () => {
          let width = img.width || 1;
          let height = img.height || 1;

          if (width > maxWidth || height > maxHeight) {
            if (width > height) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            } else {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');

          const isPng = file.type === 'image/png' || file.name?.toLowerCase().endsWith('.png');
          const isWebp = file.type === 'image/webp' || file.name?.toLowerCase().endsWith('.webp');

          ctx.drawImage(img, 0, 0, width, height);

          // For PNGs with transparency: export as PNG so alpha is 100% preserved
          if (isPng) {
            try {
              const pngUrl = canvas.toDataURL('image/png');
              if (pngUrl && pngUrl.length > 50) {
                resolve(pngUrl);
                return;
              }
            } catch (err) {}
          }

          // Try WebP
          try {
            const webpUrl = canvas.toDataURL('image/webp', quality);
            if (webpUrl && webpUrl.startsWith('data:image/webp') && webpUrl.length > 100) {
              resolve(webpUrl);
              return;
            }
          } catch (err) {}

          // Fallback to PNG if it might have transparency, or JPEG
          if (isPng || isWebp) {
            try {
              const pngFallback = canvas.toDataURL('image/png');
              resolve(pngFallback);
              return;
            } catch (e) {}
          }

          const jpegUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(jpegUrl);
        };

        img.onerror = () => {
          resolve(dataUrl);
        };

        img.src = dataUrl;
      };

      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Reusable Image Upload & URL input component with direct file upload, instant compression and preview
  const ImageUploadField = ({ label, value, onChange, placeholder = "Upload image or paste link..." }) => {
    const [mode, setMode] = useState('upload'); // 'upload' or 'url'
    const [isProcessing, setIsProcessing] = useState(false);
    const [uploadError, setUploadError] = useState('');
    const fileInputRef = useRef(null);

    const processFile = async (file) => {
      if (!file) return;
      setIsProcessing(true);
      setUploadError('');
      try {
        const compressedDataUrl = await compressImageFile(file);
        onChange(compressedDataUrl);
      } catch (err) {
        console.error("Failed to process image upload", err);
        setUploadError(err.message || 'Failed to upload image. Please try another file.');
      } finally {
        setIsProcessing(false);
      }
    };

    return (
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700 uppercase block">{label}</label>
          <div className="flex items-center gap-1 text-[10px] font-bold">
            <button
              type="button"
              onClick={() => setMode('upload')}
              className={`px-2 py-0.5 rounded transition-all ${mode === 'upload' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Upload
            </button>
            <button
              type="button"
              onClick={() => setMode('url')}
              className={`px-2 py-0.5 rounded transition-all ${mode === 'url' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-slate-400 hover:text-slate-600'}`}
            >
              URL
            </button>
          </div>
        </div>

        {mode === 'upload' ? (
          <div className="space-y-1">
            <div className="flex gap-2 items-center">
              <input 
                type="file" 
                ref={fileInputRef}
                accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml,.png,.jpg,.jpeg,.webp,.svg"
                onChange={e => {
                  if (e.target.files?.[0]) processFile(e.target.files[0]);
                  e.target.value = '';
                }}
                className="hidden"
              />
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 p-2.5 bg-slate-50 hover:bg-blue-50/50 border border-dashed border-slate-300 hover:border-blue-400 rounded-xl text-xs font-bold text-slate-600 hover:text-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                    <span>Processing & Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 text-blue-600" />
                    <span>{value ? 'Replace Uploaded Image' : 'Choose File (SVG / PNG / JPG / WEBP)'}</span>
                  </>
                )}
              </button>
              {value && !isProcessing && (
                <div className="relative group shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden p-1 shadow-2xs">
                    <img 
                      src={value} 
                      alt="Logo preview" 
                      className="w-full h-full object-contain" 
                      onError={(e) => {
                        e.currentTarget.style.opacity = '0.3';
                      }}
                    />
                  </div>
                  <button 
                    type="button" 
                    onClick={() => onChange('')} 
                    className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-0.5 shadow hover:bg-red-600 transition-colors cursor-pointer"
                    title="Remove image"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
            {uploadError && (
              <p className="text-[11px] text-red-500 font-medium">{uploadError}</p>
            )}
          </div>
        ) : (
          <div className="flex gap-2 items-center">
            <input 
              type="url" 
              value={value || ''} 
              onChange={e => onChange(e.target.value)} 
              className="flex-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none font-mono"
              placeholder={placeholder}
            />
            {value && (
              <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden p-0.5 shrink-0">
                <img 
                  src={value} 
                  alt="" 
                  className="w-full h-full object-contain" 
                />
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // Form Renderer for active section
  const renderEditForm = () => {
    if (editingSectionIndex === null) return null;

    if (editingSectionIndex === 'footer') {
      const updateFooterField = (field, val) => {
        setData(prev => ({
          ...prev,
          [field]: val,
          footerData: { ...(prev.footerData || {}), [field]: val }
        }));
      };

      const footerData = data.footerData || data || {};
      const storeCats = getStoreCategories(data);
      const defaultCol1 = storeCats.length > 0 ? storeCats : ['All Products', 'New Arrivals', 'Best Sellers', 'Featured'];

      return (
        <div className="space-y-5">
          {/* Brand & Identity */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <span className="text-xs font-bold text-slate-800 uppercase block">Brand & Story</span>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">Brand / Business Name</label>
              <input 
                type="text" 
                placeholder="e.g. LUMINA STORE" 
                value={footerData.business_name || data.business_name || ''} 
                onChange={e => updateFooterField('business_name', e.target.value)} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none" 
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">Tagline</label>
              <input 
                type="text" 
                placeholder="e.g. FINE CRAFTSMANSHIP & PREMIUM QUALITY" 
                value={footerData.tagline || data.tagline || ''} 
                onChange={e => updateFooterField('tagline', e.target.value)} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none" 
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">Brand Description / About Paragraph</label>
              <textarea 
                placeholder="Quality crafted with passion and precision. Made to shine, made to last." 
                value={footerData.description || footerData.footer_description || ''} 
                onChange={e => updateFooterField('description', e.target.value)} 
                rows={3} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none" 
              />
            </div>
          </div>

          {/* Social Media Links with Delete Buttons */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <span className="text-xs font-bold text-blue-700 uppercase block">Social Media Links</span>
            <p className="text-[10px] text-slate-500">Add full profile URLs or delete any link you don't need</p>
            <SocialLinkField 
              label="Instagram URL" 
              placeholder="https://instagram.com/yourbrand" 
              value={footerData.instagram || ''} 
              onChange={val => updateFooterField('instagram', val)} 
            />
            <SocialLinkField 
              label="Facebook URL" 
              placeholder="https://facebook.com/yourbrand" 
              value={footerData.facebook || ''} 
              onChange={val => updateFooterField('facebook', val)} 
            />
            <SocialLinkField 
              label="Twitter / X URL" 
              placeholder="https://x.com/yourbrand" 
              value={footerData.twitter || ''} 
              onChange={val => updateFooterField('twitter', val)} 
            />
            <SocialLinkField 
              label="YouTube Channel URL" 
              placeholder="https://youtube.com/@yourbrand" 
              value={footerData.youtube || ''} 
              onChange={val => updateFooterField('youtube', val)} 
            />
          </div>

          {/* Navigation Columns with Interactive Tag Delete Buttons */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
            <span className="text-xs font-bold text-emerald-700 uppercase block">Footer Navigation Columns</span>
            <p className="text-[10px] text-slate-500">Manage links with delete buttons or sync with active store categories</p>
            
            {/* Column 1 */}
            <div className="space-y-2">
              <div>
                <label className="text-[10px] text-slate-600 font-bold block mb-1">Column 1 Title</label>
                <input 
                  type="text" 
                  placeholder="Shop" 
                  value={footerData.col1_title !== undefined ? footerData.col1_title : 'Shop'} 
                  onChange={e => updateFooterField('col1_title', e.target.value)} 
                  className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs font-bold" 
                />
              </div>
              <TagListManager
                label="Column 1 Links / Categories"
                links={footerData.col1_links !== undefined ? footerData.col1_links : defaultCol1}
                onUpdate={newLinks => updateFooterField('col1_links', newLinks)}
                placeholder="e.g. Action Figures, Plushies, Puzzles..."
                defaultSuggestions={storeCats}
              />
            </div>

            {/* Column 2 */}
            <div className="pt-3 border-t border-slate-200 space-y-2">
              <div>
                <label className="text-[10px] text-slate-600 font-bold block mb-1">Column 2 Title</label>
                <input 
                  type="text" 
                  placeholder="Collections" 
                  value={footerData.col2_title !== undefined ? footerData.col2_title : 'Collections'} 
                  onChange={e => updateFooterField('col2_title', e.target.value)} 
                  className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs font-bold" 
                />
              </div>
              <TagListManager
                label="Column 2 Links"
                links={footerData.col2_links !== undefined ? footerData.col2_links : ['New Arrivals', 'Best Sellers', 'Trending', 'Special Editions']}
                onUpdate={newLinks => updateFooterField('col2_links', newLinks)}
                placeholder="e.g. New Arrivals, Best Sellers..."
              />
            </div>

            {/* Column 3 */}
            <div className="pt-3 border-t border-slate-200 space-y-2">
              <div>
                <label className="text-[10px] text-slate-600 font-bold block mb-1">Column 3 Title</label>
                <input 
                  type="text" 
                  placeholder="Customer Care" 
                  value={footerData.col3_title !== undefined ? footerData.col3_title : 'Customer Care'} 
                  onChange={e => updateFooterField('col3_title', e.target.value)} 
                  className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs font-bold" 
                />
              </div>
              <TagListManager
                label="Column 3 Links"
                links={footerData.col3_links !== undefined ? footerData.col3_links : ['About Us', 'FAQs', 'Shipping & Delivery', 'Returns & Exchanges', 'Contact Us']}
                onUpdate={newLinks => updateFooterField('col3_links', newLinks)}
                placeholder="e.g. About Us, FAQs..."
              />
            </div>
          </div>

          {/* Newsletter Settings */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <span className="text-xs font-bold text-slate-800 uppercase block">Newsletter Section</span>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">Newsletter Title</label>
              <input 
                type="text" 
                placeholder="Newsletter / JOIN THE ROYAL CIRCLE" 
                value={footerData.newsletter_heading || ''} 
                onChange={e => updateFooterField('newsletter_heading', e.target.value)} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">Newsletter Description</label>
              <input 
                type="text" 
                placeholder="Join our newsletter for exclusive offers and updates." 
                value={footerData.newsletter_desc || ''} 
                onChange={e => updateFooterField('newsletter_desc', e.target.value)} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">Input Placeholder Text</label>
              <input 
                type="text" 
                placeholder="Enter your email" 
                value={footerData.newsletter_placeholder || ''} 
                onChange={e => updateFooterField('newsletter_placeholder', e.target.value)} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
              />
            </div>
          </div>

          {/* Contact Info */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <span className="text-xs font-bold text-slate-800 uppercase block">Contact Details</span>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">WhatsApp Concierge Number</label>
              <input 
                type="text" 
                placeholder="e.g. 919876543210" 
                value={data.whatsapp_number || data.whatsapp || ''} 
                onChange={e => {
                  setData(prev => ({ ...prev, whatsapp_number: e.target.value, whatsapp: e.target.value }));
                }} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">Contact Phone</label>
              <input 
                type="text" 
                placeholder="e.g. +91 98765 43210" 
                value={data.global_phone || ''} 
                onChange={e => setData(prev => ({ ...prev, global_phone: e.target.value }))} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">Contact Email</label>
              <input 
                type="email" 
                placeholder="e.g. contact@lumina.com" 
                value={data.global_email || ''} 
                onChange={e => setData(prev => ({ ...prev, global_email: e.target.value }))} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">Showroom / Store Address</label>
              <textarea 
                placeholder="123 Luxury Avenue, Design District" 
                value={data.global_address || ''} 
                onChange={e => setData(prev => ({ ...prev, global_address: e.target.value }))} 
                rows={2} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
              />
            </div>
          </div>

          {/* Legal & Copyright */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <span className="text-xs font-bold text-slate-800 uppercase block">Copyright & Legal Links</span>
            <div>
              <label className="text-[10px] text-slate-600 font-bold block mb-1">Copyright Line</label>
              <input 
                type="text" 
                placeholder="© 2026 LUMINA. All Rights Reserved." 
                value={footerData.copyright || ''} 
                onChange={e => updateFooterField('copyright', e.target.value)} 
                className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-slate-600 font-bold block mb-1">Privacy Policy URL</label>
                <input 
                  type="text" 
                  placeholder="# / ?pageId=privacy" 
                  value={footerData.privacy_url || ''} 
                  onChange={e => updateFooterField('privacy_url', e.target.value)} 
                  className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-600 font-bold block mb-1">Terms & Conditions URL</label>
                <input 
                  type="text" 
                  placeholder="# / ?pageId=terms" 
                  value={footerData.terms_url || ''} 
                  onChange={e => updateFooterField('terms_url', e.target.value)} 
                  className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    const section = currentPage.sections[editingSectionIndex];
    const sd = section.data || {};
    const type = (section.type || '').toLowerCase();

    return (
      <div className="space-y-6">
        {/* Global Section Effects */}
        <details className="group p-3 bg-slate-50 rounded-xl border border-slate-200 mb-4 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex justify-between items-center cursor-pointer list-none">
            <h4 className="text-xs font-bold text-blue-600 uppercase">✨ Effects & Animations</h4>
            <ChevronDown className="w-4 h-4 text-blue-600 transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <div className="space-y-3 mt-4 border-t border-slate-200 pt-3">
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500">Background Effect</label>
              <select value={sd.backgroundEffect || 'none'} onChange={e => updateSectionData('backgroundEffect', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-800 rounded-lg border border-slate-300 text-sm">
                <option value="none">None</option>
                <option value="particles">Particles</option>
                <option value="aurora">Soft Aurora</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500">Interactive Cursor/Hover</label>
              <select value={sd.cursorEffect || 'none'} onChange={e => updateSectionData('cursorEffect', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-800 rounded-lg border border-slate-300 text-sm">
                <option value="none">None</option>
                <option value="splash">Splash Cursor (Click & Drag)</option>
                <option value="glare">Glare Hover</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500">Text Animation</label>
              <select value={sd.textEffect || 'none'} onChange={e => updateSectionData('textEffect', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-800 rounded-lg border border-slate-300 text-sm">
                <option value="none">None</option>
                <option value="shiny">Shiny Text</option>
                <option value="split">Split Text</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-500">Button Style</label>
              <select value={sd.buttonEffect || 'none'} onChange={e => updateSectionData('buttonEffect', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-800 rounded-lg border border-slate-300 text-sm">
                <option value="none">Default</option>
                <option value="specular">Specular Glow Button</option>
              </select>
            </div>
            {(type === 'about' || type === 'gallery') && (
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500">Image Gallery Style</label>
                <select value={sd.imageEffect || 'none'} onChange={e => updateSectionData('imageEffect', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-800 rounded-lg border border-slate-300 text-sm">
                  <option value="none">Default Grid</option>
                  <option value="orbit">Orbiting Images</option>
                </select>
              </div>
            )}
            {(type === 'services' || type === 'products') && (
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500">List/Grid Style</label>
                <select value={sd.listEffect || 'none'} onChange={e => updateSectionData('listEffect', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-800 rounded-lg border border-slate-300 text-sm">
                  <option value="none">Default Grid</option>
                  <option value="bento">Magic Bento Boxes</option>
                </select>
              </div>
            )}
          </div>
        </details>

        {/* 1. NAVBAR */}
        {type === 'navbar' && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase">Business Name / Logo Text</label>
              <input 
                type="text" 
                placeholder="e.g. YOUR BUSINESS NAME" 
                value={sd.business_name || ''} 
                onChange={e => updateSectionData('business_name', e.target.value)} 
                className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" 
              />
            </div>

            {/* Logo Text Size Slider */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase">
                <span>Logo Text Size</span>
                <span className="text-blue-600 font-mono text-[11px] font-bold bg-white px-2 py-0.5 rounded border border-slate-200 shadow-2xs">
                  {sd.logo_text_size || 24}px
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-400 font-bold">14px</span>
                <input 
                  type="range" 
                  min="14" 
                  max="48" 
                  step="1"
                  value={sd.logo_text_size || 24} 
                  onChange={e => updateSectionData('logo_text_size', parseInt(e.target.value))} 
                  className="flex-1 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <span className="text-[10px] text-slate-400 font-bold">48px</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex gap-1">
                  {[18, 24, 30, 36].map(sz => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updateSectionData('logo_text_size', sz)}
                      className={`px-2 py-0.5 text-[10px] font-bold rounded border transition-colors cursor-pointer ${
                        (sd.logo_text_size || 24) === sz 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {sz === 18 ? 'Small' : sz === 24 ? 'Medium' : sz === 30 ? 'Large' : 'XL'}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => updateSectionData('logo_text_size', 24)}
                  className="text-[10px] text-slate-400 hover:text-slate-600 font-medium underline cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>

            <div>
              <ImageUploadField 
                label="Logo Image (SVG / PNG / JPG / WEBP)" 
                value={sd.logo_url || ''} 
                onChange={val => updateSectionData('logo_url', val)} 
                placeholder="https://.../logo.svg" 
              />
            </div>

            {/* Logo Image Size Slider (shown when logo_url is present) */}
            {sd.logo_url && (
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2 animate-in fade-in duration-200">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase">
                  <span>Logo Image Height / Scale</span>
                  <span className="text-blue-600 font-mono text-[11px] font-bold bg-white px-2 py-0.5 rounded border border-slate-200 shadow-2xs">
                    {sd.logo_height || 48}px
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400 font-bold">20px</span>
                  <input 
                    type="range" 
                    min="20" 
                    max="120" 
                    step="2"
                    value={sd.logo_height || 48} 
                    onChange={e => updateSectionData('logo_height', parseInt(e.target.value))} 
                    className="flex-1 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <span className="text-[10px] text-slate-400 font-bold">120px</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex gap-1">
                    {[32, 48, 64, 80].map(sz => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => updateSectionData('logo_height', sz)}
                        className={`px-2 py-0.5 text-[10px] font-bold rounded border transition-colors cursor-pointer ${
                          (sd.logo_height || 48) === sz 
                            ? 'bg-blue-600 text-white border-blue-600' 
                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {sz === 32 ? 'Small' : sz === 48 ? 'Medium' : sz === 64 ? 'Large' : 'XL'}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => updateSectionData('logo_height', 48)}
                    className="text-[10px] text-slate-400 hover:text-slate-600 font-medium underline cursor-pointer"
                  >
                    Reset
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-200/80">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={sd.show_logo_text_with_image === true} 
                      onChange={e => updateSectionData('show_logo_text_with_image', e.target.checked)} 
                      className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" 
                    />
                    <span className="text-xs font-semibold text-slate-700">Display Business Name text with Logo Image</span>
                  </label>
                </div>
              </div>
            )}
            
            <div className="border-t border-slate-200 pt-4 pb-4">
              <label className="text-xs font-bold text-slate-700 uppercase block mb-3">Top Announcement Banner</label>
              
              <label className="flex items-center gap-2 mb-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={sd.hide_announcement !== true}
                  onChange={e => updateSectionData('hide_announcement', !e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                />
                <span className="text-sm font-semibold text-slate-700">Show Top Banner</span>
              </label>

              {sd.hide_announcement !== true && (
                <input 
                  type="text" 
                  placeholder="e.g. FREE SHIPPING ON ALL ORDERS OVER $100" 
                  value={sd.announcement !== undefined ? sd.announcement : 'FREE SHIPPING ON ALL ORDERS OVER $100'} 
                  onChange={e => updateSectionData('announcement', e.target.value)} 
                  className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" 
                />
              )}
            </div>

            <div className="border-t border-slate-200 pt-4">
              <label className="text-xs font-bold text-slate-700 uppercase block mb-3">Side Navbar Links (Categories)</label>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2 max-h-48 overflow-y-auto">
                {(() => {
                  const availableCategories = data.pages[0]?.sections.find(s => s.type === 'Products' || s.type === 'products')?.data?.categories || defaultJewelryCategories;
                  const selectedCats = sd.nav_categories || ["Crystals & Rings", "Gemstone Trees", "Rings", "Necklaces", "Bracelets"]; // Defaults
                  
                  return availableCategories.filter(c => c.id !== 'all').map((cat, idx) => {
                    const isSelected = selectedCats.includes(cat.name);
                    return (
                      <label key={idx} className="flex items-center gap-3 p-2 bg-white rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
                        <input 
                          type="checkbox" 
                          checked={isSelected}
                          onChange={(e) => {
                            let newSelected = [...selectedCats];
                            if (e.target.checked) {
                              if (!newSelected.includes(cat.name)) newSelected.push(cat.name);
                            } else {
                              newSelected = newSelected.filter(n => n !== cat.name);
                            }
                            updateSectionData('nav_categories', newSelected);
                          }}
                          className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                        />
                        <span className="text-sm font-semibold text-slate-700">{cat.name}</span>
                      </label>
                    );
                  });
                })()}
              </div>
              <p className="text-[10px] text-slate-500 mt-2 leading-tight">Check the categories you want to appear in the Side Navbar. The links "ALL PRODUCTS", "OUR STORY", "CONTACT US", "MY WISHLIST", and "SHOPPING BAG" are automatically included and cannot be edited.</p>
            </div>
          </div>
        )}

        {/* 2. HERO */}
        {type === 'hero' && (
          <div className="space-y-4">
            <div><label className="text-xs font-bold text-slate-700 uppercase">Business Name</label><input type="text" value={sd.business_name || ''} onChange={e => updateSectionData('business_name', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
            <div><label className="text-xs font-bold text-slate-700 uppercase">Main Heading</label><input type="text" value={sd.heading || ''} onChange={e => updateSectionData('heading', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
            <div><label className="text-xs font-bold text-slate-700 uppercase">Tagline / Subheading</label><textarea value={sd.tagline || ''} onChange={e => updateSectionData('tagline', e.target.value)} rows={3} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
            <div><label className="text-xs font-bold text-slate-700 uppercase">Button Text</label><input type="text" value={sd.button_text || ''} onChange={e => updateSectionData('button_text', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
            <div>
              <ImageUploadField 
                label="Hero Background / Showcase Image" 
                value={sd.hero_image || ''} 
                onChange={val => updateSectionData('hero_image', val)} 
                placeholder="https://.../hero.jpg" 
              />
            </div>
          </div>
        )}
        
        {/* 3. ABOUT */}
        {type === 'about' && (
          <div className="space-y-4">
            <div><label className="text-xs font-bold text-slate-700 uppercase">Section Heading</label><input type="text" value={sd.heading || ''} onChange={e => updateSectionData('heading', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
            <div><label className="text-xs font-bold text-slate-700 uppercase">Tagline</label><input type="text" value={sd.tagline || ''} onChange={e => updateSectionData('tagline', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
            <div><label className="text-xs font-bold text-slate-700 uppercase">About Story / Text</label><textarea value={sd.about_text || sd.description || ''} onChange={e => updateSectionData('about_text', e.target.value)} rows={6} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
          </div>
        )}

        {/* 4. PRODUCTS */}
        {type === 'products' && (() => {
          const currentProducts = (sd.products && Array.isArray(sd.products) && sd.products.length > 0) ? sd.products : defaultJewelryProducts;
          const currentCategories = (sd.categories && Array.isArray(sd.categories) && sd.categories.length > 0) ? sd.categories : defaultJewelryCategories;

          return (
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase">Optional Section Heading</label>
                <input type="text" placeholder="e.g. Stories of Eternal Romance (Leave blank for direct catalog)" value={sd.heading || ''} onChange={e => updateSectionData('heading', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase">Optional Tagline</label>
                <input type="text" placeholder="e.g. HANDCRAFTED IN 92.5 STERLING SILVER" value={sd.tagline || ''} onChange={e => updateSectionData('tagline', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase flex items-center justify-between">
                  <span>WhatsApp Order Number</span>
                  <span className="text-emerald-600 text-[10px] lowercase">(receives instant orders)</span>
                </label>
                <input type="text" placeholder="e.g. 919876543210" value={sd.whatsapp_number || sd.whatsapp || ''} onChange={e => updateSectionData('whatsapp_number', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" />
              </div>

              {/* Category Stories Bar Editor */}
              <div className="border border-slate-200 rounded-xl p-3.5 bg-slate-50">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <label className="text-xs font-bold text-blue-700 uppercase block">Category Stories Bar ({ currentCategories.length })</label>
                    <span className="text-[10px] text-slate-500">Circular story filters shown on top of the catalog</span>
                  </div>
                  <button onClick={() => addArrayItem('categories', { id: 'new_cat', name: 'New Category', image: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&w=200&q=80' })} className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-1 rounded flex items-center gap-1 hover:bg-blue-200 transition-colors"><Plus className="w-3.5 h-3.5"/> Add</button>
                </div>
                <div className="space-y-2.5 max-h-[260px] overflow-y-auto custom-scrollbar pr-1">
                  {currentCategories.map((cat, i) => (
                    <div key={i} className="p-2.5 bg-white rounded-lg border border-slate-200 relative text-xs space-y-2 shadow-2xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">Category #{i + 1}: {cat.name}</span>
                        {cat.id !== 'all' && (
                          <button onClick={() => removeArrayItem('categories', i)} className="text-red-500 hover:text-red-700 p-1" title="Delete Category"><Trash2 className="w-3.5 h-3.5"/></button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[10px] text-slate-500 font-bold block">Name</span>
                          <input type="text" placeholder="Rings / Necklaces" value={cat.name || ''} onChange={e => updateArrayData('categories', i, 'name', e.target.value)} className="w-full p-1.5 bg-white text-slate-900 rounded border border-slate-300 text-xs" />
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-500 font-bold block">Slug / Key</span>
                          <input type="text" placeholder="rings" value={cat.id || ''} onChange={e => updateArrayData('categories', i, 'id', e.target.value)} className="w-full p-1.5 bg-white text-slate-900 rounded border border-slate-300 text-xs" />
                        </div>
                      </div>
                      <div>
                        <ImageUploadField 
                          label="Circle Thumbnail" 
                          value={cat.image || ''} 
                          onChange={val => updateArrayData('categories', i, 'image', val)} 
                          placeholder="Upload thumbnail or paste link..."
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Products List Editor */}
              <div className="border border-slate-200 rounded-xl p-3.5 bg-slate-50">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <label className="text-xs font-bold text-emerald-700 uppercase block">Products Catalog ({ currentProducts.length })</label>
                    <span className="text-[10px] text-slate-500">Click & edit prices, images, stock & PDP details</span>
                  </div>
                  <button onClick={() => addArrayItem('products', { name:'New Jewelry Piece', price:'Rs. 1,200.00', originalPrice:'Rs. 1,600.00', image:'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80', tag:'NEW', category:'necklaces', inStock: true, metal: '92.5 Sterling Silver', sizes: '16 inch, 18 inch', description: 'Handcrafted luxury jewelry piece.' })} className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded flex items-center gap-1 hover:bg-emerald-200 transition-colors"><Plus className="w-3.5 h-3.5"/> Add Product</button>
                </div>

                <div className="space-y-2 max-h-[440px] overflow-y-auto custom-scrollbar pr-1">
                  {currentProducts.map((prod, i) => (
                    <div 
                      key={i} 
                      onClick={() => setEditingProductIndex(i)}
                      className="group p-2.5 bg-white rounded-xl border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer text-xs flex items-center justify-between shadow-2xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 pr-2">
                        <img 
                          src={prod.image || 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=80&q=80'} 
                          alt="" 
                          className="w-9 h-9 rounded-lg object-cover border border-slate-200 shrink-0" 
                        />
                        <div className="min-w-0">
                          <span className="font-bold text-slate-900 block text-xs group-hover:text-blue-600 transition-colors truncate">{prod.name || 'Untitled Product'}</span>
                          <div className="flex items-center gap-1.5 text-[10px]">
                            <span className="text-emerald-700 font-bold">{prod.price || 'Rs. 0'}</span>
                            <span className="text-slate-300">•</span>
                            <span className="text-slate-500 capitalize truncate">{prod.category || 'all'}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded-lg border border-blue-200 group-hover:bg-blue-600 group-hover:text-white transition-all flex items-center gap-1">
                          <Edit3 className="w-3 h-3" /> Edit
                        </span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeArrayItem('products', i); }} 
                          className="text-slate-400 hover:text-red-600 p-1 rounded-lg hover:bg-red-50 transition-colors" 
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5"/>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          );
        })()}

        {/* 5. PRODUCT DETAIL (PDP) */}
        {type === 'productdetail' && (
          <div className="space-y-5">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase">Product Name</label>
              <input type="text" placeholder="e.g. Lumina Solitaire Gemstone Pendant" value={sd.product_name || sd.name || ''} onChange={e => updateSectionData('product_name', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase">Subtitle / Tagline</label>
              <input type="text" placeholder="e.g. HANDCRAFTED HERITAGE PIECE IN 92.5 STERLING SILVER" value={sd.subtitle || sd.tagline || ''} onChange={e => updateSectionData('subtitle', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase">Selling Price</label>
                <input type="text" placeholder="₹4,800" value={sd.price || ''} onChange={e => updateSectionData('price', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase">Original Price (Strike)</label>
                <input type="text" placeholder="₹6,200" value={sd.originalPrice || ''} onChange={e => updateSectionData('originalPrice', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase flex items-center justify-between">
                <span>WhatsApp Concierge Number</span>
                <span className="text-emerald-600 text-[10px] lowercase">(receives order click)</span>
              </label>
              <input type="text" placeholder="e.g. 919876543210" value={sd.whatsapp_number || ''} onChange={e => updateSectionData('whatsapp_number', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" />
            </div>

            {/* Metal / Finish Option Block */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={sd.show_metal_selector !== false} 
                  onChange={e => updateSectionData('show_metal_selector', e.target.checked)} 
                  className="w-4 h-4 rounded text-blue-600 border-slate-300 cursor-pointer" 
                />
                <span className="text-xs font-bold text-slate-800 uppercase">Enable Metal Finish Options</span>
              </label>
              {sd.show_metal_selector !== false && (
                <div>
                  <span className="text-[10px] text-slate-600 font-bold block mb-1">Metal Finish Options (Comma-separated)</span>
                  <input 
                    type="text" 
                    placeholder="22KT Gold Polish, 92.5 Sterling Silver, Rose Gold Finish" 
                    value={sd.metals_list !== undefined ? sd.metals_list : "22KT Gold Polish, 92.5 Sterling Silver, Rose Gold Finish"} 
                    onChange={e => updateSectionData('metals_list', e.target.value)} 
                    className="w-full p-2 bg-white text-slate-900 rounded border border-slate-300 text-xs" 
                  />
                  <span className="text-[10px] text-slate-500 mt-1 block">Leave empty or uncheck if this product does not have metal choices.</span>
                </div>
              )}
            </div>

            {/* Length / Size Option Block */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={sd.show_size_selector !== false} 
                  onChange={e => updateSectionData('show_size_selector', e.target.checked)} 
                  className="w-4 h-4 rounded text-blue-600 border-slate-300 cursor-pointer" 
                />
                <span className="text-xs font-bold text-slate-800 uppercase">Enable Length / Size Options</span>
              </label>
              {sd.show_size_selector !== false && (
                <div>
                  <span className="text-[10px] text-slate-600 font-bold block mb-1">Size / Lengths List (Comma-separated)</span>
                  <input 
                    type="text" 
                    placeholder="14 inch (Choker), 16 inch (Standard), 18 inch (Princess), 20 inch (Matinee)" 
                    value={sd.sizes_list !== undefined ? sd.sizes_list : "14 inch (Choker), 16 inch (Standard), 18 inch (Princess), 20 inch (Matinee)"} 
                    onChange={e => updateSectionData('sizes_list', e.target.value)} 
                    className="w-full p-2 bg-white text-slate-900 rounded border border-slate-300 text-xs" 
                  />
                  <span className="text-[10px] text-slate-500 mt-1 block">For rings: Size 6, Size 7, Size 8. For one-size items, uncheck above.</span>
                </div>
              )}
            </div>

            {/* Selectable Components Toggles */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2.5">
              <span className="text-xs font-bold text-slate-800 uppercase block mb-1">Selectable Modules & Features</span>
              
              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700 hover:text-slate-900">
                <input type="checkbox" checked={sd.show_ratings !== false} onChange={e => updateSectionData('show_ratings', e.target.checked)} className="w-4 h-4 rounded text-blue-600 border-slate-300 cursor-pointer" />
                <span>Show Star Ratings & Review Counts</span>
              </label>

              <div>
                <span className="text-[10px] text-slate-600 font-bold block mb-1">Optional Discount Tag (Leave blank to hide)</span>
                <input 
                  type="text" 
                  placeholder="e.g. Save 15% (Leave blank to hide)" 
                  value={sd.discount_tag || ''} 
                  onChange={e => updateSectionData('discount_tag', e.target.value)} 
                  className="w-full p-2 bg-white text-slate-900 rounded border border-slate-300 text-xs" 
                />
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700 hover:text-slate-900">
                <input type="checkbox" checked={sd.show_cart_button !== false} onChange={e => updateSectionData('show_cart_button', e.target.checked)} className="w-4 h-4 rounded text-blue-600 border-slate-300 cursor-pointer" />
                <span>Show "ADD TO SHOPPING BAG" Button</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700 hover:text-slate-900">
                <input type="checkbox" checked={sd.show_whatsapp_button !== false} onChange={e => updateSectionData('show_whatsapp_button', e.target.checked)} className="w-4 h-4 rounded text-blue-600 border-slate-300 cursor-pointer" />
                <span>Show "BUY VIA WHATSAPP CONCIERGE" Button</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700 hover:text-slate-900">
                <input type="checkbox" checked={sd.show_trust_badges !== false} onChange={e => updateSectionData('show_trust_badges', e.target.checked)} className="w-4 h-4 rounded text-blue-600 border-slate-300 cursor-pointer" />
                <span>Show Trust Pillars (BIS Hallmarking, Express Shipping, Warranty)</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700 hover:text-slate-900">
                <input type="checkbox" checked={sd.show_accordions !== false} onChange={e => updateSectionData('show_accordions', e.target.checked)} className="w-4 h-4 rounded text-blue-600 border-slate-300 cursor-pointer" />
                <span>Show Craftsmanship & Packaging Accordion Tabs</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700 hover:text-slate-900">
                <input type="checkbox" checked={sd.show_related_products !== false} onChange={e => updateSectionData('show_related_products', e.target.checked)} className="w-4 h-4 rounded text-blue-600 border-slate-300 cursor-pointer" />
                <span>Show "You May Also Adore" Related Items</span>
              </label>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase">Craftsmanship Description</label>
              <textarea placeholder="Write full specifications and craftsmanship details..." value={sd.description || ''} onChange={e => updateSectionData('description', e.target.value)} rows={4} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none" />
            </div>
          </div>
        )}

        {/* 6. SERVICES */}
        {type === 'services' && (
          <div>
            <div className="mb-4">
              <label className="text-xs font-bold text-slate-700 uppercase">Heading</label>
              <input type="text" value={sd.heading || ''} onChange={e => updateSectionData('heading', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" />
            </div>
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Services List</label>
            {(sd.services || []).map((srv, i) => (
              <div key={i} className="mb-4 p-3 bg-slate-50 rounded-xl border border-slate-200 relative">
                <button onClick={() => removeArrayItem('services', i)} className="absolute top-2 right-2 text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4"/></button>
                <input type="text" placeholder="Name" value={srv.name || ''} onChange={e => updateArrayData('services', i, 'name', e.target.value)} className="w-full mb-2 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm" />
                <input type="text" placeholder="Description" value={srv.description || ''} onChange={e => updateArrayData('services', i, 'description', e.target.value)} className="w-full mb-2 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm" />
                <input type="text" placeholder="Price" value={srv.price || ''} onChange={e => updateArrayData('services', i, 'price', e.target.value)} className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm" />
              </div>
            ))}
            <button onClick={() => addArrayItem('services', {name:'', description:'', price:''})} className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-2 rounded-lg border border-blue-200 flex items-center gap-1 hover:bg-blue-100 transition-colors"><Plus className="w-4 h-4"/> Add Service</button>
          </div>
        )}

        {/* 7. GALLERY */}
        {type === 'gallery' && (() => {
          const currentImages = (sd.images && Array.isArray(sd.images) && sd.images.length > 0)
            ? sd.images
            : defaultGalleryItems;

          return (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase">Section Heading</label>
                <input 
                  type="text" 
                  placeholder="e.g. SHOP BY CATEGORY / Visual Portfolio" 
                  value={sd.heading || ''} 
                  onChange={e => updateSectionData('heading', e.target.value)} 
                  className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" 
                />
              </div>

              <div className="border border-slate-200 rounded-xl p-3.5 bg-slate-50">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <label className="text-xs font-bold text-blue-700 uppercase block">Category & Gallery Cards ({currentImages.length})</label>
                    <span className="text-[10px] text-slate-500">Upload photos, set category titles & manage items</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => addArrayItem('images', { 
                      caption: 'NEW CATEGORY', 
                      url: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&w=600&q=80' 
                    })} 
                    className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1.5 rounded-lg flex items-center gap-1 hover:bg-blue-200 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5"/> Add Card
                  </button>
                </div>

                <div className="space-y-3 max-h-[460px] overflow-y-auto custom-scrollbar pr-1">
                  {currentImages.map((img, i) => {
                    const itemUrl = typeof img === 'string' ? img : (img?.url || img?.image || '');
                    const itemCaption = typeof img === 'string' ? '' : (img?.caption || img?.title || img?.name || '');

                    return (
                      <div key={i} className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2.5 relative group">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800">Card #{i + 1}: {itemCaption || 'Category Item'}</span>
                          <button 
                            type="button" 
                            onClick={() => removeArrayItem('images', i)} 
                            className="text-slate-400 hover:text-red-600 p-1 rounded hover:bg-red-50 transition-colors" 
                            title="Delete Item"
                          >
                            <Trash2 className="w-3.5 h-3.5"/>
                          </button>
                        </div>

                        <div>
                          <label className="text-[10px] text-slate-600 font-bold block mb-1">Category Title / Caption</label>
                          <input 
                            type="text" 
                            placeholder="e.g. RINGS, NECKLACES, WATCHES" 
                            value={itemCaption} 
                            onChange={e => {
                              if (typeof img === 'string') {
                                updateArrayData('images', i, null, { url: img, caption: e.target.value });
                              } else {
                                updateArrayData('images', i, 'caption', e.target.value);
                              }
                            }} 
                            className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none" 
                          />
                        </div>

                        <div>
                          <ImageUploadField 
                            label="Photo / Thumbnail" 
                            value={itemUrl} 
                            onChange={val => {
                              if (typeof img === 'string') {
                                updateArrayData('images', i, null, { url: val, caption: itemCaption });
                              } else {
                                updateArrayData('images', i, 'url', val);
                              }
                            }} 
                            placeholder="Upload photo or paste link..." 
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

        {/* 8. TESTIMONIALS */}
        {type === 'testimonials' && (
          <div>
            <div className="mb-4">
              <label className="text-xs font-bold text-slate-700 uppercase">Heading</label>
              <input type="text" value={sd.heading || ''} onChange={e => updateSectionData('heading', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" />
            </div>
            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Testimonials</label>
            {(sd.testimonials || []).map((t, i) => (
              <div key={i} className="mb-4 p-3 bg-slate-50 rounded-xl border border-slate-200 relative">
                <button onClick={() => removeArrayItem('testimonials', i)} className="absolute top-2 right-2 text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4"/></button>
                <input type="text" placeholder="Client Name" value={t.name || ''} onChange={e => updateArrayData('testimonials', i, 'name', e.target.value)} className="w-full mb-2 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm" />
                <textarea placeholder="Quote" value={t.quote || ''} onChange={e => updateArrayData('testimonials', i, 'quote', e.target.value)} rows={3} className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm" />
              </div>
            ))}
            <button onClick={() => addArrayItem('testimonials', {name:'', quote:''})} className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-2 rounded-lg border border-blue-200 flex items-center gap-1 hover:bg-blue-100 transition-colors"><Plus className="w-4 h-4"/> Add Testimonial</button>
          </div>
        )}

        {/* 9. CONTACT */}
        {type === 'contact' && (
          <div className="space-y-4">
            <div><label className="text-xs font-bold text-slate-700 uppercase">Business Name</label><input type="text" value={sd.business_name || ''} onChange={e => updateSectionData('business_name', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
            <div><label className="text-xs font-bold text-slate-700 uppercase">Phone & WhatsApp</label><input type="tel" value={sd.phone || sd.contact_phone || ''} onChange={e => updateSectionData('phone', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
            <div><label className="text-xs font-bold text-slate-700 uppercase">Email</label><input type="email" value={sd.email || sd.contact_email || ''} onChange={e => updateSectionData('email', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
            <div><label className="text-xs font-bold text-slate-700 uppercase">Address / Showroom</label><textarea value={sd.address || sd.contact_address || ''} onChange={e => updateSectionData('address', e.target.value)} rows={3} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
          </div>
        )}

        {/* 10. CTA (Trust Badges Only) */}
        {type === 'cta' && (() => {
          const currentFeatures = (sd.features && Array.isArray(sd.features) && sd.features.length > 0)
            ? sd.features
            : [
                { name: 'EASY RETURNS', description: '30-day hassle free returns' },
                { name: 'FREE SHIPPING', description: 'On orders over ₹1,999' },
                { name: 'SECURE PAYMENT', description: '100% secure & encrypted' },
                { name: 'LIFETIME WARRANTY', description: 'We stand behind our jewelry' },
              ];

          return (
            <div className="space-y-4">
              {/* Features & Trust Badges Editor Only */}
              <div className="border border-slate-200 rounded-xl p-3.5 bg-slate-50">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <label className="text-xs font-bold text-slate-800 uppercase block">Trust Badges ({currentFeatures.length})</label>
                    <span className="text-[10px] text-slate-500">Edit titles, descriptions, or delete badges</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => addArrayItem('features', { name: 'NEW GUARANTEE', description: 'Certified authenticity & quality' })} 
                    className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-lg flex items-center gap-1 hover:bg-blue-200 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5"/> Add Badge
                  </button>
                </div>

                <div className="space-y-2.5 max-h-[400px] overflow-y-auto custom-scrollbar pr-1">
                  {currentFeatures.map((feat, i) => (
                    <div key={i} className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2 relative">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800">Badge #{i + 1}: {feat.name || 'Feature'}</span>
                        <button 
                          type="button" 
                          onClick={() => removeArrayItem('features', i)} 
                          className="text-slate-400 hover:text-red-600 p-1 rounded hover:bg-red-50 transition-colors" 
                          title="Delete Badge"
                        >
                          <Trash2 className="w-3.5 h-3.5"/>
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Badge Title</label>
                          <input 
                            type="text" 
                            placeholder="e.g. EASY RETURNS" 
                            value={feat.name || ''} 
                            onChange={e => updateArrayData('features', i, 'name', e.target.value)} 
                            className="w-full p-1.5 bg-white text-slate-900 rounded border border-slate-300 text-xs font-bold" 
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-500 font-bold block mb-0.5">Description</label>
                          <input 
                            type="text" 
                            placeholder="e.g. 30-day hassle free returns" 
                            value={feat.description || ''} 
                            onChange={e => updateArrayData('features', i, 'description', e.target.value)} 
                            className="w-full p-1.5 bg-white text-slate-900 rounded border border-slate-300 text-xs" 
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {/* 11. FOOTER (When present in page sections) */}
        {type === 'footer' && (() => {
          const updateFooterField = (field, val) => updateSectionData(field, val);

          return (
            <div className="space-y-5">
              {/* Brand & Identity */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-slate-800 uppercase block">Brand & Story</span>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">Brand / Business Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. LUMINA STORE" 
                    value={sd.business_name || data.business_name || ''} 
                    onChange={e => updateFooterField('business_name', e.target.value)} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none" 
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">Tagline</label>
                  <input 
                    type="text" 
                    placeholder="e.g. FINE CRAFTSMANSHIP & PREMIUM QUALITY" 
                    value={sd.tagline || data.tagline || ''} 
                    onChange={e => updateFooterField('tagline', e.target.value)} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none" 
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">Brand Description / About Paragraph</label>
                  <textarea 
                    placeholder="Quality crafted with passion and precision. Made to shine, made to last." 
                    value={sd.description || sd.footer_description || ''} 
                    onChange={e => updateFooterField('description', e.target.value)} 
                    rows={3} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none" 
                  />
                </div>
              </div>

              {/* Social Media Links with Delete Buttons */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-blue-700 uppercase block">Social Media Links</span>
                <p className="text-[10px] text-slate-500">Add full profile URLs or delete any link you don't need</p>
                <SocialLinkField 
                  label="Instagram URL" 
                  placeholder="https://instagram.com/yourbrand" 
                  value={sd.instagram || ''} 
                  onChange={val => updateFooterField('instagram', val)} 
                />
                <SocialLinkField 
                  label="Facebook URL" 
                  placeholder="https://facebook.com/yourbrand" 
                  value={sd.facebook || ''} 
                  onChange={val => updateFooterField('facebook', val)} 
                />
                <SocialLinkField 
                  label="Twitter / X URL" 
                  placeholder="https://x.com/yourbrand" 
                  value={sd.twitter || ''} 
                  onChange={val => updateFooterField('twitter', val)} 
                />
                <SocialLinkField 
                  label="YouTube Channel URL" 
                  placeholder="https://youtube.com/@yourbrand" 
                  value={sd.youtube || ''} 
                  onChange={val => updateFooterField('youtube', val)} 
                />
              </div>

              {/* Navigation Columns with Interactive Tag Delete Buttons */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
                <span className="text-xs font-bold text-emerald-700 uppercase block">Footer Navigation Columns</span>
                <p className="text-[10px] text-slate-500">Manage links with delete buttons or sync with active store categories</p>
                
                {/* Column 1 */}
                <div className="space-y-2">
                  <div>
                    <label className="text-[10px] text-slate-600 font-bold block mb-1">Column 1 Title</label>
                    <input 
                      type="text" 
                      placeholder="Shop" 
                      value={sd.col1_title !== undefined ? sd.col1_title : 'Shop'} 
                      onChange={e => updateFooterField('col1_title', e.target.value)} 
                      className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs font-bold" 
                    />
                  </div>
                  <TagListManager
                    label="Column 1 Links / Categories"
                    links={sd.col1_links !== undefined ? sd.col1_links : (getStoreCategories(data).length > 0 ? getStoreCategories(data) : ['All Products', 'New Arrivals', 'Best Sellers', 'Featured'])}
                    onUpdate={newLinks => updateFooterField('col1_links', newLinks)}
                    placeholder="e.g. Action Figures, Plushies, Puzzles..."
                    defaultSuggestions={getStoreCategories(data)}
                  />
                </div>

                {/* Column 2 */}
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <div>
                    <label className="text-[10px] text-slate-600 font-bold block mb-1">Column 2 Title</label>
                    <input 
                      type="text" 
                      placeholder="Collections" 
                      value={sd.col2_title !== undefined ? sd.col2_title : 'Collections'} 
                      onChange={e => updateFooterField('col2_title', e.target.value)} 
                      className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs font-bold" 
                    />
                  </div>
                  <TagListManager
                    label="Column 2 Links"
                    links={sd.col2_links !== undefined ? sd.col2_links : ['New Arrivals', 'Best Sellers', 'Trending', 'Special Editions']}
                    onUpdate={newLinks => updateFooterField('col2_links', newLinks)}
                    placeholder="e.g. New Arrivals, Best Sellers..."
                  />
                </div>

                {/* Column 3 */}
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <div>
                    <label className="text-[10px] text-slate-600 font-bold block mb-1">Column 3 Title</label>
                    <input 
                      type="text" 
                      placeholder="Customer Care" 
                      value={sd.col3_title !== undefined ? sd.col3_title : 'Customer Care'} 
                      onChange={e => updateFooterField('col3_title', e.target.value)} 
                      className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs font-bold" 
                    />
                  </div>
                  <TagListManager
                    label="Column 3 Links"
                    links={sd.col3_links !== undefined ? sd.col3_links : ['About Us', 'FAQs', 'Shipping & Delivery', 'Returns & Exchanges', 'Contact Us']}
                    onUpdate={newLinks => updateFooterField('col3_links', newLinks)}
                    placeholder="e.g. About Us, FAQs..."
                  />
                </div>
              </div>

              {/* Newsletter Settings */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-slate-800 uppercase block">Newsletter Section</span>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">Newsletter Title</label>
                  <input 
                    type="text" 
                    placeholder="Newsletter / JOIN THE ROYAL CIRCLE" 
                    value={sd.newsletter_heading || ''} 
                    onChange={e => updateFooterField('newsletter_heading', e.target.value)} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">Newsletter Description</label>
                  <input 
                    type="text" 
                    placeholder="Join our newsletter for exclusive offers and updates." 
                    value={sd.newsletter_desc || ''} 
                    onChange={e => updateFooterField('newsletter_desc', e.target.value)} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">Input Placeholder Text</label>
                  <input 
                    type="text" 
                    placeholder="Enter your email" 
                    value={sd.newsletter_placeholder || ''} 
                    onChange={e => updateFooterField('newsletter_placeholder', e.target.value)} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                  />
                </div>
              </div>

              {/* Contact Info */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-slate-800 uppercase block">Contact Details</span>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">WhatsApp Concierge Number</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 919876543210" 
                    value={sd.whatsapp_number || sd.whatsapp || data.whatsapp_number || ''} 
                    onChange={e => {
                      updateFooterField('whatsapp_number', e.target.value);
                      updateFooterField('whatsapp', e.target.value);
                    }} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">Contact Phone</label>
                  <input 
                    type="text" 
                    placeholder="e.g. +91 98765 43210" 
                    value={sd.phone || data.global_phone || ''} 
                    onChange={e => updateFooterField('phone', e.target.value)} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">Contact Email</label>
                  <input 
                    type="email" 
                    placeholder="e.g. contact@lumina.com" 
                    value={sd.email || data.global_email || ''} 
                    onChange={e => updateFooterField('email', e.target.value)} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">Showroom / Store Address</label>
                  <textarea 
                    placeholder="123 Luxury Avenue, Design District" 
                    value={sd.address || data.global_address || ''} 
                    onChange={e => updateFooterField('address', e.target.value)} 
                    rows={2} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                  />
                </div>
              </div>

              {/* Legal & Copyright */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-slate-800 uppercase block">Copyright & Legal Links</span>
                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">Copyright Line</label>
                  <input 
                    type="text" 
                    placeholder="© 2026 LUMINA. All Rights Reserved." 
                    value={sd.copyright || ''} 
                    onChange={e => updateFooterField('copyright', e.target.value)} 
                    className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-600 font-bold block mb-1">Privacy Policy URL</label>
                    <input 
                      type="text" 
                      placeholder="# / ?pageId=privacy" 
                      value={sd.privacy_url || ''} 
                      onChange={e => updateFooterField('privacy_url', e.target.value)} 
                      className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-600 font-bold block mb-1">Terms & Conditions URL</label>
                    <input 
                      type="text" 
                      placeholder="# / ?pageId=terms" 
                      value={sd.terms_url || ''} 
                      onChange={e => updateFooterField('terms_url', e.target.value)} 
                      className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs" 
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* 12. CART / WISHLIST */}
        {(type === 'cart' || type === 'wishlist') && (
          <div className="space-y-4">
            <div><label className="text-xs font-bold text-slate-700 uppercase">WhatsApp Checkout Number</label><input type="text" placeholder="e.g. 919876543210" value={sd.whatsapp_number || ''} onChange={e => updateSectionData('whatsapp_number', e.target.value)} className="w-full mt-1 p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-sm focus:border-blue-600 outline-none" /></div>
          </div>
        )}
      </div>
    );
  };

  if (authStatus === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  if (authStatus === 'forbidden') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-lg">
          <div className="w-14 h-14 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Access Denied</h2>
          <p className="text-sm text-slate-600 mb-6">
            You do not have permission to edit this website. Only the verified owner can access this visual builder.
          </p>
          <a 
            href="/dashboard" 
            className="inline-block w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-colors"
          >
            Return to My Dashboard
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      
      {/* SIDEBAR / TOOLBAR (White / Light Theme) */}
      <div className="w-72 flex-shrink-0 bg-white text-slate-800 flex flex-col border-r border-slate-200 overflow-y-auto">
        <div className="p-4 border-b border-slate-200 sticky top-0 bg-white z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <a href="/" title="Back to Home" className="block hover:opacity-80 transition-opacity cursor-pointer">
                <img 
                  src="/logo-transparent.png" 
                  alt="Sitezo" 
                  className="h-6 w-auto object-contain"
                  onError={(e) => { 
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/logo.png";
                  }}
                />
              </a>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => { setTutorialStep(0); setShowTutorial(true); }}
                className="px-2 py-1 text-[11px] font-bold bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-lg flex items-center gap-1 transition-all"
                title="View interactive guide"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Guide</span>
              </button>
              {editingSectionIndex !== null && (
                <button onClick={() => setEditingSectionIndex(null)} className="p-1 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded transition-colors"><X className="w-5 h-5"/></button>
              )}
            </div>
          </div>
          
          <div className="mt-2.5 flex items-center justify-between">
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              {saving ? <><Loader2 className="w-3 h-3 animate-spin text-blue-600" /> Saving...</> : <><CheckCircle className="w-3 h-3 text-emerald-600" /> Saved</>}
            </div>

            {/* Undo & Redo History Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={handleUndo}
                disabled={!canUndo}
                className="px-2 py-1 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1 transition-all shadow-2xs"
                title="Undo previous action (Ctrl+Z)"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="text-[11px]">Undo</span>
              </button>
              <button
                onClick={handleRedo}
                disabled={!canRedo}
                className="px-2 py-1 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1 transition-all shadow-2xs"
                title="Redo action (Ctrl+Y / Ctrl+Shift+Z)"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span className="text-[11px]">Redo</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 p-4">
          {editingSectionIndex !== null ? (
            // CONTENT EDITOR MODE
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-6 flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-blue-600"/> Edit {editingSectionIndex === 'footer' ? 'Footer' : currentPage?.sections?.[editingSectionIndex]?.type || 'Section'}
              </h3>
              {renderEditForm()}
            </div>
          ) : (
            // GLOBAL CONTROLS MODE
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* 3 Days Plan Ending Notification */}
              {(() => {
                if (!data.planExpiryDate) return null;
                const exp = new Date(data.planExpiryDate);
                const now = new Date();
                const diffMs = exp.getTime() - now.getTime();
                const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
                if (diffMs > 0 && diffDays <= 3) {
                  const formatted = exp.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
                  return (
                    <div className="p-3.5 bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/15 border-2 border-amber-400 rounded-2xl space-y-2 shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-amber-950 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" /> Plan Ending Soon!
                        </span>
                        <span className="text-[10px] font-black text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300 uppercase">
                          {diffDays === 1 ? '1d left' : `${diffDays}d left`}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-700 leading-tight">
                        Your plan ends on <strong>{formatted}</strong>. Upgrade or renew to keep your site online without interruption.
                      </p>
                      <button
                        onClick={() => setShowPlanModal(true)}
                        className="w-full py-2 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-1"
                      >
                        <span>Renew / Upgrade Plan</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                }
                return null;
              })()}

              {/* Pages Nav */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2"><LayoutTemplate className="w-4 h-4 text-slate-500"/> Navigate Pages</h3>
                <div className="space-y-1">
                  {data.pages.map(page => (
                    <button 
                      key={page.id} 
                      onClick={() => setCurrentPageId(page.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${currentPageId === page.id ? 'bg-blue-600 text-white font-bold shadow-xs' : 'text-slate-700 hover:bg-slate-100'}`}
                    >
                      {page.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Global Template */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2"><LayoutTemplate className="w-4 h-4 text-slate-500"/> Global Template</h3>
                <div className="flex flex-col gap-2">
                  {[
                    { id: 'A', name: 'Modern Minimal' },
                    { id: 'B', name: 'Bold & Vibrant' },
                    { id: 'C', name: 'Classic Elegance' }
                  ].map(template => (
                    <button
                      key={template.id}
                      onClick={() => setGlobalVariant(template.id)}
                      className="w-full py-2.5 rounded-xl font-bold text-sm transition-colors bg-slate-50 text-slate-800 hover:bg-slate-100 border border-slate-200 text-left px-3.5 flex justify-between items-center"
                    >
                      <span>{template.name}</span>
                      <span className="text-[10px] text-slate-600 font-medium bg-white border border-slate-200 px-2 py-0.5 rounded-md shadow-2xs">Apply</span>
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-slate-500 mt-2 leading-tight">Selecting a template will instantly update the design of every section across your entire website.</p>
              </div>

              {/* Website Name & Custom Domain Subdomain */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-blue-600" /> Website Name & URL
                  </span>
                  <button
                    onClick={() => setShowPublishNameModal(true)}
                    className="text-[10px] font-bold text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200"
                  >
                    Edit
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {data.business_name || publishSiteName}
                  </div>
                  <div className="text-[11px] font-mono text-blue-600 truncate flex items-center gap-1 bg-white p-1.5 rounded-lg border border-slate-200">
                    <Link2 className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{data.slug || publishSlug}.sitezo.com</span>
                  </div>
                </div>
              </div>

              {/* Theme Color */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2"><Palette className="w-4 h-4 text-slate-500"/> Global Theme</h3>
                <input 
                  type="color" 
                  value={data.theme_color || '#3b82f6'}
                  onChange={e => {
                    const next = { ...data, theme_color: e.target.value };
                    pushHistory(next);
                    setData(next);
                  }}
                  className="w-full h-10 p-0 rounded-xl cursor-pointer border border-slate-200"
                />
                <div className="text-center text-xs font-mono mt-1 text-slate-500 uppercase">{data.theme_color || '#3b82f6'}</div>
              </div>

              {/* Custom Requirements */}
              {data.customRequirements && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2"><Edit3 className="w-4 h-4 text-slate-500"/> Custom Requests</h3>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-700 italic">
                    "{data.customRequirements}"
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 leading-tight">These requests are saved to your profile for future custom development.</p>
                </div>
              )}
              
              {hasPlaceholders() && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-800">Your site contains dummy content. Hover over sections and click 'Edit Content' to add your real details.</p>
                </div>
              )}

            </div>
          )}
        </div>


      </div>

      {/* LIVE PREVIEW CANVAS */}
      <div className="flex-1 overflow-y-auto bg-slate-100/70 relative flex flex-col">
        {/* Viewport Mode Switcher Header */}
        <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-6 py-2.5 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setViewportMode('desktop')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewportMode === 'desktop'
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-black/5'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Switch to Desktop View (Full Width)"
            >
              <Monitor className="w-4 h-4 text-blue-600" />
              <span>Desktop View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('mobile')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewportMode === 'mobile'
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-black/5'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="Switch to Mobile View (Realistic Phone Frame)"
            >
              <Smartphone className="w-4 h-4 text-purple-600" />
              <span>Mobile View</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-[11px] font-medium text-slate-500 hidden sm:flex items-center gap-2 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>{viewportMode === 'mobile' ? 'Mobile Viewport (390px Realistic Preview)' : 'Desktop Viewport (Full Width Preview)'}</span>
            </div>
            <button 
              onClick={() => window.open(`/site/${data.slug || publishSlug}`, '_blank')}
              className="bg-slate-100 border border-slate-300 hover:bg-slate-200 text-slate-700 font-bold py-1.5 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 text-xs"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Preview
            </button>
            <button 
              onClick={handlePublishClick}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1.5 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 text-xs shadow-sm"
            >
              <Rocket className="w-3.5 h-3.5" /> Publish Site
            </button>
          </div>
        </div>

        {/* Viewport Canvas Wrapper */}
        <div className={`flex-1 transition-all duration-300 flex justify-center ${
          viewportMode === 'mobile'
            ? 'mt-4 mb-2 overflow-hidden items-start'
            : 'w-full'
        }`}>
          <div 
            className={`font-sans bg-white transition-all relative ${
              viewportMode === 'mobile'
                ? 'w-[390px] h-[844px] rounded-[45px] border-[14px] border-slate-900 shadow-[0_25px_70px_rgba(0,0,0,0.35)] overflow-hidden ring-1 ring-slate-900/20 flex flex-col shrink-0'
                : 'w-full min-h-full flex flex-col'
            }`} 
            style={{ 
              '--theme-color': data.theme_color || '#3b82f6',
              ...(viewportMode === 'mobile' ? {
                 transform: 'scale(min(1, calc((100vh - 120px) / 844)))',
                 transformOrigin: 'top center'
              } : {})
            }}
          >
            
            {/* Mobile Status / Notch Bar */}
            {viewportMode === 'mobile' && (
              <div className="bg-slate-950 text-white h-7 px-6 flex items-center justify-between text-[11px] font-semibold select-none border-b border-white/5 shrink-0 z-50">
                <span>9:41</span>
                <div className="w-20 h-4 bg-slate-900 rounded-full flex items-center justify-center gap-1.5 border border-white/10">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
                  <div className="w-2 h-2 rounded-full bg-blue-500/50"></div>
                </div>
                <div className="flex items-center gap-1 text-[10px]">
                  <span>5G</span>
                  <div className="w-4 h-2 rounded-xs border border-white/80 p-0.5 flex items-center"><div className="w-full h-full bg-white rounded-2xs"></div></div>
                </div>
              </div>
            )}
          
          {/* Inner Content Block */}
          {(() => {
            const previewContent = (
              <>
                {/* Mock Navbar inside preview */}
                {(!currentPage?.sections?.some(s => s.type === 'Navbar')) && data.pages.length > 1 && (
                  <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
                    <div className="max-w-7xl mx-auto px-4">
                      <div className="flex justify-between items-center h-16">
                        <div className="font-extrabold text-xl tracking-tight" style={{ color: data.theme_color }}>
                          {data.logo_url ? (
                            <img src={data.logo_url} alt="Logo" className="h-8 object-contain" />
                          ) : (
                            data.pages[0].sections.find(s=>s.type==='hero')?.data?.business_name || 'My Business'
                          )}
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
                      <div className={`absolute z-[9999] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity flex gap-2 ${
                        (section.type || '').toLowerCase() === 'navbar'
                          ? '-bottom-3 right-4 flex-row items-center'
                          : 'top-4 right-4 flex-col items-end'
                      }`}>
                        
                        {/* Edit Content Button */}
                        <button 
                          onClick={(e) => { e.stopPropagation(); setEditingSectionIndex(sectionIndex); }}
                          className={`bg-blue-600 text-white rounded-lg shadow-xl font-bold hover:bg-blue-700 flex items-center gap-1.5 ${
                            (section.type || '').toLowerCase() === 'navbar' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
                          }`}
                        >
                          <Edit3 className={(section.type || '').toLowerCase() === 'navbar' ? 'w-3.5 h-3.5' : 'w-4 h-4'} /> Edit Content
                        </button>
                        
                        {/* Delete Section Button */}
                        <button 
                          onClick={(e) => { e.stopPropagation(); deleteSection(sectionIndex); }}
                          className={`bg-red-500/90 text-white rounded-lg shadow-xl font-bold hover:bg-red-600 flex items-center gap-1.5 backdrop-blur-md ${
                            (section.type || '').toLowerCase() === 'navbar' ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm'
                          }`}
                        >
                          <Trash2 className={(section.type || '').toLowerCase() === 'navbar' ? 'w-3.5 h-3.5' : 'w-4 h-4'} /> Delete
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
                    <div className="absolute top-4 right-4 z-[9999] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity flex flex-col gap-2 items-end">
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
              </>
            );

            return (
              <IframePreview
                themeColor={data.theme_color || '#3b82f6'}
                className="w-full flex-1 bg-white relative z-10 block"
                onNavigate={handlePreviewNavigate}
                pageKey={currentPageId}
              >
                {previewContent}
              </IframePreview>
            );
          })()}
          </div>
        </div>

        {/* Floating Iterative AI Edit (White Theme) */}
        <div className={`fixed z-[100] animate-in slide-in-from-bottom-8 duration-500 ${
          viewportMode === 'mobile'
            ? 'bottom-6 right-6 lg:right-12 w-[320px] xl:w-[380px]'
            : 'bottom-6 left-[calc(50%+144px)] -translate-x-1/2 w-full max-w-2xl px-4'
        }`}>
          <div className="bg-white/95 backdrop-blur-xl border border-slate-200 shadow-[0_20px_60px_rgba(0,0,0,0.25)] rounded-2xl p-2 flex flex-col">
            
            <div className="w-full px-3 pt-2 pb-1.5 flex items-center justify-between">
              {aiTargetSection ? (
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Targeting:</span>
                  <div className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider">
                    {aiTargetSection}
                    <button onClick={() => setAiTargetSection(null)} className="hover:text-blue-900 transition-colors ml-1 p-0.5"><X className="w-3 h-3" /></button>
                  </div>
                </div>
              ) : <div />}

              {canUndo && (
                <button 
                  type="button"
                  onClick={handleUndo}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-colors border border-slate-200 shadow-2xs"
                  title="Undo previous change (Ctrl+Z)"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                  <span>Undo</span>
                </button>
              )}
            </div>

            <div className="w-full relative flex items-center">
              <Wand2 className="w-5 h-5 text-blue-600 absolute left-4 pointer-events-none" />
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
                className="w-full bg-transparent border-0 focus:ring-0 outline-none pl-12 pr-16 py-3.5 text-slate-900 placeholder:text-slate-400 text-base"
              />
              <button 
                onClick={handleAiModify}
                disabled={isModifyingAi || !aiPrompt.trim()}
                className="absolute right-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl p-2.5 transition-colors flex items-center justify-center shadow-md"
              >
                {isModifyingAi ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
              </button>
            </div>
            {isModifyingAi && (
              <div className="w-full text-center pb-2 pt-1 border-t border-slate-100">
                <span className="text-xs font-semibold text-blue-600 animate-pulse flex items-center justify-center gap-2">
                  <Loader2 className="w-3 h-3 animate-spin" /> AI is magically updating your site...
                </span>
              </div>
            )}
            {!isModifyingAi && aiError && (
              <div className="w-full px-4 pb-2 pt-1 border-t border-red-100 bg-red-50/50 rounded-b-xl">
                <span className="text-xs font-semibold text-red-600 flex items-center gap-2">
                  <X className="w-3 h-3 flex-shrink-0" /> {aiError}
                  <button onClick={() => setAiError(null)} className="ml-auto text-slate-400 hover:text-slate-700 transition-colors"><X className="w-3 h-3" /></button>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Plan Selection Modal */}
      {showPlanModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[200] flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl w-full max-w-5xl p-6 md:p-10 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowPlanModal(false)} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 bg-slate-100 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Activate Your Site</h2>
              <p className="text-slate-500 mt-3 text-lg">Choose a plan to publish your website and make it live.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map(plan => (
                <div key={plan.id} className={`border-2 rounded-3xl p-6 sm:p-7 relative transition-all flex flex-col justify-between ${plan.highlight ? 'border-indigo-600 bg-indigo-50/30 shadow-md' : 'border-slate-200 hover:border-slate-300'}`}>
                  {plan.badge && (
                    <span className={`absolute -top-3.5 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-sm ${plan.id === 'free-trial' ? 'bg-emerald-600' : 'bg-indigo-600'}`}>
                      {plan.badge}
                    </span>
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black text-slate-900">₹{plan.price}</span>
                      <span className="text-slate-500 font-medium">{plan.period}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 mt-2 mb-6 min-h-[36px]">{plan.desc}</p>
                    
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.id === 'free-trial' ? 'text-emerald-500' : 'text-indigo-600'}`} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setShowPlanModal(false);
                      handlePublish(plan.id, true);
                    }}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all shadow-sm ${
                      plan.id === 'free-trial'
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-600/20'
                        : plan.highlight 
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/20' 
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {plan.price === 0 ? 'Start 1-Day Free Trial' : `Publish & Pay ₹${plan.price}`}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Warning Modal */}
      {showWarningModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[200] flex items-center justify-center p-4 font-sans">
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

      {/* Interactive Onboarding Tutorial Modal (Light/White Theme) */}
      {showTutorial && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 font-sans animate-in fade-in duration-300">
          <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl w-full max-w-xl shadow-[0_25px_70px_rgba(0,0,0,0.25)] relative overflow-hidden flex flex-col">
            
            {/* Top Glowing Header Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500" />

            {/* Header Content */}
            <div className="p-6 pb-4 flex items-center justify-between border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
                  Step {tutorialStep + 1} of 5
                </span>
                <span className="text-xs text-slate-500 font-semibold">Quick Builder Guide</span>
              </div>
              <button 
                onClick={completeTour}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                title="Close tutorial"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step Content */}
            <div className="p-6 sm:p-8 space-y-4">
              
              {/* Step 0: Welcome */}
              {tutorialStep === 0 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      Welcome to Sitezo Visual Editor!
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      You can customize every part of your store using two super-fast methods:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-4 bg-blue-50/70 rounded-2xl border border-blue-200/80 space-y-1.5">
                      <div className="flex items-center gap-2 text-blue-700 font-bold text-xs uppercase">
                        <Edit3 className="w-4 h-4" /> 1. Edit Content Button
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        Point & click on any section to customize products, prices, images, sizes, and colors directly.
                      </p>
                    </div>

                    <div className="p-4 bg-purple-50/70 rounded-2xl border border-purple-200/80 space-y-1.5">
                      <div className="flex items-center gap-2 text-purple-700 font-bold text-xs uppercase">
                        <Wand2 className="w-4 h-4" /> 2. AI Magic Assistant
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        Type in plain English (e.g. <i>"change colors to Emerald"</i> or <i>"add a neck size column"</i>) to modify anything instantly.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Method 1 - Edit Content Button */}
              {tutorialStep === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                    <Edit3 className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                      Method 1: Click "Edit Content" on Any Section
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      Hover your mouse over any section in the live preview to reveal the action buttons.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                    <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <MousePointerClick className="w-4 h-4 text-blue-600" />
                        <span>Hover over Hero, Products, Navbar, etc.</span>
                      </div>
                      <span className="bg-blue-600 text-white text-[11px] font-bold px-3 py-1 rounded-lg flex items-center gap-1.5 shadow-sm">
                        <Edit3 className="w-3.5 h-3.5" /> Edit Content
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 space-y-1.5 pl-1 leading-relaxed">
                      <p>✨ <b>Products & Categories:</b> Add/remove products, edit selling prices, or change category story icons.</p>
                      <p>✨ <b>Product Details:</b> Toggle or remove metal finish selectors, chain sizes, star ratings, and trust badges.</p>
                      <p>✨ <b>Branding:</b> Update your store logo, phone number, and top announcement banner.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Method 2 - AI Magic Assistant */}
              {tutorialStep === 2 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600">
                    <Wand2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                      Method 2: Edit with Natural Language AI
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      Use the floating prompt bar at the bottom of your screen to tell AI what to do.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                    <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-center gap-2.5 shadow-inner">
                      <Wand2 className="w-4 h-4 text-purple-400 shrink-0" />
                      <span className="text-xs font-mono text-purple-200 truncate">
                        "add a neck size column below the price"
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 space-y-1.5 pl-1 leading-relaxed">
                      <p>🎯 <b>Pinpoint Targeting:</b> Click on any section in the preview to target it before sending your prompt.</p>
                      <p>🎨 <b>Design Changes:</b> Say <i>"change theme color to Royal Emerald"</i> or <i>"make product cards rounded with a shadow"</i>.</p>
                      <p>⚡ <b>Ultra Fast:</b> AI processes and updates the live preview in 1-2 seconds.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Multi-Page Catalog */}
              {tutorialStep === 3 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <LayoutTemplate className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                      Multi-Page Store Navigation
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      Your website includes ready-to-use e-commerce subpages.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-800">
                      <span className="font-bold text-slate-900 block mb-0.5">🏠 Home</span>
                      <span className="text-slate-500 text-[11px]">Main storefront & highlights</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-800">
                      <span className="font-bold text-slate-900 block mb-0.5">🛍️ Shop / Catalog</span>
                      <span className="text-slate-500 text-[11px]">Categorized jewelry feed</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-800">
                      <span className="font-bold text-slate-900 block mb-0.5">💎 Product Detail</span>
                      <span className="text-slate-500 text-[11px]">PDP with sizes & WhatsApp CTA</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-800">
                      <span className="font-bold text-slate-900 block mb-0.5">🛒 Cart & Wishlist</span>
                      <span className="text-slate-500 text-[11px]">Direct checkout bag</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Click <b>'Navigate Pages'</b> in the left sidebar to edit any subpage.
                  </p>
                </div>
              )}

              {/* Step 4: Ready to Go Live */}
              {tutorialStep === 4 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      You're All Set to Build!
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      All your edits save automatically as you design.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs text-slate-700 leading-relaxed">
                    <p>🚀 When you are happy with your designs, click <b>'Publish Site'</b> at the bottom left to go live.</p>
                    <p>💡 You can reopen this guide anytime by clicking the <b>'Guide'</b> button in the top left sidebar.</p>
                  </div>
                </div>
              )}

            </div>

            {/* Navigation Footer */}
            <div className="p-6 pt-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/80">
              
              {/* Step Dots */}
              <div className="flex items-center gap-1.5">
                {[0, 1, 2, 3, 4].map(idx => (
                  <button
                    key={idx}
                    onClick={() => setTutorialStep(idx)}
                    className={`h-2 rounded-full transition-all ${tutorialStep === idx ? 'w-6 bg-blue-600' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
                    title={`Go to step ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {tutorialStep > 0 && (
                  <button
                    onClick={() => setTutorialStep(tutorialStep - 1)}
                    className="px-3.5 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-200/70 transition-colors flex items-center gap-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                )}

                {tutorialStep < 4 ? (
                  <button
                    onClick={() => setTutorialStep(tutorialStep + 1)}
                    className="px-5 py-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition-all flex items-center gap-1.5 active:scale-95"
                  >
                    Next <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={completeTour}
                    className="px-6 py-2.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md transition-all flex items-center gap-1.5 active:scale-95"
                  >
                    Start Creating <Sparkles className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

            </div>

          </div>
        </div>
      )}
      {/* Interactive Product Edit Modal Popup with Dual Live Previews */}
      {editingProductIndex !== null && editingSectionIndex !== null && (() => {
        const section = currentPage.sections[editingSectionIndex];
        const sd = section?.data || {};
        const currentProducts = (sd.products && Array.isArray(sd.products) && sd.products.length > 0) ? sd.products : defaultJewelryProducts;
        const prod = currentProducts[editingProductIndex] || currentProducts[0];
        if (!prod) return null;

        return (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[110] flex items-center justify-center p-3 sm:p-6 font-sans animate-in fade-in duration-200">
            <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl w-full max-w-5xl max-h-[92vh] shadow-[0_25px_80px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
              
              {/* Modal Top Header */}
              <div className="p-4 sm:p-5 px-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
                <div className="flex items-center gap-3 min-w-0 pr-4">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
                    <Edit3 className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight truncate">
                        {prod.name || 'Untitled Product'}
                      </h2>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-md shrink-0">
                        {prod.category || 'Jewelry'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 hidden sm:block">Edit details and review real-time preview for storefront & product subpage</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button 
                    onClick={() => setEditingProductIndex(null)}
                    className="px-4 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-sm transition-all flex items-center gap-1.5 active:scale-95"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Done
                  </button>
                  <button 
                    onClick={() => setEditingProductIndex(null)}
                    className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 rounded-xl transition-colors"
                    title="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body - 2 Columns (Form on Left, Live Previews on Right) */}
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
                
                {/* Left Column: Form Fields (7 cols) */}
                <div className="lg:col-span-7 p-5 sm:p-6 overflow-y-auto space-y-4 border-b lg:border-b-0 lg:border-r border-slate-200 custom-scrollbar max-h-[50vh] lg:max-h-[calc(92vh-85px)]">
                  
                  <div>
                    <label className="text-xs font-bold text-slate-700 uppercase block mb-1">Product Title</label>
                    <input 
                      type="text" 
                      value={prod.name || ''} 
                      onChange={e => updateArrayData('products', editingProductIndex, 'name', e.target.value)} 
                      className="w-full p-2.5 bg-white text-slate-900 rounded-xl border border-slate-300 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none font-semibold shadow-2xs"
                      placeholder="e.g. Amethyst Silver Wire Chain"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase block mb-1">Selling Price</label>
                      <input 
                        type="text" 
                        value={prod.price || ''} 
                        onChange={e => updateArrayData('products', editingProductIndex, 'price', e.target.value)} 
                        className="w-full p-2.5 bg-white text-slate-900 rounded-xl border border-slate-300 text-sm focus:border-blue-600 outline-none font-bold text-emerald-700 shadow-2xs"
                        placeholder="Rs. 1,450.00"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase block mb-1">MRP / Strike Price</label>
                      <input 
                        type="text" 
                        value={prod.originalPrice || ''} 
                        onChange={e => updateArrayData('products', editingProductIndex, 'originalPrice', e.target.value)} 
                        className="w-full p-2.5 bg-white text-slate-900 rounded-xl border border-slate-300 text-sm focus:border-blue-600 outline-none text-slate-500 shadow-2xs"
                        placeholder="Rs. 1,950.00"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase block mb-1">Category Filter</label>
                      <input 
                        type="text" 
                        value={prod.category || ''} 
                        onChange={e => updateArrayData('products', editingProductIndex, 'category', e.target.value)} 
                        className="w-full p-2.5 bg-white text-slate-900 rounded-xl border border-slate-300 text-sm focus:border-blue-600 outline-none shadow-2xs"
                        placeholder="necklaces / rings / bracelets"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase block mb-1">Badge Tag</label>
                      <input 
                        type="text" 
                        value={prod.tag || ''} 
                        onChange={e => updateArrayData('products', editingProductIndex, 'tag', e.target.value)} 
                        className="w-full p-2.5 bg-white text-slate-900 rounded-xl border border-slate-300 text-sm focus:border-blue-600 outline-none shadow-2xs"
                        placeholder="BESTSELLER / NEW / SALE"
                      />
                    </div>
                  </div>

                  <div>
                    <ImageUploadField 
                      label="Product Image (SVG / PNG / JPG)" 
                      value={prod.image || ''} 
                      onChange={val => updateArrayData('products', editingProductIndex, 'image', val)} 
                      placeholder="Upload file or paste image URL..."
                    />
                  </div>

                  {/* Subpage Specifications Box */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 shadow-2xs">
                    <div className="flex items-center gap-1.5 text-blue-700 font-extrabold text-xs uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" /> Product Subpage (PDP) Details
                    </div>
                    
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase block mb-1">Metal / Finish Options (Comma-separated)</label>
                      <input 
                        type="text" 
                        value={prod.metal || ''} 
                        onChange={e => updateArrayData('products', editingProductIndex, 'metal', e.target.value)} 
                        className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none"
                        placeholder="e.g. 92.5 Sterling Silver, 22KT Gold Polish, Rose Gold"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase block mb-1">Available Sizes / Lengths (Comma-separated)</label>
                      <input 
                        type="text" 
                        value={prod.sizes || ''} 
                        onChange={e => updateArrayData('products', editingProductIndex, 'sizes', e.target.value)} 
                        className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none"
                        placeholder="e.g. 14 inch (Choker), 16 inch (Standard), 18 inch (Princess)"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 uppercase block mb-1">Artisan Craftsmanship & Story Description</label>
                      <textarea 
                        value={prod.description || ''} 
                        onChange={e => updateArrayData('products', editingProductIndex, 'description', e.target.value)} 
                        rows={3}
                        className="w-full p-2 bg-white text-slate-900 rounded-lg border border-slate-300 text-xs focus:border-blue-600 outline-none"
                        placeholder="Write gemstone origins, purity specifications, weight, and artisan crafting details..."
                      />
                    </div>
                  </div>

                </div>

                {/* Right Column: Dual Real-Time Previews (5 cols) */}
                <div className="lg:col-span-5 bg-slate-50/80 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto max-h-[50vh] lg:max-h-[calc(92vh-85px)] custom-scrollbar">
                  
                  <div>
                    {/* View Switcher Tabs */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">Live Preview Mode</span>
                      <div className="flex items-center bg-slate-200/80 p-1 rounded-xl gap-1">
                        <button
                          onClick={() => setProductModalTab('main')}
                          className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${productModalTab === 'main' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                        >
                          Main Page Card
                        </button>
                        <button
                          onClick={() => setProductModalTab('subpage')}
                          className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${productModalTab === 'subpage' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                        >
                          Subpage Detail
                        </button>
                      </div>
                    </div>

                    {/* Preview 1: Main Page Storefront Card */}
                    {productModalTab === 'main' && (
                      <div className="max-w-[270px] mx-auto bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="relative aspect-square bg-slate-100 overflow-hidden">
                          <img 
                            src={prod.image || 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80'} 
                            alt={prod.name} 
                            className="w-full h-full object-cover" 
                          />
                          {prod.tag && (
                            <span className="absolute top-2.5 left-2.5 bg-blue-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shadow-sm">
                              {prod.tag}
                            </span>
                          )}
                          <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-slate-400 shadow-xs">
                            <Heart className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        <div className="p-3.5 space-y-2">
                          <h3 className="font-bold text-xs text-slate-900 line-clamp-1">{prod.name || 'Untitled Piece'}</h3>
                          <div className="flex items-baseline gap-2">
                            <span className="font-extrabold text-sm text-slate-900">{prod.price || 'Rs. 0'}</span>
                            {prod.originalPrice && (
                              <span className="text-[11px] text-slate-400 line-through">{prod.originalPrice}</span>
                            )}
                          </div>
                          <div className="w-full py-2 bg-slate-900 text-white rounded-xl text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm">
                            <MessageCircle className="w-3 h-3 text-emerald-400" /> WhatsApp Order
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Preview 2: Subpage (PDP) Detail */}
                    {productModalTab === 'subpage' && (
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-4 space-y-3 animate-in fade-in zoom-in-95 duration-200 text-xs">
                        <div className="flex gap-3">
                          <img 
                            src={prod.image || 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=300&q=80'} 
                            alt="" 
                            className="w-20 h-24 rounded-xl object-cover border border-slate-200 shrink-0 shadow-2xs" 
                          />
                          <div className="space-y-1 min-w-0">
                            <span className="text-[9px] text-blue-600 uppercase font-black tracking-widest block">FINE JEWELRY</span>
                            <h3 className="font-extrabold text-xs text-slate-900 leading-tight line-clamp-2">{prod.name || 'Untitled Piece'}</h3>
                            <div className="flex items-center gap-1 text-amber-500 text-[10px] font-bold">
                              <span>★★★★★</span>
                              <span className="text-slate-500 font-medium">(4.9 • 128)</span>
                            </div>
                            <div className="flex items-baseline gap-1.5 pt-0.5">
                              <span className="text-sm font-black text-slate-900">{prod.price || 'Rs. 0'}</span>
                              {prod.originalPrice && <span className="text-[10px] text-slate-400 line-through">{prod.originalPrice}</span>}
                            </div>
                          </div>
                        </div>

                        {/* Metal Options Preview */}
                        {prod.metal && (
                          <div className="space-y-1 border-t border-slate-100 pt-2">
                            <span className="text-[10px] font-bold text-slate-500 uppercase block">Metal Finish Options</span>
                            <div className="flex flex-wrap gap-1">
                              {prod.metal.split(',').map((m, idx) => (
                                <span key={idx} className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${idx === 0 ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 text-slate-700 bg-slate-50'}`}>
                                  {m.trim()}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Sizes Preview */}
                        {prod.sizes && (
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-slate-500 uppercase block">Available Sizes</span>
                            <div className="flex flex-wrap gap-1">
                              {prod.sizes.split(',').map((s, idx) => (
                                <span key={idx} className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${idx === 0 ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-700 bg-slate-50'}`}>
                                  {s.trim()}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="space-y-1 pt-1">
                          <div className="w-full py-2 bg-slate-900 text-white font-bold rounded-xl flex items-center justify-center gap-1 text-[11px]">
                            <ShoppingBag className="w-3 h-3" /> Add to Shopping Bag
                          </div>
                          <div className="w-full py-2 bg-emerald-600 text-white font-bold rounded-xl flex items-center justify-center gap-1 text-[11px] shadow-xs">
                            <MessageCircle className="w-3 h-3" /> Buy via WhatsApp Concierge
                          </div>
                        </div>

                        {/* Craftsmanship snippet */}
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-[10px] text-slate-600 leading-relaxed">
                          <span className="font-bold text-slate-800 block mb-0.5">Artisan Craftsmanship:</span>
                          <span className="line-clamp-2">{prod.description || 'Handcrafted luxury piece made with genuine gemstones.'}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 text-center">
                    <span className="text-[11px] text-slate-400 font-medium">✨ Edits sync automatically to your website</span>
                  </div>

                </div>

              </div>

            </div>
          </div>
        );
      })()}
      {/* Website Publish Name & Custom Subdomain Configuration Modal */}
      {showPublishNameModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[120] flex items-center justify-center p-4 font-sans animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => { setShowPublishNameModal(false); setSlugError(''); }}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
                <Rocket className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tight">Publish Your Website</h2>
                <p className="text-xs text-slate-500 mt-0.5">Customize your brand name and official website link</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Business Name Field */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                  Website / Store Name
                </label>
                <input 
                  type="text" 
                  value={publishSiteName} 
                  onChange={e => setPublishSiteName(e.target.value)} 
                  placeholder="e.g. Aura Jewels & Fine Gemstones"
                  className="w-full p-3 bg-white text-slate-900 rounded-xl border border-slate-300 text-sm font-semibold focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none shadow-2xs"
                />
              </div>

              {/* Subdomain Slug Field */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700 uppercase block">
                    Custom Subdomain / Web Link
                  </label>
                  <span className="text-[10px] text-slate-400 font-medium">Auto-formatted URL</span>
                </div>

                <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50 focus-within:border-blue-600 focus-within:bg-white overflow-hidden shadow-2xs">
                  <span className="pl-3 pr-1 text-xs text-slate-400 font-mono select-none">https://</span>
                  <input 
                    type="text" 
                    value={publishSlug} 
                    onChange={e => handleSlugFormat(e.target.value)} 
                    placeholder="mybrand"
                    className="flex-1 py-3 px-1 bg-transparent text-slate-900 text-sm font-mono font-bold outline-none"
                  />
                  <span className="pr-3 pl-1 text-xs text-blue-600 font-mono font-semibold select-none">.sitezo.com</span>
                </div>

                {/* Live Preview Pill */}
                <div className="mt-2 flex items-center gap-1.5 p-2 bg-blue-50/70 border border-blue-100 rounded-lg text-[11px] text-blue-800">
                  <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span className="text-slate-500">Live URL:</span>
                  <span className="font-mono font-bold truncate">https://{publishSlug || 'your-brand'}.sitezo.com</span>
                </div>
              </div>

              {slugError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-600 font-medium animate-in fade-in">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{slugError}</span>
                </div>
              )}

              <div className="pt-2 flex gap-3">
                <button
                  onClick={() => { setShowPublishNameModal(false); setSlugError(''); }}
                  className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePublishConfirm}
                  disabled={slugChecking}
                  className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-95 disabled:opacity-50"
                >
                  {slugChecking ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Checking...
                    </>
                  ) : (
                    <>
                      <Rocket className="w-4 h-4" /> Confirm & Publish
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Published Live Success Celebration Modal */}
      {publishedLiveUrl && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[130] flex items-center justify-center p-4 font-sans animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 text-slate-900 rounded-3xl w-full max-w-md p-6 sm:p-8 text-center shadow-2xl relative animate-in zoom-in-95 duration-200 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
              <Sparkles className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Your Site is Live!</h2>
              <p className="text-xs text-slate-500 mt-1">Anyone can now access your website using your custom link.</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-blue-700 truncate pl-1">
                {publishedLiveUrl}
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(publishedLiveUrl);
                  setCopiedLink(true);
                  setTimeout(() => setCopiedLink(false), 2500);
                }}
                className="px-3 py-1.5 bg-white border border-slate-200 hover:border-blue-300 text-slate-700 text-xs font-bold rounded-xl shadow-2xs flex items-center gap-1 shrink-0 transition-colors"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
                {copiedLink ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={publishedLiveUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-md"
              >
                <ExternalLink className="w-4 h-4" /> Open Live Website
              </a>
              <button
                onClick={() => {
                  setPublishedLiveUrl(null);
                  router.push('/dashboard');
                }}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors"
              >
                Go to Dashboard
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
