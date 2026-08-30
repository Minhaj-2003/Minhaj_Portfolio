import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

const Button = ({ 
  children, 
  to, 
  href, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  type = 'button',
  ...props 
}) => {
  const shouldReduceMotion = useReducedMotion();

  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary active:scale-[0.98]';
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-brand-primary to-brand-secondary hover:from-brand-primary/95 hover:to-brand-secondary/95 text-white shadow-lg shadow-brand-primary/20 focus:ring-offset-lightBg dark:focus:ring-offset-darkBg',
    secondary: 'glass text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-darkBg-card border border-slate-300 dark:border-white/10',
    outline: 'bg-transparent text-brand-primary border-2 border-brand-primary hover:bg-brand-primary hover:text-white'
  };

  const buttonClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  // Framer Motion Micro-interactions
  const motionProps = shouldReduceMotion
    ? {}
    : {
        whileHover: { scale: 1.03, y: -2 },
        whileTap: { scale: 0.98 },
        transition: { type: 'spring', stiffness: 400, damping: 15 }
      };

  const InnerContent = () => <>{children}</>;

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={buttonClasses} {...props}>
          <InnerContent />
        </Link>
      </motion.div>
    );
  }

  if (href) {
    const isAnchor = href.startsWith('#');
    return (
      <motion.div {...motionProps} className="inline-block">
        <a 
          href={href} 
          target={isAnchor ? undefined : "_blank"} 
          rel={isAnchor ? undefined : "noopener noreferrer"} 
          className={buttonClasses} 
          {...props}
        >
          <InnerContent />
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={buttonClasses}
      {...motionProps}
      {...props}
    >
      <InnerContent />
    </motion.button>
  );
};

export default Button;
