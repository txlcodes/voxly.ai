import React from 'react';

interface AudioVisualizerProps {
  isActive: boolean;
  volume: number; // 0 to 255 typically
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isActive, volume }) => {
  // Normalize volume for cleaner animation
  const normalizedVol = Math.min(Math.max(volume / 50, 0.2), 2.0); 

  return (
    <div className="flex items-center justify-center gap-1 h-12">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-1.5 rounded-full transition-all duration-75 ${
            isActive ? 'bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.6)]' : 'bg-zinc-700'
          }`}
          style={{
            height: isActive ? `${12 + (Math.random() * 20 * normalizedVol)}px` : '4px',
            animation: isActive ? `pulse 0.5s infinite alternate ${i * 0.1}s` : 'none'
          }}
        />
      ))}
    </div>
  );
};

export default AudioVisualizer;