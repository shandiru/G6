// Full-width -2deg skewed marquee section styled in deep logo plum, rose gold, and warm cream.
import ScrollReveal from './ScrollReveal';

export default function MarqueeSection() {
  const rowOne =
    'BRIDAL LEHENGAS · CUSTOM SAREE BLOUSES · PERSONAL PATTERNS · HAND HEMMING · ';
  const rowTwo =
    'G6 CREATIONS · COTTON MUSLIN TRIALS · TROUSSEAU TAILORING · HERITAGE RESTITCHING · ';

  return (
    <ScrollReveal
      as="section"
      className="w-full bg-[#5C1A3D] py-10 sm:py-14 my-8 sm:my-12 -skew-y-2 overflow-hidden border-y-2 border-[#2E1622] select-none"
      aria-label="Boutique craftsmanship highlights"
    >
      <div className="flex w-max animate-marquee-left">
        <span className="font-display text-[10vw] uppercase text-[#C28A6E] leading-[0.9] tracking-[-0.04em] whitespace-nowrap pr-8">
          {rowOne}
        </span>
        <span
          className="font-display text-[10vw] uppercase text-[#C28A6E] leading-[0.9] tracking-[-0.04em] whitespace-nowrap pr-8"
          aria-hidden="true"
        >
          {rowOne}
        </span>
      </div>

      <div className="flex w-max animate-marquee-right mt-3">
        <span className="font-display text-[7.5vw] uppercase text-[#F9F0E0]/90 leading-[0.92] tracking-[-0.04em] whitespace-nowrap pr-8">
          {rowTwo}
        </span>
        <span
          className="font-display text-[7.5vw] uppercase text-[#F9F0E0]/90 leading-[0.92] tracking-[-0.04em] whitespace-nowrap pr-8"
          aria-hidden="true"
        >
          {rowTwo}
        </span>
      </div>
    </ScrollReveal>
  );
}
