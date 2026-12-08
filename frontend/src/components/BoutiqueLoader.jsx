// 3-color Midnight Ink, Alabaster Silk, and Royal Peacock Teal loading curtain showcasing the G6 studio seal.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function BoutiqueLoader() {
  const [visible, setVisible] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      const timeout = window.setTimeout(() => setVisible(false), 220);
      return () => window.clearTimeout(timeout);
    }

    // Fallback in case autoplay is blocked or the video cannot be decoded.
    const timeout = window.setTimeout(() => setVisible(false), 12000);
    return () => window.clearTimeout(timeout);
  }, [prefersReduced]);

  const skipIntro = () => setVisible(false);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boutique-loader"
          role="dialog"
          aria-label="G6 Creations intro"
          initial={{ y: 0, opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.2 } }
              : { y: '-100%', transition: { duration: 0.7, ease: EASE } }
          }
          className="fixed inset-0 z-50 overflow-hidden bg-[#3F1D38] text-[#FBF3E8] select-none will-change-transform border-b-4 border-[#F0A87A]"
        >
          <video
            src="/assets/aistudio/new_logo.mp4"
            autoPlay
            muted
            playsInline
            onEnded={skipIntro}
            onError={skipIntro}
            aria-label="G6 Creations animated logo"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#3F1D38]/20" aria-hidden="true" />
          <button
            type="button"
            onClick={skipIntro}
            className="absolute right-5 top-5 z-10 border-2 border-[#FBF3E8] bg-[#3F1D38]/80 px-5 py-3 text-xs font-bold uppercase tracking-widest text-[#FBF3E8] transition-colors hover:bg-[#F0A87A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBF3E8]"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
