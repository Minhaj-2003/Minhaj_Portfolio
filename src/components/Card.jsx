import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Card = ({ children, className = '', hoverEffect = true, ...props }) => {
  const shouldReduceMotion = useReducedMotion();

  const cardClasses = `glass card-glow p-6 rounded-2xl transition-shadow duration-300 shadow-md hover:shadow-xl dark:shadow-black/20 ${className}`;

  const motionProps = (!shouldReduceMotion && hoverEffect)
    ? {
        whileHover: { y: -6 },
        transition: { type: 'spring', stiffness: 300, damping: 20 }
      }
    : {};

  return (
    <motion.div
      className={cardClasses}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
