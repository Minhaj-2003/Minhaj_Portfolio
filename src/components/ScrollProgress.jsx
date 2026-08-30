import React from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  // Create a spring configuration for a smooth progress bar animation
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // If user prefers reduced motion, render a standard CSS-based scroll watcher
  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent transform-origin-left z-50"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
