// Reusable, reduced-motion-aware 3D reveal for sections entering and leaving the viewport.
import { motion, useReducedMotion } from 'framer-motion';

export default function ScrollReveal({ children, delay = 0, className = '', as = 'div', ...props }) {
  const reduceMotion = useReducedMotion();
  const MotionElement = motion[as] || motion.div;

  return (
    <MotionElement
      className={className}
      {...props}
      style={props.style}
      initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -48px 0px' }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </MotionElement>
  );
}
