import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { ACHIEVEMENTS } from '../../data/archiveData';
import { Star, Menu, Check, Image, Smile, Shield, Activity, Dumbbell } from 'lucide-react';

export const Screen4AchievementSystem: React.FC = () => {
  const { completedMissions, toggleMission, setCurrentScreen } = useWorkspace();

  const getMissionIcon = (iconName: string) => {
    switch (iconName) {
      case 'gloves':
        return <Dumbbell className="w-5 h-5" />;
      case 'gallery':
        return <Image className="w-5 h-5" />;
      case 'laugh':
        return <Smile className="w-5 h-5" />;
      case 'shield':
        return <Shield className="w-5 h-5" />;
      case 'ekg':
        return <Activity className="w-5 h-5" />;
      default:
        return <Star className="w-5 h-5" />;
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto min-h-[640px] bg-camo-texture rounded-2xl p-6 shadow-2xl border border-[#434f3c] flex flex-col justify-between overflow-hidden text-[#efe7da]">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between border-b border-[#434f3c] pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-[#d7c2a1] fill-current" />
            <h2 className="font-typewriter text-base font-bold tracking-wider text-[#efe7da] uppercase">
              MISSION: OUR FRIENDSHIP
            </h2>
          </div>
          <button className="text-[#8c9c84] hover:text-[#efe7da]">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Mission List */}
        <div className="flex flex-col gap-3.5">
          {ACHIEVEMENTS.map((item) => {
            const isDone = completedMissions.includes(item.id);

            return (
              <div
                key={item.id}
                onClick={() => toggleMission(item.id)}
                className={`p-4 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  item.isCurrent
                    ? 'bg-[#323c2d]/90 border-[#8c9c84] ring-1 ring-[#8c9c84]/50 shadow-lg'
                    : 'bg-[#252d22]/80 border-[#3a4536] hover:bg-[#2d362a]'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Icon Box */}
                  <div className={`p-2.5 rounded-lg border ${
                    item.isCurrent
                      ? 'bg-[#434f3c] border-[#8c9c84] text-[#efe7da]'
                      : 'bg-[#1a2018] border-[#3a4536] text-[#8c9c84]'
                  }`}>
                    {getMissionIcon(item.iconName)}
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="font-sans font-semibold text-sm text-[#efe7da] leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-[#8c9c84] mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Status Indicator */}
                <div>
                  {isDone ? (
                    <div className="w-6 h-6 rounded-full bg-emerald-900/60 border border-emerald-500/80 flex items-center justify-center text-emerald-400">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                  ) : item.isCurrent ? (
                    <div className="w-6 h-6 rounded-full border-2 border-[#d7c2a1] flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#d7c2a1] animate-ping opacity-75" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border border-[#434f3c]" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="pt-4 border-t border-[#3a4536] flex items-center justify-between text-xs text-[#8c9c84]">
        <span>Current Objective: Sincere Apology</span>
        <button
          onClick={() => setCurrentScreen(5)}
          className="text-[#d7c2a1] hover:underline font-medium"
        >
          Process Log &rarr;
        </button>
      </div>
    </div>
  );
};
