'use client';

import { motion } from 'framer-motion';

// Smooth spring configuration for high-end feel
export const luxurySpring = {
  type: 'spring',
  stiffness: 260,
  damping: 25,
  mass: 0.8,
};

export const smoothEase = [0.22, 1, 0.36, 1]; // Custom cubic-bezier for sleek feel

// Fade in on scroll / mount
export function MotionFadeIn({
  children,
  delay = 0,
  duration = 0.7,
  direction = 'up', // 'up' | 'down' | 'left' | 'right' | 'none'
  distance = 30,
  className = '',
  viewportMargin = '0px',
  once = true,
  scale = 1,
  style = {},
  ...props
}) {
  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  };

  const initialOffset = directions[direction] || {};

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: scale !== 1 ? 0.94 : 1,
        ...initialOffset,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once, margin: viewportMargin }}
      transition={{
        duration,
        delay,
        ease: smoothEase,
      }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Stagger parent container
export function MotionStaggerContainer({
  children,
  staggerChildren = 0.1,
  delayChildren = 0,
  className = '',
  viewportMargin = '0px',
  once = true,
  style = {},
  ...props
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: viewportMargin }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren,
            delayChildren,
          },
        },
      }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Stagger child item
export function MotionStaggerItem({
  children,
  className = '',
  distance = 24,
  direction = 'up',
  style = {},
  ...props
}) {
  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  };

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          scale: 0.95,
          ...(directions[direction] || { y: distance }),
        },
        visible: {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          transition: {
            duration: 0.6,
            ease: smoothEase,
          },
        },
      }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Interactive spring hover card wrapper
export function MotionHoverCard({
  children,
  className = '',
  hoverY = -6,
  hoverScale = 1.02,
  hoverGlow = false,
  style = {},
  ...props
}) {
  return (
    <motion.div
      whileHover={{
        y: hoverY,
        scale: hoverScale,
        transition: luxurySpring,
      }}
      whileTap={{
        scale: 0.98,
        transition: { duration: 0.1 },
      }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Seamless marquee for partner logos
export function MotionMarquee({
  children,
  speed = 30, // seconds per loop
  className = '',
  pauseOnHover = true,
}) {
  return (
    <div className={`motion-marquee-outer ${className}`} style={{ overflow: 'hidden', display: 'flex' }}>
      <motion.div
        className="motion-marquee-inner"
        style={{ display: 'flex', gap: '2.5rem', minWidth: 'max-content' }}
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          ease: 'linear',
          duration: speed,
          repeat: Infinity,
        }}
        whileHover={pauseOnHover ? { animationPlayState: 'paused' } : undefined}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}
