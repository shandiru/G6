// Animated G6 Creations logo used in the navbar and loading screen.
const LOGO_VIDEO_SRC = '/assets/aistudio/new_logo.mp4';

function LogoVideo({ className }) {
  return (
    <video
      src={LOGO_VIDEO_SRC}
      autoPlay
      loop
      muted
      playsInline
      aria-label="G6 Creations"
      className={className}
    />
  );
}

export default function G6Logo({ size = 'sm', className = '' }) {
  if (size === 'lg') {
    return (
      <div
        className={`inline-flex items-center justify-center border-2 border-[#F0A87A] bg-[#FBF3E8] p-3 select-none ${className}`}
      >
        <LogoVideo className="w-64 sm:w-80 h-auto object-contain" />
      </div>
    );
  }

  return (
    <LogoVideo className={`h-auto object-contain ${className || 'w-28 sm:w-36'}`} />
  );
}
