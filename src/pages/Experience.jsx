import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import { portfolioData } from '../data';

const Experience = () => {
  const experiences = portfolioData.experience;
  const shouldReduceMotion = useReducedMotion();

  // Animation configurations for left and right sliding elements
  const leftSlideVariants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : -40 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15, duration: 0.6 }
    }
  };

  const rightSlideVariants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : 40 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15, duration: 0.6 }
    }
  };

  return (
    <SectionWrapper id="experience">
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight font-display text-slate-900 dark:text-white">
          Work <span className="text-gradient">Experience</span>
        </h2>
        <div className="h-1.5 w-16 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full" />
      </div>

      {/* Vertical Timeline Structure */}
      <div className="relative max-w-5xl mx-auto">
        {/* Central Vertical Line (Desktop: centered, Mobile: left-aligned at 20px) */}
        <div className="absolute left-[20px] md:left-1/2 top-2 bottom-2 w-[3px] bg-slate-200 dark:bg-white/10 md:-translate-x-1/2 rounded-full" />

        {/* Timeline Items */}
        <div className="space-y-12">
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            const Icon = FaBriefcase;
            const slideVariants = isEven ? leftSlideVariants : rightSlideVariants;

            return (
              <div 
                key={exp.id} 
                className="relative flex flex-col md:flex-row items-start md:items-center justify-between"
              >
                {/* Node Icon Circle (Desktop: centered, Mobile: positioned absolute at left-20px) */}
                <div className="absolute left-0 md:left-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white flex items-center justify-center z-10 md:-translate-x-1/2 shadow-lg shadow-brand-primary/20">
                  <Icon className="w-4 h-4" />
                </div>

                {/* Timeline Card Content */}
                {/* Left side card wrapper for even items, offset or empty div on opposite side */}
                <div className="w-full md:w-[45%] pl-12 md:pl-0 flex flex-col items-stretch">
                  {isEven ? (
                    <motion.div
                      variants={slideVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-100px' }}
                    >
                      <Card className="hover:border-brand-primary/20 bg-white dark:bg-darkBg-card" hoverEffect={true}>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-primary/10 text-brand-primary dark:text-brand-accent dark:bg-brand-primary/20 mb-3">
                          {exp.period}
                        </span>
                        <h3 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100">
                          {exp.role}
                        </h3>
                        <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className="text-slate-800 dark:text-slate-200 font-bold">{exp.company}</span>
                          {exp.location && (
                            <>
                              <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
                              <span className="text-slate-400 dark:text-slate-500 text-xs sm:text-sm font-medium">{exp.location}</span>
                            </>
                          )}
                        </h4>
                        {Array.isArray(exp.description) ? (
                          <ul className="text-sm text-slate-600 dark:text-slate-300 mt-4 space-y-2 text-left pl-1">
                            {exp.description.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2">
                                <span className="text-brand-primary dark:text-brand-accent mt-1.5 shrink-0 text-[6px]">●</span>
                                <span className="leading-relaxed">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                            {exp.description}
                          </p>
                        )}
                      </Card>
                    </motion.div>
                  ) : (
                    // Spacer on desktop for odd elements
                    <div className="hidden md:block" />
                  )}
                </div>

                {/* Right side card wrapper for odd items */}
                <div className="w-full md:w-[45%] pl-12 md:pl-0 flex flex-col items-stretch mt-4 md:mt-0">
                  {!isEven ? (
                    <motion.div
                      variants={slideVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-100px' }}
                    >
                      <Card className="hover:border-brand-secondary/20 bg-white dark:bg-darkBg-card" hoverEffect={true}>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-secondary/10 text-brand-secondary dark:text-brand-accent dark:bg-brand-secondary/20 mb-3">
                          {exp.period}
                        </span>
                        <h3 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100">
                          {exp.role}
                        </h3>
                        <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className="text-slate-800 dark:text-slate-200 font-bold">{exp.company}</span>
                          {exp.location && (
                            <>
                              <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
                              <span className="text-slate-400 dark:text-slate-500 text-xs sm:text-sm font-medium">{exp.location}</span>
                            </>
                          )}
                        </h4>
                        {Array.isArray(exp.description) ? (
                          <ul className="text-sm text-slate-600 dark:text-slate-300 mt-4 space-y-2 text-left pl-1">
                            {exp.description.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2">
                                <span className="text-brand-primary dark:text-brand-accent mt-1.5 shrink-0 text-[6px]">●</span>
                                <span className="leading-relaxed">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                            {exp.description}
                          </p>
                        )}
                      </Card>
                    </motion.div>
                  ) : (
                    // Spacer on desktop for even elements
                    <div className="hidden md:block" />
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Experience;
