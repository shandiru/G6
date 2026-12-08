// Asymmetric light-gallery split hero in Alabaster Silk (#FBF3E8), Midnight Ink (#3F1D38), and Royal Peacock Teal (#F0A87A).
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroAtelierPhoto from '../assets/samples/hero_boutique_atelier.jpg';
import DetailBadge from './DetailBadge';
import ScrollReveal from './ScrollReveal';

const EASE = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  return (
    <ScrollReveal as="section" className="relative min-h-[88vh] lg:min-h-screen w-full overflow-hidden bg-[#FBF3E8] border-b-2 border-[#3F1D38]">
      <div className="relative z-10 w-full lg:w-[42%] px-5 sm:px-8 pt-44 sm:pt-52 lg:pt-64 pb-12 lg:pb-20 flex flex-col justify-end min-h-[42vh] lg:min-h-screen">
        <span className="inline-block self-start bg-[#F0A87A] text-[#FBF3E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest mb-4">
          BESPOKE WOMEN&apos;S ATELIER
        </span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="font-display text-7xl sm:text-8xl xl:text-9xl uppercase text-[#3F1D38] tracking-tighter leading-[0.85]"
        >
          BESPOKE
          <br />
          TAILORING
          <br />
          ATELIER
        </motion.h1>

        <p className="mt-6 text-sm sm:text-base text-[#3F1D38]/85 tracking-wide leading-relaxed max-w-[340px]">
          Individual paper patterns, cotton muslin trials, and hand-finished seams shaped to your
          posture at G6 Creations.
        </p>

        <div className="mt-8">
          <Link
            to="/services"
            className="inline-block px-7 py-4 bg-[#F0A87A] text-[#FBF3E8] border-2 border-[#3F1D38] text-xs font-bold uppercase tracking-widest hover:bg-[#3F1D38] hover:text-[#FBF3E8] transition-colors"
          >
            EXPLORE TAILORING SERVICES
          </Link>
        </div>
      </div>

      <div className="relative lg:absolute lg:top-0 lg:right-0 lg:bottom-0 w-full lg:w-[65%] h-[58vh] lg:h-full overflow-hidden group border-l-2 border-[#3F1D38]">
        <img
          src={heroAtelierPhoto}
          alt="Woman wearing a bespoke deep plum blouse and woven saree inside G6 Creations studio"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-left lg:translate-x-[6%] group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <DetailBadge label="BESPOKE // SERIES 004" position="top-right" className="hidden sm:inline-block" />

        <div
          className="hidden sm:block absolute bottom-20 -left-10 -rotate-90 origin-bottom-left bg-[#F0A87A] text-[#FBF3E8] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest border-2 border-[#3F1D38] pointer-events-none select-none"
          aria-hidden="true"
        >
          COLLECTION 004 — ATELIER
        </div>
      </div>
    </ScrollReveal>
  );
}
