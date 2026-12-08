// G6 Creations reference logo used in the navbar and loading screen.
const LOGO_SRC = '/assets/aistudio/image_9ec53dd1.png';

export default function G6Logo({ size = 'sm', className = '' }) {
  if (size === 'lg') {
    return (
      <div
        className={`inline-flex items-center justify-center border-2 border-[#F0A87A] bg-[#FBF3E8] p-3 select-none ${className}`}
      >
        <img
          src={LOGO_SRC}
          alt="G6 Creations"
          className="w-64 sm:w-80 h-auto object-contain"
        />
      </div>
    );
  }

  return (
    <img
      src={LOGO_SRC}
      alt="G6 Creations"
      className={`h-auto object-contain ${className || 'w-28 sm:w-36'}`}
    />
  );
}
