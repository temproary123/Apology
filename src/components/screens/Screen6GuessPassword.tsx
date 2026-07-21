import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { PASSWORD_SECRET, PASSWORD_HINT } from '../../data/archiveData';
import { MedicalBadge } from '../common/MedicalBadge';
import { Eye, EyeOff, Lock, CheckCircle, AlertCircle } from 'lucide-react';

export const Screen6GuessPassword: React.FC = () => {
  const { isUnlocked, setIsUnlocked, setCurrentScreen } = useWorkspace();
  const [inputVal, setInputVal] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim().toLowerCase() === PASSWORD_SECRET) {
      setIsUnlocked(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Incorrect word. Try "sorry".');
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto min-h-[640px] bg-camo-texture rounded-2xl p-6 shadow-2xl border border-[#434f3c] flex flex-col justify-center items-center overflow-hidden">
      {/* Wooden Clipboard Container */}
      <div className="relative w-full bg-parchment-texture rounded-xl p-6 border-2 border-[#8c7b64] paper-shadow flex flex-col justify-between min-h-[540px]">
        {/* Metallic Clip Top */}
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-28 h-8 bg-gradient-to-b from-gray-400 via-gray-300 to-gray-600 rounded-t-md border border-gray-500 shadow-md flex items-center justify-center">
          <div className="w-12 h-2 bg-gray-700 rounded-full" />
        </div>

        {/* Caduceus Header */}
        <div className="flex flex-col items-center mt-6">
          <MedicalBadge type="caduceus" size="md" className="text-[#3a3229]/70 mb-3" />
          
          <div className="flex items-center gap-1.5 text-xs font-typewriter font-bold tracking-widest text-[#3a3229] uppercase mb-1">
            <Lock className="w-3.5 h-3.5" />
            <span>SECURITY CHECK</span>
          </div>

          <h3 className="font-serif text-lg font-semibold text-[#2c241d] text-center mt-3">
            What's the one word<br />I should've said earlier?
          </h3>
          <div className="text-xs text-[#8c7b64] tracking-widest mt-1">★ ★ ★</div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleUnlock} className="my-6 space-y-4">
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type your answer"
              className="w-full py-3.5 px-4 pr-10 rounded-lg bg-[#efe7da] border border-[#c6b296] text-[#2c241d] placeholder-[#8c7b64] font-typewriter text-sm focus:outline-none focus:ring-2 focus:ring-[#525c48] shadow-inner"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#736553] hover:text-[#2c241d]"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {errorMsg && (
            <div className="flex items-center gap-1.5 text-xs text-rose-700 font-sans">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {isUnlocked && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-800 font-sans font-medium bg-emerald-100/70 p-2 rounded border border-emerald-300">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Access Granted! Password "sorry" unlocked.</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-lg bg-[#47523f] text-[#efe7da] font-sans font-bold text-sm tracking-wider uppercase hover:bg-[#394234] transition-all shadow-md active:scale-[0.99]"
          >
            {isUnlocked ? 'UNLOCKED ✔' : 'UNLOCK'}
          </button>
        </form>

        {/* Hint Link & Footer */}
        <div className="text-center">
          <button
            onClick={() => setShowHint(!showHint)}
            className="text-xs font-sans text-[#736553] underline underline-offset-2 hover:text-[#2c241d]"
          >
            I forgot
          </button>
          {showHint && (
            <p className="text-xs font-typewriter text-[#8f2117] mt-2 italic">
              {PASSWORD_HINT} (Hint: "sorry")
            </p>
          )}

          <div className="mt-4 pt-3 border-t border-[#d7c2a1] flex justify-end">
            <button
              onClick={() => setCurrentScreen(7)}
              className="text-xs font-medium text-[#47523f] hover:underline"
            >
              Notifications &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
