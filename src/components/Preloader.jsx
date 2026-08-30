import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Preloader = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      const timer = setTimeout(() => {
        onComplete();
      }, 800);
      return () => clearTimeout(timer);
    }

    // Step-by-step animation sequence
    const timers = [
      setTimeout(() => setStage(1), 500),   // Brackets slide in
      setTimeout(() => setStage(2), 1100),  // Slash drops
      setTimeout(() => setStage(3), 1700),  // Name slides out
      setTimeout(() => setStage(4), 2800),  // Start curtain exit
      setTimeout(() => onComplete(), 3600)  // Terminate preloader
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete, shouldReduceMotion]);

  // Reduced motion fallback
  if (shouldReduceMotion) {
    return (
      <motion.div
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-[#06060c] z-50 flex items-center justify-center"
      >
        <div className="text-2xl font-mono text-brand-primary font-bold">
          &lt;Mohammad/Minhaj Alam&gt;
        </div>
      </motion.div>
    );
  }

  // Bracket animation variants
  const leftBracketVariants = {
    hidden: { x: -60, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  const rightBracketVariants = {
    hidden: { x: 60, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  const slashVariants = {
    hidden: { y: -40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 12 } }
  };

  const textLeftVariants = {
    hidden: { width: 0, opacity: 0, marginRight: 0 },
    visible: { 
      width: 'auto', 
      opacity: 1, 
      marginRight: 6,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  const textRightVariants = {
    hidden: { width: 0, opacity: 0, marginLeft: 0 },
    visible: { 
      width: 'auto', 
      opacity: 1, 
      marginLeft: 6,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={stage >= 4 ? { y: '-100vh' } : { y: 0 }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 bg-[#06060c] z-50 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-brand-primary/5 dark:bg-brand-primary/10 filter blur-3xl -z-10 animate-pulse pointer-events-none" />

      {/* Main Animated Logo container */}
      <div className="flex items-center justify-center font-mono text-2xl sm:text-4xl md:text-5xl font-bold select-none tracking-tight">
        {/* Left Bracket < */}
        <motion.span
          variants={leftBracketVariants}
          initial="hidden"
          animate={stage >= 1 ? "visible" : "hidden"}
          className="text-brand-primary drop-shadow-[0_0_8px_rgba(130,69,236,0.5)]"
        >
          &lt;
        </motion.span>

        {/* Name: Mohammad */}
        <motion.div
          variants={textLeftVariants}
          initial="hidden"
          animate={stage >= 3 ? "visible" : "hidden"}
          className="overflow-hidden whitespace-nowrap text-white"
        >
          Mohammad
        </motion.div>

        {/* Center Slash / */}
        <motion.span
          variants={slashVariants}
          initial="hidden"
          animate={stage >= 2 ? "visible" : "hidden"}
          className="text-brand-secondary drop-shadow-[0_0_8px_rgba(30,200,200,0.5)]"
        >
          /
        </motion.span>

        {/* Name: Minhaj Alam */}
        <motion.div
          variants={textRightVariants}
          initial="hidden"
          animate={stage >= 3 ? "visible" : "hidden"}
          className="overflow-hidden whitespace-nowrap text-slate-300"
        >
          Minhaj Alam
        </motion.div>

        {/* Right Bracket > */}
        <motion.span
          variants={rightBracketVariants}
          initial="hidden"
          animate={stage >= 1 ? "visible" : "hidden"}
          className="text-brand-primary drop-shadow-[0_0_8px_rgba(130,69,236,0.5)]"
        >
          &gt;
        </motion.span>
      </div>

      {/* Glowing progress line at the bottom */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ left: '-100%' }}
          animate={{ left: '100%' }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-brand-primary to-transparent"
        />
      </div>
    </motion.div>
  );
};

export default Preloader;
