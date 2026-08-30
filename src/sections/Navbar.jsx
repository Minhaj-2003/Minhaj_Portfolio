import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { name: 'About', target: 'about' },
  { name: 'Skills', target: 'skills' },
  { name: 'Experience', target: 'experience' },
  { name: 'Projects', target: 'projects' },
  { name: 'Education', target: 'education' }
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const shouldReduceMotion = useReducedMotion();

  // Scroll spy effect to highlight the current section in the navbar
  useEffect(() => {
    const handleScrollSpy = () => {
      const targets = navItems.map(item => item.target);
      const scrollPosition = window.scrollY + 140; // Trigger threshold

      // If at the very top (Home section), don't highlight any nav item
      const firstSection = document.getElementById(targets[0]);
      if (firstSection && scrollPosition < firstSection.offsetTop) {
        setActiveSection('');
        return;
      }

      for (const target of targets) {
        const el = document.getElementById(target);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(target);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    // Call once on mount to set initial section
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // Handle transparency transition on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile sidebar drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Smooth scroll handler with offset for sticky navbar height
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: shouldReduceMotion ? 'auto' : 'smooth'
      });

      setActiveSection(targetId);
      window.history.pushState(null, '', `#${targetId}`);
    }
  };

  const menuVariants = {
    closed: {
      x: '100%',
      transition: { type: 'spring', stiffness: 400, damping: 40 }
    },
    opened: {
      x: 0,
      transition: { type: 'spring', stiffness: 400, damping: 40 }
    }
  };

  const linkVariants = {
    closed: { opacity: 0, x: 20 },
    opened: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: shouldReduceMotion ? 0 : i * 0.05 + 0.1,
        duration: 0.3
      }
    })
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'py-4 shadow-md glass-nav border-b border-slate-200/50 dark:border-white/5' 
          : 'py-6 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo linked to Home Section */}
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, 'home')} 
              className="text-base sm:text-lg tracking-tight shrink-0 group"
            >
              <span className="font-display tracking-tight whitespace-nowrap text-base sm:text-lg select-none">
                <span className="text-brand-secondary dark:text-brand-accent transition-colors duration-300 group-hover:text-brand-primary font-mono mr-0.5 font-bold">&lt;</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold transition-colors duration-300">Mohammad</span>
                <span className="text-brand-secondary dark:text-brand-accent transition-colors duration-300 group-hover:text-brand-primary font-mono mx-0.5 font-bold">/</span>
                <span className="text-slate-900 dark:text-white font-bold transition-colors duration-300">Minhaj Alam</span>
                <span className="text-brand-secondary dark:text-brand-accent transition-colors duration-300 group-hover:text-brand-primary font-mono ml-0.5 font-bold">&gt;</span>
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <ul className="flex space-x-8">
                {navItems.map((item) => {
                  const isActive = activeSection === item.target;
                  return (
                    <li key={item.name}>
                      <a
                        href={`#${item.target}`}
                        onClick={(e) => handleNavClick(e, item.target)}
                        className={`text-base font-semibold relative py-1 transition-colors duration-200 block ${
                          isActive 
                            ? 'text-brand-primary font-semibold' 
                            : 'text-slate-600 dark:text-slate-300 hover:text-brand-primary'
                        }`}
                      >
                        {item.name}
                        {isActive && !shouldReduceMotion && (
                          <motion.div
                            layoutId="activeNavIndicator"
                            className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* Theme Switcher Button */}
              <motion.button
                onClick={toggleTheme}
                whileHover={shouldReduceMotion ? {} : { scale: 1.1, rotate: 15 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
                className="p-2.5 rounded-full glass border border-slate-200/60 dark:border-white/15 text-slate-700 dark:text-slate-200 transition-all hover:border-brand-secondary/30 hover:bg-slate-100 dark:hover:bg-white/5 shadow-sm"
                aria-label="Toggle theme mode"
              >
                <motion.div
                  key={theme}
                  initial={{ y: -6, opacity: 0, rotate: -45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? (
                    <FaSun className="w-4 h-4 text-amber-500 filter drop-shadow-[0_0_3px_rgba(245,158,11,0.5)]" />
                  ) : (
                    <FaMoon className="w-4 h-4 text-indigo-500 dark:text-indigo-400 filter drop-shadow-[0_0_3px_rgba(99,102,241,0.5)]" />
                  )}
                </motion.div>
              </motion.button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center space-x-4 md:hidden">
              <motion.button
                onClick={toggleTheme}
                whileHover={shouldReduceMotion ? {} : { scale: 1.1, rotate: 15 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
                className="p-2.5 rounded-full glass border border-slate-200/60 dark:border-white/15 text-slate-700 dark:text-slate-200 transition-all hover:border-brand-secondary/30 hover:bg-slate-100 dark:hover:bg-white/5 shadow-sm"
                aria-label="Toggle theme mode"
              >
                <motion.div
                  key={theme}
                  initial={{ y: -6, opacity: 0, rotate: -45 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? (
                    <FaSun className="w-4 h-4 text-amber-500 filter drop-shadow-[0_0_3px_rgba(245,158,11,0.5)]" />
                  ) : (
                    <FaMoon className="w-4 h-4 text-indigo-500 dark:text-indigo-400 filter drop-shadow-[0_0_3px_rgba(99,102,241,0.5)]" />
                  )}
                </motion.div>
              </motion.button>
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 rounded-xl glass text-slate-700 dark:text-slate-200"
                aria-label="Open main menu"
              >
                {isOpen ? <FaTimes className="w-4 h-4" /> : <FaBars className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />
            
            {/* Sidebar Menu Panel */}
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="opened"
              exit="closed"
              className="fixed top-0 right-0 bottom-0 w-3/4 max-w-sm glass z-50 p-6 shadow-2xl flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-lg text-slate-800 dark:text-white">Navigation</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2.5 rounded-xl glass text-slate-700 dark:text-slate-200"
                  aria-label="Close menu"
                >
                  <FaTimes className="w-4 h-4" />
                </button>
              </div>

              <ul className="flex flex-col gap-6">
                {navItems.map((item, i) => {
                  const isActive = activeSection === item.target;
                  return (
                    <motion.li 
                      key={item.name} 
                      custom={i} 
                      variants={linkVariants}
                    >
                      <a
                        href={`#${item.target}`}
                        onClick={(e) => handleNavClick(e, item.target)}
                        className={`text-lg font-semibold block py-2 transition-colors ${
                          isActive 
                            ? 'text-brand-primary' 
                            : 'text-slate-700 dark:text-slate-200 hover:text-brand-primary'
                        }`}
                      >
                        {item.name}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
