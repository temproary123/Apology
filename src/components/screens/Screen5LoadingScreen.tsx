import React, { useState, useEffect } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { MedicalBadge } from '../common/MedicalBadge';
import { EKGPulseLine } from '../common/EKGPulseLine';
import { Check } from 'lucide-react';

export const Screen5LoadingScreen: React.FC = () => {
  const { setCurrentScreen } = useWorkspace();
  const [progressVal, setProgressVal] = useState(65);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgressVal((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 5;
      });
    }, 400);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-md mx-auto min-h-[640px] bg-parchment-texture rounded-2xl p-8 paper-shadow border border-[#d7c2a1] flex flex-col justify-between overflow-hidden">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-8 border-b border-[#d7c2a1] pb-4">
          <MedicalBadge type="cross" size="lg" />
          <h2 className="font-typewriter text-2xl font-bold text-[#2b2520] tracking-widest">
            PROCESSING...
          </h2>
        </div>

        {/* Vertical Step Progress Stack */}
        <div className="flex flex-col gap-6 px-1">
          {/* Step 1 */}
          <div>
            <div className="flex items-center justify-between text-xs font-typewriter font-medium text-[#4a4035] mb-1.5">
              <span>Remembering memories...</span>
              <Check className="w-4 h-4 text-emerald-700 stroke-[3]" />
            </div>
            <div className="w-full h-2 bg-[#d7c2a1] rounded-full overflow-hidden">
              <div className="h-full bg-[#525c48] rounded-full w-full" />
            </div>
          </div>

          {/* Step 2 */}
          <div>
            <div className="flex items-center justify-between text-xs font-typewriter font-medium text-[#4a4035] mb-1.5">
              <span>Thinking...</span>
              <Check className="w-4 h-4 text-emerald-700 stroke-[3]" />
            </div>
            <div className="w-full h-2 bg-[#d7c2a1] rounded-full overflow-hidden">
              <div className="h-full bg-[#525c48] rounded-full w-full" />
            </div>
          </div>

          {/* Step 3 */}
          <div>
            <div className="flex items-center justify-between text-xs font-typewriter font-medium text-[#4a4035] mb-1.5">
              <span>Finding the right words...</span>
              <span className="text-xs text-[#525c48] font-bold">{progressVal}%</span>
            </div>
            <div className="w-full h-2 bg-[#d7c2a1] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#525c48] rounded-full transition-all duration-300"
                style={{ width: `${progressVal}%` }}
              />
            </div>
          </div>

          {/* Step 4 */}
          <div>
            <div className="flex items-center justify-between text-xs font-typewriter font-medium text-[#4a4035] mb-1">
              <span>Done.</span>
            </div>
            <EKGPulseLine color="#525c48" height={28} />
          </div>
        </div>
      </div>

      {/* Footer Elements */}
      <div className="flex items-end justify-between border-t border-[#d7c2a1] pt-4 mt-6">
        {/* Red Stamp */}
        <MedicalBadge type="stamp" />

        {/* Caduceus Watermark */}
        <MedicalBadge type="caduceus" size="md" className="text-[#52483d]/40" />

        <button
          onClick={() => setCurrentScreen(6)}
          className="text-xs font-sans text-[#525c48] font-medium underline underline-offset-2 hover:text-[#394234]"
        >
          Password &rarr;
        </button>
      </div>
    </div>
  );
};
