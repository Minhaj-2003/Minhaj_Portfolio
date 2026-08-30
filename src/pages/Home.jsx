import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaArrowRight, FaFilePdf } from 'react-icons/fa';
import Button from '../components/Button';
import SectionWrapper from '../components/SectionWrapper';
import { portfolioData } from '../data';
import ParticlesNetwork from '../components/ParticlesNetwork';

const Home = () => {
  const { name, titles, tagline, socials } = portfolioData.personalInfo;
  const shouldReduceMotion = useReducedMotion();

  // Typewriter effect state
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    if (shouldReduceMotion) {
      setCurrentText(titles[0]);
      return;
    }

    const handleType = () => {
      const currentFullText = titles[currentTitleIndex];

      if (isDeleting) {
        // Delete characters
        setCurrentText((prev) => prev.substring(0, prev.length - 1));
        setTypingSpeed(60);
      } else {
        // Add characters
        setCurrentText((prev) => currentFullText.substring(0, prev.length + 1));
        setTypingSpeed(120);
      }

      // Transition triggers
      if (!isDeleting && currentText === currentFullText) {
        setTypingSpeed(2000); // Wait at completed word
        setIsDeleting(true);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        setTypingSpeed(300); // Brief pause before typing next
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTitleIndex, titles, typingSpeed, shouldReduceMotion]);

  // Motion variants
  const elementVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: shouldReduceMotion ? 0 : i * 0.15,
        duration: 0.6,
        ease: 'easeOut'
      }
    })
  };

  return (
    <div className="relative min-h-[75vh] md:min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Animated Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-primary/20 bg-blob animate-blob-slow" />
        <div className="absolute top-[40%] -right-[10%] w-[60%] h-[60%] rounded-full bg-brand-secondary/20 bg-blob animate-blob-reverse" />
        <div className="absolute -bottom-[10%] left-[20%] w-[45%] h-[45%] rounded-full bg-brand-accent/25 bg-blob animate-blob-slow" />
      </div>

      {/* Interactive Connecting Particle Net Background */}
      <ParticlesNetwork />

      <SectionWrapper id="home" className="relative z-10 w-full flex flex-col justify-center pt-24 pb-4 md:py-20">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center justify-center">
          {/* Eyebrow Badge */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={elementVariants}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass border border-brand-primary/25 dark:border-white/10 text-brand-primary dark:text-brand-accent font-medium tracking-wider uppercase text-xs mb-6 font-display shadow-sm"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Full-Stack Software Developer
          </motion.div>

          {/* Name */}
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={elementVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-slate-900 dark:text-white font-display mb-4"
          >
            {name}
          </motion.h1>

          {/* Titles / Animated Role */}
          <motion.h2
            custom={2}
            initial="hidden"
            animate="visible"
            variants={elementVariants}
            className="text-2xl sm:text-3xl md:text-4xl font-medium text-slate-600 dark:text-slate-300 mb-6 flex items-center justify-center min-h-[1.5em]"
          >
            <span>I'm a&nbsp;</span>
            <span className="text-gradient typewriter-cursor pr-1">
              {currentText}
            </span>
          </motion.h2>

          {/* Tagline */}
          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={elementVariants}
            className="text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-8 max-w-2xl mx-auto"
          >
            {tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={elementVariants}
            className="flex flex-wrap justify-center gap-4 mb-6"
          >
            <Button href="#projects" variant="primary">
              View My Work
              <FaArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button href={portfolioData.personalInfo.resumeUrl} variant="secondary">
              Resume
              <FaFilePdf className="ml-2 w-4 h-4 text-brand-primary dark:text-brand-accent" />
            </Button>
          </motion.div>

          {/* Social icons */}
          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={elementVariants}
            className="flex items-center justify-center"
          >
            <div className="flex gap-5 mt-0">
              <motion.a
                whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.08 }}
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-full glass border border-slate-200 dark:border-white/5 hover:border-brand-primary/20 dark:hover:border-brand-primary/30 text-slate-500 hover:text-brand-primary dark:text-slate-400 dark:hover:text-brand-accent transition-all duration-300 shadow-sm"
                aria-label="GitHub Profile"
              >
                <FaGithub className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.08 }}
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-full glass border border-slate-200 dark:border-white/5 hover:border-brand-primary/20 dark:hover:border-brand-primary/30 text-slate-500 hover:text-brand-primary dark:text-slate-400 dark:hover:text-brand-accent transition-all duration-300 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.08 }}
                href={socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-full glass border border-slate-200 dark:border-white/5 hover:border-brand-primary/20 dark:hover:border-brand-primary/30 text-slate-500 hover:text-brand-primary dark:text-slate-400 dark:hover:text-brand-accent transition-all duration-300 shadow-sm"
                aria-label="WhatsApp Chat"
              >
                <FaWhatsapp className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.08 }}
                href={`mailto:${socials.email}`}
                className="p-3.5 rounded-full glass border border-slate-200 dark:border-white/5 hover:border-brand-primary/20 dark:hover:border-brand-primary/30 text-slate-500 hover:text-brand-primary dark:text-slate-400 dark:hover:text-brand-accent transition-all duration-300 shadow-sm"
                aria-label="Send Email"
              >
                <FaEnvelope className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Home;
