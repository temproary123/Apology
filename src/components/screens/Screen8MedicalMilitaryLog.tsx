import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { TIMELINE_LOGS } from '../../data/archiveData';
import { MedicalBadge } from '../common/MedicalBadge';
import { EKGPulseLine } from '../common/EKGPulseLine';
import { HardHat, Users, Image, AlertTriangle, Heart } from 'lucide-react';

export const Screen8MedicalMilitaryLog: React.FC = () => {
  const { setCurrentScreen } = useWorkspace();

  const getLogIcon = (iconType: string) => {
    switch (iconType) {
      case 'helmet':
        return <HardHat className="w-5 h-5" />;
      case 'friends':
        return <Users className="w-5 h-5" />;
      case 'photos':
        return <Image className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'heart':
        return <Heart className="w-5 h-5 fill-current text-[#bd3326]" />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto min-h-[640px] bg-parchment-texture rounded-2xl p-6 paper-shadow border border-[#d7c2a1] flex flex-col justify-between overflow-hidden">
      {/* Hole Punch Binder Margins Left */}
      <div className="absolute left-2 top-0 bottom-0 flex flex-col justify-around pointer-events-none py-10 z-10">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="w-3.5 h-3.5 bg-[#4a4035]/20 rounded-full border border-[#8c7b64]/30" />
        ))}
      </div>

      <div className="pl-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#52483d]/20 pb-4 mb-6">
          <h2 className="font-typewriter text-xl font-bold tracking-wider text-[#2b2520] uppercase">
            CASE FILE: OUR STORY
          </h2>
          <MedicalBadge type="cross" size="md" />
        </div>

        {/* Timeline Entries Stack */}
        <div className="flex flex-col gap-3">
          {TIMELINE_LOGS.map((item) => (
            <div
              key={item.id}
              className={`p-3.5 rounded-xl border flex items-center gap-4 transition-all ${
                item.isHighlighted
                  ? 'bg-[#e2d6c1] border-[#736553] shadow-md ring-1 ring-[#736553]'
                  : 'bg-[#efe7da]/70 border-[#d7c2a1]'
              }`}
            >
              {/* Icon Container */}
              <div className={`p-2.5 rounded-lg border ${
                item.isHighlighted
                  ? 'bg-[#525c48] border-[#394234] text-[#efe7da]'
                  : 'bg-[#d7c2a1]/60 border-[#c6b296] text-[#4a4035]'
              }`}>
                {getLogIcon(item.iconType)}
              </div>

              {/* Log Details */}
              <div className="flex-1">
                <span className="font-typewriter text-xs font-bold text-[#525c48] uppercase tracking-wider block">
                  {item.dayLabel}
                </span>
                <p className="font-handwritten text-lg font-semibold text-[#2c241d] leading-snug">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer EKG Line & Next Action */}
      <div className="pl-6 pt-4 border-t border-[#d7c2a1] mt-4">
        <EKGPulseLine color="#525c48" height={32} />
        <div className="flex justify-between items-center mt-2 text-xs font-sans">
          <span className="text-[#736553]">Status: Active Memory Archive</span>
          <button
            onClick={() => setCurrentScreen(9)}
            className="text-[#525c48] font-medium underline hover:text-[#394234]"
          >
            Open Inbox &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
