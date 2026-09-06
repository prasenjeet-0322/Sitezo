"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X, Search, Sparkles, Eye, ArrowRight, Layers, CheckCircle2, Wand2 } from 'lucide-react';
import SectionRenderer from '../SectionRenderer';

export default function TemplateExplorerModal({
  isOpen,
  onClose,
  initialCategory = 'all',
  templates = [],
  categories = []
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  // Sync initialCategory when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedCategory(initialCategory || 'all');
      setSearchQuery('');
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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 lg:p-8 overflow-y-auto">
        
        {/* Blurred Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-6xl h-[88vh] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden z-10"
        >
          
          {/* Top Modal Header */}
          <div className="px-6 py-4 sm:px-8 sm:py-5 border-b border-slate-100 bg-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-2xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Website Templates Directory
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  Select a category on the left to filter designer-crafted website templates.
                </p>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-all shadow-2xs hover:scale-105 shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body: Left Filters Sidebar + Right Templates Grid */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* LEFT SIDEBAR (Filters & Categories) */}
            <aside className="w-full md:w-72 lg:w-80 border-b md:border-b-0 md:border-r border-slate-100 bg-slate-50/70 p-5 flex flex-col justify-between shrink-0 overflow-y-auto">
              <div>
                {/* Search Box */}
                <div className="relative mb-6">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search templates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9.5 pr-4 py-2 bg-white border border-slate-200/90 focus:border-indigo-500 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-hidden transition-all shadow-2xs"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Categories Navigation Header */}
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-2 mb-2.5 flex items-center justify-between">
                  <span>Categories</span>
                  <span className="text-[10px] font-bold text-slate-400">{categories.length} Niches</span>
                </div>

                {/* Vertical Category Filter List */}
                <nav className="space-y-1.5">
                  {/* All Templates Tab */}
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left px-3.5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                      selectedCategory === 'all'
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-[1.02]'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">✨</span>
                      <span>All Templates</span>
                    </div>
                    <span
                      className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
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
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full text-left px-3.5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                          isActive
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-[1.02]'
                            : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/60'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-base">{cat.icon}</span>
                          <span>{cat.name}</span>
                        </div>
                        <span
                          className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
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
              <div className="mt-6 pt-5 border-t border-slate-200/80">
                <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-100 text-indigo-950">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Wand2 className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-black">Need Custom Niche?</span>
                  </div>
                  <p className="text-[11px] text-indigo-800 leading-relaxed mb-3">
                    Build any unique website from a single AI prompt in 60 seconds.
                  </p>
                  <Link
                    href="/create"
                    className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-all"
                  >
                    <span>Try AI Generator</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN AREA (Templates Grid) */}
            <main className="flex-1 p-6 sm:p-8 overflow-y-auto bg-white flex flex-col">
              
              {/* Category Header in Right Area */}
              <div className="mb-6 flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                    <span>{selectedCategory === 'all' ? '✨ All Templates' : `${activeCategoryObj?.icon || ''} ${activeCategoryObj?.name || 'Templates'}`}</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {selectedCategory === 'all'
                      ? `Showing all ${filteredTemplates.length} designer templates`
                      : activeCategoryObj?.tagline || activeCategoryObj?.description}
                  </p>
                </div>

                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                  {filteredTemplates.length} {filteredTemplates.length === 1 ? 'Template' : 'Templates'}
                </span>
              </div>

              {/* Templates Grid Content */}
              {filteredTemplates.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200 p-8 my-auto">
                  <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-500 mx-auto flex items-center justify-center text-2xl mb-4">
                    🔍
                  </div>
                  <h4 className="text-base font-bold text-slate-800 mb-1">No matching templates</h4>
                  <p className="text-xs text-slate-500 mb-6 max-w-sm mx-auto">
                    We couldn't find any templates matching "{searchQuery}". Try another keyword or category filter.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                    }}
                    className="px-5 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 transition-all cursor-pointer shadow-sm"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredTemplates.map((template) => {
                    const heroSection = template.defaultSections?.find((s) => s.type === 'Hero');
                    const previewSections = heroSection
                      ? [heroSection]
                      : template.defaultSections?.slice(0, 2) || [];

                    return (
                      <div
                        key={template.id}
                        className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all duration-300 flex flex-col overflow-hidden"
                      >
                        {/* Live Canvas Scale Mini Preview */}
                        <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                          
                          {/* Browser Mockup Top Bar */}
                          <div className="absolute top-0 inset-x-0 h-6 bg-slate-900/80 backdrop-blur-xs z-20 px-3 flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            </div>
                            <span className="text-[9px] font-mono text-slate-300">
                              {template.id}.sitezo.com
                            </span>
                            <span className="w-3" />
                          </div>

                          {/* Canvas Container */}
                          <div className="absolute inset-0 pt-6 bg-white pointer-events-none overflow-hidden">
                            {previewSections.length > 0 ? (
                              <div
                                style={{
                                  width: '1536px',
                                  height: '960px',
                                  transform: 'scale(0.25)',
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
                          <div className="absolute inset-0 pt-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-950/40 backdrop-blur-2xs z-30">
                            <Link
                              href={`/template-preview/${template.id}`}
                              className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-lg hover:bg-slate-50 transition-transform hover:scale-105 flex items-center gap-1.5"
                            >
                              <Eye className="w-3.5 h-3.5 text-indigo-600" />
                              <span>Live Preview</span>
                            </Link>
                          </div>
                        </div>

                        {/* Card Content & Action Bar */}
                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span
                                className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider text-white shadow-2xs"
                                style={{ backgroundColor: template.theme_color || '#6366F1' }}
                              >
                                {template.categoryName || template.category}
                              </span>
                            </div>

                            <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors mb-1.5">
                              {template.name}
                            </h4>

                            <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-2 mb-3">
                              {template.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1 mb-4">
                              {template.tags?.slice(0, 3).map((tag, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="pt-3 border-t border-slate-100 flex items-center gap-2.5">
                            <Link
                              href={`/template-preview/${template.id}`}
                              className="flex-1 py-2 px-3 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-xs text-center hover:bg-slate-50 transition-all flex items-center justify-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5 text-slate-400" />
                              <span>Preview</span>
                            </Link>
                            <Link
                              href={`/create?template=${template.id}`}
                              className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs text-center shadow-xs hover:scale-[1.02] transition-all flex items-center justify-center gap-1"
                            >
                              <span>Use Template</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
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
