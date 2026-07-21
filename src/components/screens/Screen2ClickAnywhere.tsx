import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { STICKY_NOTES } from '../../data/archiveData';
import { Cross } from 'lucide-react';

export const Screen2ClickAnywhere: React.FC = () => {
  const { setCurrentScreen } = useWorkspace();
  const [clickCount, setClickCount] = useState(0);

  const handleCanvasClick = () => {
    setClickCount((prev) => prev + 1);
    if (clickCount >= 2) {
      setCurrentScreen(3); // Advance to Scrapbook after interacting
    }
  };

  return (
    <div
      onClick={handleCanvasClick}
      className="relative w-full max-w-md mx-auto min-h-[640px] bg-parchment-texture rounded-2xl p-6 paper-shadow border border-[#d7c2a1] flex flex-col justify-center items-center overflow-hidden cursor-pointer select-none"
    >
      {/* Top Floating First-Aid Kit */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-[#525c48] border-2 border-[#394234] rounded-lg p-2.5 shadow-md flex items-center gap-2">
        <div className="bg-[#bd3326] p-1 rounded-sm">
          <Cross className="w-4 h-4 text-white fill-current" />
        </div>
        <span className="font-typewriter text-xs text-[#efe7da] tracking-wider uppercase font-bold">
          CONFIDENTIAL
        </span>
      </div>

      {/* Center Text */}
      <div className="z-10 text-center px-6 my-auto">
        <h2 className="font-typewriter text-2xl font-bold text-[#2b2520] leading-snug tracking-tight mb-3">
          There are a few things<br />I wanted to say.
        </h2>
        <p className="font-sans text-xs text-[#736553] tracking-widest uppercase animate-pulse">
          Click anywhere {clickCount > 0 ? `(${3 - clickCount} left)` : ''}
        </p>
      </div>

      {/* Scattered Sticky Notes */}
      {STICKY_NOTES.map((note) => (
        <div
          key={note.id}
          style={{ top: note.top, left: note.left }}
          className={`absolute ${note.rotation} bg-[#efe7da] border border-[#d3c2a8] rounded p-3 shadow-md max-w-[140px] transition-transform duration-300 hover:scale-105 hover:z-20`}
        >
          {/* Tape Accent */}
          <div className="w-6 h-2 bg-[#d7c2a1]/60 absolute -top-1 left-1/2 -translate-x-1/2 rounded-xs" />
          <p className="font-handwritten text-base text-[#3a3229] leading-tight font-semibold">
            {note.text}
          </p>
        </div>
      ))}

      {/* Decorative Dots */}
      <div className="absolute top-24 left-12 w-1.5 h-1.5 bg-[#52483d]/40 rounded-full" />
      <div className="absolute top-48 right-16 w-1.5 h-1.5 bg-[#52483d]/40 rounded-full" />
      <div className="absolute bottom-32 left-20 w-1.5 h-1.5 bg-[#52483d]/40 rounded-full" />
      <div className="absolute bottom-20 right-28 w-1.5 h-1.5 bg-[#52483d]/40 rounded-full" />
    </div>
  );
};
