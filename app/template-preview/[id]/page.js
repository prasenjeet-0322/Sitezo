"use client";

import { useState, use } from "react";
import { notFound } from "next/navigation";
import { businessTypes } from "../../../lib/businessTypes";
import SectionRenderer from "../../../components/SectionRenderer";
import { Monitor, Smartphone } from "lucide-react";

export default function TemplatePreviewPage({ params }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const [isMobile, setIsMobile] = useState(false);
  
  const template = businessTypes.find(t => t.id === id);
  if (!template) return null;

  return (
    <div className="min-h-screen flex flex-col w-full font-sans bg-slate-50 relative">
      {/* Floating Header for Preview Mode */}
      <div className="fixed top-0 left-0 w-full z-[100] bg-white border-b border-slate-200 text-slate-800 p-4 grid grid-cols-3 items-center text-sm shadow-sm">
        
        {/* Left: Back Button */}
        <div className="flex justify-start">
          <a href="/" className="hover:text-indigo-600 transition-colors font-medium flex items-center gap-2">
            ← Back
          </a>
        </div>
        
        {/* Center: Template Name */}
        <div className="flex justify-center items-center gap-4">
          <span className="font-semibold text-base">{template.name}</span>
        </div>
        
        {/* Right: Actions */}
        <div className="flex justify-end items-center gap-4">
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button 
              onClick={() => setIsMobile(false)}
              className={`p-2 rounded-md transition-all ${!isMobile ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setIsMobile(true)}
              className={`p-2 rounded-md transition-all ${isMobile ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
          <a href={`/create?template=${template.id}`} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transition-colors">
            Use This Template
          </a>
        </div>
      </div>

      {/* Preview Area */}
      <div className={`pt-[80px] pb-12 flex-grow flex justify-center transition-all duration-500`}>
        <div className={`bg-white shadow-2xl transition-all duration-500 relative ${isMobile ? 'w-[390px] rounded-[40px] border-[12px] border-slate-800 h-[844px] overflow-hidden' : 'w-full min-h-screen overflow-hidden'}`}>
          <iframe 
            src={`/template-preview/${template.id}/iframe`} 
            className={`w-full border-none bg-white block ${isMobile ? 'h-full' : 'h-full min-h-screen'}`}
            style={isMobile ? { height: '844px' } : {}}
            scrolling="yes"
            title={`${template.name} Preview`}
          />
        </div>
      </div>
    </div>
  );
}
