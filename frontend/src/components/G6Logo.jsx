// Animated G6 Creations logo used in the navbar and loading screen.
import { useState } from 'react';

const LOGO_VIDEO_SRC = '/assets/aistudio/new_logo.mp4';
const LOGO_FRAME_SRC = '/assets/aistudio/frame_021.webp';

function LogoVideo({ className }) {
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);

  return (
    <span className={`relative inline-block overflow-hidden ${className}`}>
      <img
        src={LOGO_FRAME_SRC}
        alt="G6 Creations"
        className={`block h-auto w-full object-contain ${playing && !finished ? 'invisible' : ''}`}
      />
      {!finished && (
        <video
          src={LOGO_VIDEO_SRC}
          poster={LOGO_FRAME_SRC}
          autoPlay
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setPlaying(true)}
          onEnded={() => setFinished(true)}
          onError={() => setFinished(true)}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-contain ${playing ? '' : 'invisible'}`}
        />
      )}
    </span>
  );
}

export default function G6Logo({ size = 'sm', className = '' }) {
  if (size === 'lg') {
    return (
      <div
        className={`inline-flex items-center justify-center border-2 border-[#F0A87A] bg-[#FBF3E8] p-3 select-none ${className}`}
      >
        <LogoVideo className="w-64 sm:w-80" />
      </div>
    );
  }

  return (
    <LogoVideo className={className || 'w-28 sm:w-36'} />
  );
}
