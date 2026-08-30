import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { name, socials } = portfolioData.personalInfo;

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative bg-slate-50 dark:bg-darkBg-card/40 border-t border-slate-200 dark:border-white/5 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Branding & Copy */}
        <div className="text-center md:text-left">
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); scrollToTop(); }} 
            className="text-lg font-bold tracking-tight font-display bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary"
          >
            {name}
          </a>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            &copy; {new Date().getFullYear()} Portfolio. All rights reserved.
          </p>
        </div>

        {/* Center: Social Links */}
        <div className="flex space-x-5">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass hover:bg-slate-200 dark:hover:bg-darkBg text-slate-600 dark:text-slate-300 hover:text-brand-primary dark:hover:text-brand-primary transition-colors"
            aria-label="GitHub Profile"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass hover:bg-slate-200 dark:hover:bg-darkBg text-slate-600 dark:text-slate-300 hover:text-brand-primary dark:hover:text-brand-primary transition-colors"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a
            href={socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass hover:bg-slate-200 dark:hover:bg-darkBg text-slate-600 dark:text-slate-300 hover:text-brand-primary dark:hover:text-brand-primary transition-colors"
            aria-label="WhatsApp Chat"
          >
            <FaWhatsapp className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${socials.email}`}
            className="p-3 rounded-full glass hover:bg-slate-200 dark:hover:bg-darkBg text-slate-600 dark:text-slate-300 hover:text-brand-primary dark:hover:text-brand-primary transition-colors"
            aria-label="Send Email"
          >
            <FaEnvelope className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5, y: 20 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 p-4 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white hover:from-brand-primary/90 hover:to-brand-secondary/90 shadow-lg shadow-brand-primary/30 flex items-center justify-center cursor-pointer transition-shadow duration-300 hover:shadow-xl"
            aria-label="Scroll back to top"
          >
            <FaArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
