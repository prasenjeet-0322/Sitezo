"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X, Search, Sparkles, Eye, ArrowRight, CheckCircle2, Rocket, Layers } from 'lucide-react';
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

        {/* Modal Dialog Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-6xl max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden z-10"
        >
          
          {/* Modal Header */}
          <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-slate-100 bg-slate-50/70 flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Designer-Crafted Templates</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Explore Website Templates
              </h2>
              <p className="text-sm text-slate-500 mt-1 max-w-2xl">
                Browse our industry-specific designs. Click any template to view its full live interactive preview or start building immediately.
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2.5 rounded-full bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200 transition-all shadow-2xs hover:scale-105 shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filter & Search Bar */}
          <div className="px-6 py-4 sm:px-8 border-b border-slate-100 bg-white flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 no-scrollbar">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                ✨ All Templates ({templates.length})
              </button>

              {categories.map((cat) => {
                const count = templates.filter((t) => t.category === cat.id).length;
                const isActive = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shrink-0 flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.shortName || cat.name}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Search */}
            <div className="relative w-full md:w-64 shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9.5 pr-4 py-2 bg-slate-50 hover:bg-slate-100/80 focus:bg-white border border-slate-200 focus:border-indigo-500 rounded-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden transition-all"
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

          </div>

          {/* Templates Grid Content Area */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-slate-50/40">
            {filteredTemplates.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 p-8">
                <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-500 mx-auto flex items-center justify-center text-2xl mb-4">
                  🔍
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">No templates found</h3>
                <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto">
                  We couldn't find any templates matching "{searchQuery}". Try selecting another category or clear your search query.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="px-6 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-full hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {filteredTemplates.map((template) => {
                  const heroSection = template.defaultSections?.find((s) => s.type === 'Hero');
                  const previewSections = heroSection
                    ? [heroSection]
                    : template.defaultSections?.slice(0, 2) || [];

                  return (
                    <div
                      key={template.id}
                      className="group bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col overflow-hidden"
                    >
                      {/* Live Canvas Scale Mini Preview */}
                      <div className="relative aspect-video w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                        <div className="absolute inset-0 bg-white pointer-events-none overflow-hidden">
                          {previewSections.length > 0 ? (
                            <div
                              style={{
                                width: '1536px',
                                height: '864px',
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

                        {/* Gradient Bottom Vignette */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none opacity-60 group-hover:opacity-80 transition-opacity" />

                        {/* Category Badge on Preview */}
                        <div className="absolute top-3 left-3 z-10">
                          <span
                            className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider text-white shadow-md backdrop-blur-xs"
                            style={{ backgroundColor: template.theme_color || '#6366F1' }}
                          >
                            {template.categoryName || template.category}
                          </span>
                        </div>

                        {/* Live Preview Button Overlay on Hover */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-900/30 backdrop-blur-2xs gap-3">
                          <Link
                            href={`/template-preview/${template.id}`}
                            className="px-5 py-2.5 rounded-full bg-white text-slate-900 font-bold text-xs shadow-lg hover:bg-slate-50 transition-transform hover:scale-105 flex items-center gap-1.5"
                          >
                            <Eye className="w-3.5 h-3.5 text-indigo-600" />
                            <span>Preview Full Site</span>
                          </Link>
                        </div>
                      </div>

                      {/* Card Meta Content */}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2 group-hover:text-indigo-600 transition-colors">
                            {template.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                            {template.description}
                          </p>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-1.5 mb-6">
                            {template.tags?.slice(0, 4).map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                          <Link
                            href={`/template-preview/${template.id}`}
                            className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-xs text-center hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5"
                          >
                            <Eye className="w-3.5 h-3.5 text-slate-500" />
                            <span>Live Preview</span>
                          </Link>
                          <Link
                            href={`/create?template=${template.id}`}
                            className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs text-center shadow-md shadow-indigo-200 hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5"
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
          </div>

          {/* Modal Bottom Bar */}
          <div className="px-6 py-4 sm:px-8 border-t border-slate-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Can't find your exact industry? Generate any custom website with our AI prompt builder.</span>
            </div>
            <Link
              href="/create"
              className="font-bold text-indigo-600 hover:text-indigo-700 underline underline-offset-2 shrink-0"
            >
              Generate with AI ➔
            </Link>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
