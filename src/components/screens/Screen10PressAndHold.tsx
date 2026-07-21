import React, { useState, useRef, useEffect } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { DogTagsHeader } from '../common/DogTagsHeader';
import { Heart, CheckCircle2, RotateCcw } from 'lucide-react';

export const Screen10PressAndHold: React.FC = () => {
  const { holdComplete, setHoldComplete, resetWorkspace } = useWorkspace();
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startHold = () => {
    if (holdComplete) return;
    setHolding(true);
  };

  const endHold = () => {
    if (holdComplete) return;
    setHolding(false);
    if (progress < 100) {
      setProgress(0);
      setSeconds(0);
    }
  };

  useEffect(() => {
    if (holding && !holdComplete) {
      timerRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timerRef.current as NodeJS.Timeout);
            setHoldComplete(true);
            setHolding(false);
            return 100;
          }
          return prev + 5;
        });

        setSeconds((prevSec) => +(prevSec + 0.15).toFixed(2));
      }, 100);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [holding, holdComplete, setHoldComplete]);

  return (
    <div className="relative w-full max-w-md mx-auto min-h-[640px] bg-camo-texture rounded-2xl p-6 shadow-2xl border border-[#434f3c] flex flex-col justify-between items-center text-center overflow-hidden select-none">
      {/* Dog Tags Header */}
      <DogTagsHeader />

      {/* Title Instructions */}
      <div className="mt-8">
        <h2 className="font-sans font-semibold text-2xl text-[#efe7da] tracking-wide">
          Press and hold<br />for a few seconds
        </h2>
      </div>

      {/* Glowing Circular Interactive Ring */}
      <div className="my-auto flex flex-col items-center">
        <div
          onMouseDown={startHold}
          onMouseUp={endHold}
          onMouseLeave={endHold}
          onTouchStart={startHold}
          onTouchEnd={endHold}
          className={`relative w-44 h-44 rounded-full border-4 flex items-center justify-center cursor-pointer transition-all duration-300 ${
            holdComplete
              ? 'border-emerald-500 bg-emerald-950/40 shadow-[0_0_40px_rgba(16,185,129,0.5)]'
              : holding
              ? 'border-[#a3b18a] bg-[#3a4536]/80 scale-105 shadow-[0_0_30px_rgba(163,177,138,0.6)]'
              : 'border-[#56644f] bg-[#252d22] hover:border-[#6f7e67] shadow-xl'
          }`}
        >
          {/* Circular SVG Stroke Progress */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle
              cx="88"
              cy="88"
              r="80"
              fill="none"
              stroke="#a3b18a"
              strokeWidth="6"
              strokeDasharray={502}
              strokeDashoffset={502 - (502 * progress) / 100}
              strokeLinecap="round"
              className="transition-all duration-100 ease-linear"
            />
          </svg>

          {/* Heart Icon Inside Ring */}
          <div className={`p-4 rounded-full transition-transform ${holding ? 'scale-125' : ''}`}>
            {holdComplete ? (
              <CheckCircle2 className="w-12 h-12 text-emerald-400 animate-in zoom-in duration-300" />
            ) : (
              <Heart className={`w-12 h-12 ${holding ? 'text-[#e2d5bd] fill-current animate-pulse' : 'text-[#8c9c84]'}`} />
            )}
          </div>
        </div>

        {/* Timer Display */}
        <div className="mt-4 font-typewriter text-xl font-bold tracking-widest text-[#efe7da]">
          0:0{Math.floor(seconds)}
        </div>

        {/* Horizontal Slider Progress Bar */}
        <div className="w-48 h-1.5 bg-[#252d22] rounded-full overflow-hidden mt-3 border border-[#434f3c]">
          <div
            className="h-full bg-[#a3b18a] rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Completion Banner */}
      {holdComplete && (
        <div className="bg-[#3a4536]/90 border border-[#a3b18a] text-[#efe7da] px-4 py-2.5 rounded-xl text-xs font-sans mb-2 animate-in fade-in slide-in-from-bottom duration-300">
          ✨ Sincere words delivered. Thank you for caring.
        </div>
      )}

      {/* Footer Text */}
      <div className="mb-2">
        <p className="font-serif italic text-sm text-[#8c9c84] tracking-wide">
          Sincere words take time.
        </p>
        <div className="text-[#8c9c84] text-xs mt-1">♡</div>

        {holdComplete && (
          <button
            onClick={resetWorkspace}
            className="mt-3 flex items-center justify-center gap-1.5 mx-auto text-xs text-[#a3b18a] hover:text-[#efe7da] underline font-sans"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart Archival Experience
          </button>
        )}
      </div>
    </div>
  );
};
