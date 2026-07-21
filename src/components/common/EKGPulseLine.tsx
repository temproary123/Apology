import React from 'react';

interface EKGPulseLineProps {
  color?: string;
  height?: number;
  animated?: boolean;
  className?: string;
}

export const EKGPulseLine: React.FC<EKGPulseLineProps> = ({
  color = '#434f3c',
  height = 36,
  animated = true,
  className = '',
}) => {
  return (
    <div className={`w-full overflow-hidden flex items-center ${className}`}>
      <svg
        viewBox="0 0 500 60"
        className="w-full h-auto max-h-12 preserve-3d"
        style={{ height }}
      >
        <path
          d="M 0,30 L 150,30 L 160,15 L 170,45 L 180,5 L 190,55 L 200,25 L 210,30 L 350,30 L 360,15 L 370,45 L 380,5 L 390,55 L 400,25 L 410,30 L 500,30"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={animated ? 'animate-ekg' : ''}
        />
      </svg>
    </div>
  );
};
