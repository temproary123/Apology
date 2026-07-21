import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { MedicalBadge } from '../common/MedicalBadge';
import { ChevronUp } from 'lucide-react';

export const Screen7Notifications: React.FC = () => {
  const { setCurrentScreen } = useWorkspace();

  return (
    <div className="relative w-full max-w-md mx-auto min-h-[640px] rounded-2xl shadow-2xl overflow-hidden flex flex-col justify-between p-6 select-none bg-gradient-to-b from-[#2a3844] via-[#4a5859] to-[#8c5e4a] text-white">
      {/* Background Silhouette Overlay */}
      <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay pointer-events-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80')" }} />

      {/* Top Header Time & Date */}
      <div className="relative z-10 text-center mt-6">
        <h1 className="font-sans font-light text-6xl tracking-tight text-white/90 drop-shadow-md">
          10:32
        </h1>
        <p className="font-sans font-medium text-sm text-white/80 mt-1 drop-shadow-sm">
          Sunday, 21 July
        </p>
      </div>

      {/* Notification Cards Stack */}
      <div className="relative z-10 flex flex-col gap-3 my-auto px-1">
        {/* Card 1 */}
        <div className="bg-[#ede3d2]/85 backdrop-blur-md text-[#2b2520] p-4 rounded-2xl shadow-lg border border-white/30 flex items-center justify-between transition-transform hover:scale-[1.02]">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-[#f5efe4] rounded-lg shadow-xs">
              <MedicalBadge type="cross" size="sm" />
            </div>
            <span className="font-sans font-medium text-sm">
              A realization arrived.
            </span>
          </div>
          <span className="font-sans text-xs text-[#6e6254]">10:30 AM</span>
        </div>

        {/* Card 2 */}
        <div className="bg-[#ede3d2]/85 backdrop-blur-md text-[#2b2520] p-4 rounded-2xl shadow-lg border border-white/30 flex items-center justify-between transition-transform hover:scale-[1.02]">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-[#f5efe4] rounded-lg shadow-xs">
              <MedicalBadge type="cross" size="sm" />
            </div>
            <span className="font-sans font-medium text-sm">
              You owe someone an apology.
            </span>
          </div>
          <span className="font-sans text-xs text-[#6e6254]">10:31 AM</span>
        </div>

        {/* Card 3 (Actionable) */}
        <div
          onClick={() => setCurrentScreen(8)}
          className="bg-[#efe7da] backdrop-blur-md text-[#2b2520] p-4 rounded-2xl shadow-xl border border-white/50 flex items-center justify-between cursor-pointer transition-transform hover:scale-[1.03] ring-2 ring-white/40"
        >
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-[#f5efe4] rounded-lg shadow-xs">
              <MedicalBadge type="cross" size="sm" />
            </div>
            <div>
              <span className="font-sans font-semibold text-sm block">
                You finally said it.
              </span>
              <span className="font-sans text-xs text-[#786a5a]">Tap to open</span>
            </div>
          </div>
          <span className="font-sans text-xs text-[#6e6254]">10:32 AM</span>
        </div>
      </div>

      {/* Footer Swipe Up & Soldier Silhouette */}
      <div
        onClick={() => setCurrentScreen(8)}
        className="relative z-10 flex flex-col items-center gap-1 cursor-pointer py-2 hover:opacity-90"
      >
        <ChevronUp className="w-5 h-5 text-white/80 animate-bounce" />
        <span className="font-sans text-xs font-medium tracking-wide text-white/80">
          Swipe up to open
        </span>
      </div>
    </div>
  );
};
