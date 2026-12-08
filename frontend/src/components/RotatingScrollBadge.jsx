// Rotating 144px circular Space Mono scroll indicator styled in G6 logo plum and rose gold.
import { ArrowDown } from 'lucide-react';

export default function RotatingScrollBadge({ href = '#about' }) {
  return (
    <a
      href={href}
      aria-label="Scroll down to About section"
      className="relative w-36 h-36 inline-flex items-center justify-center group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C1A3D]"
    >
      <svg
        viewBox="0 0 144 144"
        width="144"
        height="144"
        className="w-full h-full animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path
            id="scrollCirclePath"
            d="M 72, 72 m -54, 0 a 54,54 0 1,1 108,0 a 54,54 0 1,1 -108,0"
          />
        </defs>
        <text
          fill="#5C1A3D"
          fontFamily="'Space Mono', monospace"
          fontSize="9"
          fontWeight="700"
          letterSpacing="2.4"
        >
          <textPath href="#scrollCirclePath" startOffset="0%">
            SCROLL DOWN • SCROLL DOWN • SCROLL DOWN •
          </textPath>
        </text>
      </svg>

      <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="w-14 h-14 border-2 border-[#5C1A3D] bg-[#F9F0E0] text-[#5C1A3D] flex items-center justify-center group-hover:bg-[#5C1A3D] group-hover:text-[#C28A6E] transition-colors">
          <ArrowDown className="w-6 h-6" strokeWidth={2.5} aria-hidden="true" />
        </span>
      </span>
    </a>
  );
}
