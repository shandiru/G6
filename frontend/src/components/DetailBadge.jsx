// Sharp-cornered Royal Peacock Teal & Alabaster Silk spec badge overlaid on atelier and garment images.
export default function DetailBadge({ label, position = 'top-right', className = '' }) {
  const posClass =
    position === 'bottom-left' ? 'bottom-3 left-3' : 'top-3 right-3';

  return (
    <span
      className={`absolute ${posClass} z-10 bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider border border-[#3F1D38] pointer-events-none select-none ${className}`}
    >
      {label}
    </span>
  );
}
