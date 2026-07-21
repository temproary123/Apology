import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { SCRAPBOOK_PAGES } from '../../data/archiveData';
import { MedicalBadge } from '../common/MedicalBadge';
import { Star, ArrowRight, ArrowLeft } from 'lucide-react';

export const Screen3DigitalScrapbook: React.FC = () => {
  const { scrapbookPageIndex, setScrapbookPageIndex, setCurrentScreen } = useWorkspace();
  const currentPage = SCRAPBOOK_PAGES[scrapbookPageIndex % SCRAPBOOK_PAGES.length];

  const handleNext = () => {
    setScrapbookPageIndex((prev) => (prev + 1) % SCRAPBOOK_PAGES.length);
  };

  const handlePrev = () => {
    setScrapbookPageIndex((prev) => (prev - 1 + SCRAPBOOK_PAGES.length) % SCRAPBOOK_PAGES.length);
  };

  return (
    <div className="relative w-full max-w-md mx-auto min-h-[640px] bg-[#e8decc] rounded-2xl p-6 paper-shadow border border-[#cca980] flex flex-col justify-between overflow-hidden">
      {/* Spiral Binder Rings on Left Margin */}
      <div className="absolute left-2 top-0 bottom-0 flex flex-col justify-around z-20 pointer-events-none py-6">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-5 h-3 bg-gradient-to-r from-gray-700 via-gray-400 to-gray-800 rounded-full shadow-md -ml-3" />
        ))}
      </div>

      {/* Side Colored Index Tabs */}
      <div className="absolute right-0 top-12 flex flex-col gap-3 z-20">
        <div className="w-4 h-8 bg-[#8c9c84] rounded-l-md shadow" />
        <div className="w-4 h-8 bg-[#d7c2a1] rounded-l-md shadow" />
        <div className="w-4 h-8 bg-[#bd3326] rounded-l-md shadow" />
        <div className="w-4 h-8 bg-[#525c48] rounded-l-md shadow" />
      </div>

      {/* Journal Content Container */}
      <div className="pl-6 pr-4 flex-1 flex flex-col justify-between">
        {/* Header Badges */}
        <div className="flex items-center justify-between mt-2">
          {/* Stamp */}
          <div className="border border-[#3a3229] px-2 py-0.5 text-xs font-typewriter font-bold tracking-widest text-[#3a3229]">
            {currentPage.memoryId}
          </div>
          {/* Star Badge */}
          <div className="w-7 h-7 bg-[#d7c2a1] rounded-full border border-[#8c7b64] flex items-center justify-center shadow-xs">
            <Star className="w-4 h-4 text-[#52483d] fill-current" />
          </div>
        </div>

        {/* Taped Photo Frame */}
        <div className="relative my-4 mx-auto w-full max-w-[280px]">
          {/* Corner Tapes */}
          <div className="absolute -top-2 -left-2 w-10 h-4 bg-white/60 backdrop-blur-xs transform -rotate-45 z-10 border border-gray-200/50 shadow-xs" />
          <div className="absolute -top-2 -right-2 w-10 h-4 bg-white/60 backdrop-blur-xs transform rotate-45 z-10 border border-gray-200/50 shadow-xs" />
          <div className="absolute -bottom-2 -left-2 w-10 h-4 bg-white/60 backdrop-blur-xs transform rotate-45 z-10 border border-gray-200/50 shadow-xs" />
          <div className="absolute -bottom-2 -right-2 w-10 h-4 bg-white/60 backdrop-blur-xs transform -rotate-45 z-10 border border-gray-200/50 shadow-xs" />

          {/* Photo */}
          <div className="bg-white p-2.5 shadow-lg border border-gray-200 rounded-sm">
            <img
              src={currentPage.imageUrl}
              alt={currentPage.title}
              className="w-full h-44 object-cover rounded-xs filter contrast-105 brightness-95 saturate-90"
            />
          </div>
        </div>

        {/* Note Title & Body Text */}
        <div className="text-center px-2">
          <h3 className="font-handwritten text-2xl font-bold text-[#2c241d] mb-2">
            {currentPage.title}
          </h3>
          <p className="font-typewriter text-xs text-[#4a4035] leading-relaxed max-w-[260px] mx-auto">
            {currentPage.bodyText}
          </p>
        </div>

        {/* Dried Flower Bookmark Sticking Out */}
        <div className="absolute bottom-16 -right-2 pointer-events-none opacity-85">
          <span className="text-xl">🌾</span>
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-[#d7c2a1] mt-4">
          <MedicalBadge type="cross" size="md" />

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="p-1 text-[#52483d] hover:text-[#2c241d] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="font-typewriter text-xs font-bold text-[#4a4035] tracking-widest">
              {currentPage.pageNumber} / {currentPage.totalPages}
            </span>
            <button
              onClick={handleNext}
              className="p-1 text-[#52483d] hover:text-[#2c241d] transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setCurrentScreen(4)}
            className="text-xs font-sans font-medium text-[#525c48] underline underline-offset-2 hover:text-[#394234]"
          >
            Missions &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
