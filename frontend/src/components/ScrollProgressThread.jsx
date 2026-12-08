// Animated vertical progress thread tracking scroll depth along the right edge.
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressThread() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 right-0 bottom-0 w-[3px] z-50 pointer-events-none" aria-hidden="true">
      <motion.div className="w-full h-full bg-[#F0A87A] origin-top" style={{ scaleY }} />
    </div>
  );
}
