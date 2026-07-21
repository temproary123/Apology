import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { MOOD_OPTIONS } from '../../data/archiveData';
import { MedicalBadge } from '../common/MedicalBadge';
import { DogTagsHeader } from '../common/DogTagsHeader';
import { Frown, Meh, Search } from 'lucide-react';

export const Screen1ChooseMood: React.FC = () => {
  const { setSelectedMood, setCurrentScreen } = useWorkspace();

  const handleSelectMood = (moodId: string) => {
    setSelectedMood(moodId);
    setCurrentScreen(2); // Auto-advance to Screen 2
  };

  const getMoodIcon = (type: string) => {
    switch (type) {
      case 'sad':
        return <Frown className="w-5 h-5" />;
      case 'neutral':
        return <Meh className="w-5 h-5" />;
      case 'curious':
        return <Search className="w-5 h-5" />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto min-h-[640px] bg-parchment-texture rounded-2xl p-8 paper-shadow border border-[#d7c2a1] flex flex-col justify-between overflow-hidden">
      {/* Dog Tags Header */}
      <DogTagsHeader />

      {/* Caduceus Watermark Header */}
      <div className="flex flex-col items-center mt-4">
        <MedicalBadge type="caduceus" size="lg" className="text-[#3a342e]/70 mb-6" />
        
        {/* Main Title */}
        <h1 className="font-serif text-3xl font-semibold text-[#2b2520] text-center tracking-tight leading-snug">
          How are you<br />feeling right now?
        </h1>
        <div className="text-[#8c7b64] text-sm mt-2">♡</div>
      </div>

      {/* Mood Buttons Container */}
      <div className="flex flex-col gap-4 my-8 px-2">
        {MOOD_OPTIONS.map((mood) => (
          <button
            key={mood.id}
            onClick={() => handleSelectMood(mood.id)}
            className={`w-full py-4 px-6 rounded-full flex items-center gap-4 transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-sm ${mood.bgClass}`}
          >
            <div className="opacity-90">{getMoodIcon(mood.iconType)}</div>
            <span className="font-sans font-medium text-base tracking-wide flex-1 text-left">
              {mood.label}
            </span>
          </button>
        ))}
      </div>

      {/* Footer Text */}
      <div className="text-center mb-2 px-4">
        <p className="font-serif italic text-sm text-[#52483d] leading-relaxed">
          No matter what you choose,<br />
          I just want you to know something.
        </p>
        <div className="text-[#8c7b64] text-xs mt-2">♡</div>
      </div>
    </div>
  );
};
