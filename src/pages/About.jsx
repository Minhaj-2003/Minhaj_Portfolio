import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import Button from '../components/Button';
import { portfolioData } from '../data';


const About = () => {
  const { bio, profileImage } = portfolioData.about;
  const { resumeUrl } = portfolioData.personalInfo;
  const shouldReduceMotion = useReducedMotion();

  // Floating decoration animation
  const decoVariants = {
    animate: {
      y: [0, -10, 0],
      rotate: [0, 5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };

  return (
    <SectionWrapper id="about">
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight font-display text-slate-900 dark:text-white">
          About <span className="text-gradient">Me</span>
        </h2>
        <div className="h-1.5 w-16 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Profile Image Column (Left on Large, Top on Mobile) */}
        <div className="lg:col-span-5 flex justify-center relative">
          {/* Animated Blob Background for Image */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-brand-secondary/10 dark:from-brand-primary/20 dark:to-brand-secondary/20 rounded-3xl filter blur-xl scale-95" />

          {/* Decorative frame shifting container */}
          <motion.div
            className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-darkBg-card z-10 group"
            whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
          >
            {/* Visual shine overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
            <img
              src={profileImage}
              alt="Alex Carter's Portrait"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </motion.div>

          {/* Decorative floating dots pattern */}
          {!shouldReduceMotion && (
            <motion.div
              variants={decoVariants}
              animate="animate"
              className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-tr from-brand-primary to-brand-accent rounded-full opacity-20 filter blur-md -z-10"
            />
          )}
        </div>

        {/* Biography & Text Details (Right on Large) */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
            Building scalable web experiences with creativity & precision
          </h3>
          
          <div className="space-y-4 text-slate-600 dark:text-slate-300">
            {bio.map((paragraph, idx) => (
              <p key={idx} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 flex gap-4">
            <Button href="#contact" variant="primary">
              Contact Me
            </Button>
            <Button href={resumeUrl} variant="secondary">
              <svg className="w-4 h-4 mr-2 text-brand-primary dark:text-brand-accent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Resume
            </Button>
          </div>
        </div>
      </div>

    </SectionWrapper>
  );
};

export default About;
