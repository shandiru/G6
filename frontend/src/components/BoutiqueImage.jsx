// Full-color boutique image container with 1.05x hover zoom and Midnight Ink fallback framing.
import { Scissors } from 'lucide-react';
import { useState } from 'react';
import { resolveImageUrl } from '../api/client';

export default function BoutiqueImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  fallbackTitle = 'G6 Creations Atelier',
}) {
  const [hasError, setHasError] = useState(false);
  const resolved = resolveImageUrl(src);

  if (!resolved || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#3F1D38] text-[#FBF3E8] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt || fallbackTitle}
      >
        <span className="inline-flex items-center justify-center w-9 h-9 bg-[#F0A87A] text-[#FBF3E8] mb-3">
          <Scissors className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <p className="font-display text-xl uppercase text-[#FBF3E8] leading-[0.88] tracking-tighter">
          {fallbackTitle}
        </p>
        <p className="text-[10px] uppercase tracking-widest text-[#FBF3E8]/75 mt-2">
          Awaiting studio photograph
        </p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#3F1D38]/10 ${containerClassName}`}>
      <img
        src={resolved}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out ${className}`}
      />
    </div>
  );
}
