"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X, Search, Sparkles, Eye, ArrowRight, Wand2, ArrowLeft } from 'lucide-react';
import SectionRenderer from '../SectionRenderer';

export default function TemplateExplorerModal({
  isOpen,
  onClose,
  initialCategory = 'all',
  templates = [],
  categories = [],
  onSelectTemplate
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileView, setMobileView] = useState('categories'); // 'categories' or 'templates'

  // Sync initialCategory when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedCategory(initialCategory || 'all');
      setSearchQuery('');
      setMobileView('categories');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, initialCategory]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Filter templates
  const filteredTemplates = templates.filter((t) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      t.category === selectedCategory ||
      t.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      !searchQuery.trim() ||
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tags?.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
        
        {/* Blurred Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm transition-opacity"
        />

        {/* Compact Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 10 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="relative w-full max-w-4xl h-[72vh] max-h-[600px] bg-white rounded-2xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden z-10"
        >
          
          {/* Slim Modal Header */}
          <div className="px-4 py-2.5 border-b border-slate-100 bg-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div>
                <h2 className="text-xs sm:text-sm font-extrabold text-slate-900 tracking-tight leading-tight">
                  Website Templates Directory
                </h2>
                <p className="text-[10px] text-slate-500 font-medium">
                  Browse & preview designer templates — customizable for any industry or business niche.
                </p>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-all cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Modal Body: Left Filters Sidebar + Right Templates Grid */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* COMPACT LEFT SIDEBAR */}
            <aside className={`w-full md:w-48 lg:w-52 border-b md:border-b-0 md:border-r border-slate-100 bg-slate-50/70 p-2.5 flex-col justify-between shrink-0 overflow-y-auto ${mobileView === 'categories' ? 'flex' : 'hidden md:flex'}`}>
              <div>
                {/* Search Box */}
                <div className="relative mb-3">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search templates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-7 pr-2.5 py-1 bg-white border border-slate-200 focus:border-indigo-500 rounded-md text-[10px] font-medium text-slate-800 placeholder-slate-400 focus:outline-hidden transition-all shadow-2xs"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-slate-400 hover:text-slate-600"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Categories Navigation Header */}
                <div className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400 px-1 mb-1.5 flex items-center justify-between">
                  <span>Categories</span>
                  <span className="text-[8px] font-bold text-slate-400">{categories.length} Niches</span>
                </div>

                {/* Vertical Category Filter List */}
                <nav className="space-y-0.5">
                  {/* All Templates Tab */}
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setMobileView('templates');
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center justify-between cursor-pointer ${
                      selectedCategory === 'all'
                        ? 'bg-indigo-600 text-white shadow-2xs scale-[1.01]'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="text-xs">✨</span>
                      <span className="truncate">All Templates</span>
                    </div>
                    <span
                      className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded-full ${
                        selectedCategory === 'all'
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {templates.length}
                    </span>
                  </button>

                  {/* Individual Categories */}
                  {categories.map((cat) => {
                    const count = templates.filter((t) => t.category === cat.id).length;
                    const isActive = selectedCategory === cat.id;

                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setMobileView('templates');
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center justify-between cursor-pointer ${
                          isActive
                            ? 'bg-indigo-600 text-white shadow-2xs scale-[1.01]'
                            : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/50'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 truncate">
                          <span className="text-xs">{cat.icon}</span>
                          <span className="truncate">{cat.name}</span>
                        </div>
                        <span
                          className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded-full shrink-0 ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Sidebar Bottom AI Callout Box */}
              <div className="mt-3 pt-2.5 border-t border-slate-200/70">
                <div className="p-2.5 rounded-lg bg-indigo-50/90 border border-indigo-100 text-indigo-950">
                  <div className="flex items-center gap-1 mb-0.5">
                    <Wand2 className="w-3 h-3 text-indigo-600" />
                    <span className="text-[10px] font-extrabold">Custom Niche?</span>
                  </div>
                  <p className="text-[9px] text-indigo-800 leading-tight mb-2">
                    Build any unique website with AI in seconds.
                  </p>
                  <Link
                    href="/create"
                    className="inline-flex items-center justify-center gap-1 w-full py-1 px-2 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] shadow-2xs transition-all"
                  >
                    <span>Try AI Builder</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN AREA (Compact Small Templates Grid) */}
            <main className={`flex-1 p-3 sm:p-4 overflow-y-auto bg-white flex-col ${mobileView === 'templates' ? 'flex' : 'hidden md:flex'}`}>
              
              {/* Category Header in Right Area */}
              <div className="mb-2.5 flex items-center justify-between gap-2 pb-2 border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setMobileView('categories')} 
                    className="md:hidden p-1.5 rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
                    aria-label="Back to categories"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div>
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 tracking-tight flex items-center gap-1">
                      <span>{selectedCategory === 'all' ? '✨ All Templates' : `${activeCategoryObj?.icon || ''} ${activeCategoryObj?.name || 'Templates'}`}</span>
                    </h3>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.2 line-clamp-1">
                      {selectedCategory === 'all'
                        ? `Showing all ${filteredTemplates.length} designer templates`
                        : activeCategoryObj?.tagline || activeCategoryObj?.description}
                    </p>
                  </div>
                </div>

                <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
                  {filteredTemplates.length} {filteredTemplates.length === 1 ? 'Template' : 'Templates'}
                </span>
              </div>

              {/* Universal Catalog Special Note (displayed only for Universal Catalog) */}
              {selectedCategory === 'universal-catalog' && (
                <div className="mb-3 p-2 sm:p-2.5 rounded-xl bg-gradient-to-r from-purple-50/90 via-indigo-50/70 to-amber-50/80 border border-purple-200/80 shadow-2xs flex items-start gap-2 text-slate-700 shrink-0">
                  <span className="text-xs sm:text-sm shrink-0 mt-0.5">💡</span>
                  <div className="text-[10px] leading-relaxed">
                    <span className="font-extrabold text-purple-900">Universal Catalog: </span>
                    <span className="text-slate-700">
                      You can use this storefront template for <strong>ANY product category or business niche</strong> (e.g. Toys, Books, Jewellery, Electronics, Fashion, Bakery, Home Decor, etc.). Simply select it — our AI and visual editor will automatically adapt all circular categories, product items, and store links to your preferences!
                    </span>
                  </div>
                </div>
              )}

              {/* Templates Grid Content */}
              {filteredTemplates.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200 p-4 my-auto">
                  <div className="w-9 h-9 rounded-full bg-indigo-50 text-indigo-500 mx-auto flex items-center justify-center text-base mb-2">
                    🔍
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 mb-0.5">No matching templates</h4>
                  <p className="text-[10px] text-slate-500 mb-3 max-w-xs mx-auto">
                    We couldn't find any templates matching "{searchQuery}".
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                    }}
                    className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-bold rounded-md hover:bg-indigo-700 transition-all cursor-pointer shadow-2xs"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredTemplates.map((template) => {
                    const heroSection = template.defaultSections?.find((s) => s.type === 'Hero');
                    const previewSections = heroSection
                      ? [heroSection]
                      : template.defaultSections?.slice(0, 2) || [];

                    return (
                      <div
                        key={template.id}
                        className="group bg-white rounded-lg border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-indigo-300 transition-all duration-200 flex flex-col overflow-hidden"
                      >
                        {/* Compact Canvas Mini Preview */}
                        <div className="relative aspect-[16/8.2] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                          
                          {/* Slim Browser Mockup Top Bar */}
                          <div className="absolute top-0 inset-x-0 h-4 bg-slate-900/80 backdrop-blur-xs z-20 px-2 flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <span className="w-1.2 h-1.2 rounded-full bg-rose-400" />
                              <span className="w-1.2 h-1.2 rounded-full bg-amber-400" />
                              <span className="w-1.2 h-1.2 rounded-full bg-emerald-400" />
                            </div>
                            <span className="text-[7.5px] font-mono text-slate-300 truncate max-w-[150px]">
                              {template.id}.sitezo.com
                            </span>
                            <span className="w-2" />
                          </div>

                          {/* Canvas Container */}
                          <div className="absolute inset-0 pt-4 bg-white pointer-events-none overflow-hidden">
                            {previewSections.length > 0 ? (
                              <div
                                style={{
                                  width: '1536px',
                                  height: '780px',
                                  transform: 'scale(0.20)',
                                  transformOrigin: 'top left'
                                }}
                              >
                                {previewSections.map((sec, idx) => (
                                  <SectionRenderer
                                    key={idx}
                                    type={sec.type}
                                    variant={sec.variant}
                                    data={sec.data}
                                    themeColor={template.theme_color}
                                  />
                                ))}
                              </div>
                            ) : (
                              <img
                                src={template.thumbnail}
                                alt={template.name}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>

                          {/* Hover Overlay with Preview Button */}
                          <div className="absolute inset-0 pt-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-950/40 backdrop-blur-2xs z-30">
                            <Link
                              href={`/template-preview/${template.id}`}
                              className="px-2.5 py-1 rounded-md bg-white text-slate-900 font-bold text-[10px] shadow-sm hover:bg-slate-50 transition-transform hover:scale-105 flex items-center gap-1"
                            >
                              <Eye className="w-2.5 h-2.5 text-indigo-600" />
                              <span>Live Preview</span>
                            </Link>
                          </div>
                        </div>

                        {/* Compact Small Card Content & Action Bar */}
                        <div className="p-2.5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-1 mb-1">
                              <span
                                className="px-1.5 py-0.2 rounded text-[8px] font-extrabold uppercase tracking-wider text-white shadow-2xs"
                                style={{ backgroundColor: template.theme_color || '#6366F1' }}
                              >
                                {template.categoryName || template.category}
                              </span>
                            </div>

                            <h4 className="text-xs font-bold text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors mb-0.5 truncate">
                              {template.name}
                            </h4>

                            <p className="text-[10px] text-slate-500 font-medium leading-tight line-clamp-1 mb-1.5">
                              {template.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-0.5 mb-2">
                              {template.tags?.slice(0, 3).map((tag, idx) => (
                                <span
                                  key={idx}
                                  className="px-1 py-0.2 rounded bg-slate-100 text-slate-600 text-[8px] font-medium"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Compact Action Buttons */}
                          <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5">
                            <Link
                              href={`/template-preview/${template.id}`}
                              className="flex-1 py-1 px-2 rounded-md border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-[10px] text-center hover:bg-slate-50 transition-all flex items-center justify-center gap-1"
                            >
                              <Eye className="w-2.5 h-2.5 text-slate-400" />
                              <span>Preview</span>
                            </Link>
                            {onSelectTemplate ? (
                              <button
                                type="button"
                                onClick={() => {
                                  onSelectTemplate(template.id);
                                  onClose();
                                }}
                                className="flex-1 py-1 px-2 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] text-center shadow-2xs hover:scale-[1.01] transition-all flex items-center justify-center gap-1 cursor-pointer"
                              >
                                <span>Use Template</span>
                                <ArrowRight className="w-2.5 h-2.5" />
                              </button>
                            ) : (
                              <Link
                                href={`/create?template=${template.id}`}
                                className="flex-1 py-1 px-2 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] text-center shadow-2xs hover:scale-[1.01] transition-all flex items-center justify-center gap-1"
                              >
                                <span>Use Template</span>
                                <ArrowRight className="w-2.5 h-2.5" />
                              </Link>
                            )}
                          </div>

                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            </main>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
