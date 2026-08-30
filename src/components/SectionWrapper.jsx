import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SectionWrapper = ({ 
  children, 
  id, 
  className = '', 
  delay = 0,
  duration = 0.6,
  ...props 
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Scroll reveal variants
  const variants = {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 30 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: 'easeOut'
      }
    }
  };

  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={variants}
      className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 scroll-mt-20 ${className}`}
      {...props}
    >
      {children}
    </motion.section>
  );
};

export default SectionWrapper;
