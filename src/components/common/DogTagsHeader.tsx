import React from 'react';

export const DogTagsHeader: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`absolute top-2 right-4 pointer-events-none z-20 ${className}`}>
      {/* Bead Chain */}
      <div className="relative flex flex-col items-center">
        <div className="w-0.5 h-12 bg-gradient-to-b from-gray-400 via-gray-300 to-gray-500 rounded-full shadow" />
        {/* Metal Dog Tag */}
        <div className="w-9 h-14 bg-gradient-to-br from-gray-300 via-gray-100 to-gray-400 rounded-md border border-gray-400 shadow-lg flex flex-col items-center justify-center relative transform rotate-12 -mt-2">
          {/* Hole */}
          <div className="w-2 h-2 rounded-full bg-gray-600 border border-gray-400 absolute top-1.5" />
          {/* Heart Cutout */}
          <div className="mt-3 text-[#bd3326] text-xs font-bold opacity-80">
            ♡
          </div>
          {/* Caduceus stamp */}
          <div className="w-4 h-4 text-gray-500 opacity-40 mt-1">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
