// 3-color Midnight Ink, Alabaster Silk, and Royal Peacock Teal loading curtain showcasing the G6 studio seal.
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import G6Logo from './G6Logo';

const EASE = [0.22, 1, 0.36, 1];

export default function BoutiqueLoader() {
  const [visible, setVisible] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    let minElapsed = false;
    let docReady = document.readyState === 'complete';
    let dismissed = false;

    const tryDismiss = () => {
      if (!dismissed && minElapsed && docReady) {
        dismissed = true;
        setVisible(false);
      }
    };

    const minDelay = window.setTimeout(
      () => {
        minElapsed = true;
        tryDismiss();
      },
      prefersReduced ? 220 : 900
    );

    const maxSafety = window.setTimeout(() => {
      if (!dismissed) {
        dismissed = true;
        setVisible(false);
      }
    }, 1550);

    const onLoad = () => {
      docReady = true;
      tryDismiss();
    };

    if (!docReady) {
      window.addEventListener('load', onLoad, { once: true });
    }

    return () => {
      window.clearTimeout(minDelay);
      window.clearTimeout(maxSafety);
      window.removeEventListener('load', onLoad);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boutique-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading G6 Creations"
          initial={{ y: 0, opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.2 } }
              : { y: '-100%', transition: { duration: 0.7, ease: EASE } }
          }
          className="fixed inset-0 z-50 bg-[#3F1D38] text-[#FBF3E8] flex flex-col items-center justify-center px-6 select-none will-change-transform border-b-4 border-[#F0A87A]"
        >
          <div className="flex flex-col items-center text-center space-y-6 max-w-md w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <G6Logo size="lg" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
              className="inline-flex items-center gap-2 bg-[#F0A87A] text-[#FBF3E8] px-3 py-1 text-[11px] font-bold uppercase tracking-widest"
            >
              <span>PREPARING ATELIER ARCHIVE</span>
            </motion.div>

            <div className="w-56 h-[3px] bg-[#FBF3E8]/20 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: prefersReduced ? 0.2 : 0.8, ease: EASE }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-[#F0A87A]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
