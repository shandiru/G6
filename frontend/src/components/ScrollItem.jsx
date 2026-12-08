// Individual element reveal with restrained 3D depth and reduced-motion support.
import { motion, useReducedMotion } from 'framer-motion';

export default function ScrollItem({
  children,
  as = 'div',
  className = '',
  delay = 0,
  depth = 48,
  tilt = 'left',
  duration = 0.8,
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const MotionElement = motion[as] || motion.div;
  const rotateY = tilt === 'right' ? 9 : tilt === 'left' ? -9 : 0;

  return (
    <MotionElement
      {...props}
      className={className}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 30, z: -depth, rotateX: 9, rotateY, scale: 0.96 }
      }
      whileInView={{ opacity: 1, y: 0, z: 0, rotateX: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18, margin: '0px 0px -36px 0px' }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration, delay, ease: [0.22, 1, 0.36, 1] }
      }
      style={{
        ...props.style,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
      }}
    >
      {children}
    </MotionElement>
  );
}
