import React from 'react';

interface MedicalBadgeProps {
  type?: 'cross' | 'caduceus' | 'stamp';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const MedicalBadge: React.FC<MedicalBadgeProps> = ({
  type = 'cross',
  size = 'md',
  className = '',
}) => {
  const sizeMap = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-20 h-20',
  };

  if (type === 'stamp') {
    return (
      <div className={`stamp-box text-xs font-bold tracking-widest uppercase border-2 border-[#bd3326] text-[#bd3326] px-2 py-0.5 rounded-sm select-none ${className}`}>
        HANDLE WITH CARE
      </div>
    );
  }

  if (type === 'caduceus') {
    return (
      <svg
        viewBox="0 0 100 100"
        className={`${sizeMap[size]} fill-current ${className}`}
        aria-hidden="true"
      >
        {/* Caduceus Emblem SVG representation */}
        <path d="M50 10 C 48 10, 46 12, 46 14 L 46 86 C 46 88, 48 90, 50 90 C 52 90, 54 88, 54 86 L 54 14 C 54 12, 52 10, 50 10 Z" />
        <circle cx="50" cy="10" r="5" />
        {/* Wings */}
        <path d="M50 22 C 35 12, 15 16, 10 30 C 25 28, 40 32, 50 38 C 60 32, 75 28, 90 30 C 85 16, 65 12, 50 22 Z" opacity="0.85" />
        {/* Entwined Snakes */}
        <path d="M50 30 Q 30 40 50 50 Q 70 60 50 70 Q 30 80 50 85" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 30 Q 70 40 50 50 Q 30 60 50 70 Q 70 80 50 85" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  // Default: Red / Solid Cross
  return (
    <div className={`flex items-center justify-center font-bold select-none ${className}`}>
      <svg
        viewBox="0 0 24 24"
        className={`${sizeMap[size]} text-[#bd3326] fill-current`}
      >
        <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7V2z" />
      </svg>
    </div>
  );
};
