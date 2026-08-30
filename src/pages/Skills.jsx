import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { portfolioData } from '../data';
import ParticlesNetwork from '../components/ParticlesNetwork';

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();
  const skillCategories = portfolioData.skills;

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 25 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        type: 'spring', 
        stiffness: 260, 
        damping: 22 
      }
    }
  };

  return (
    <SectionWrapper id="skills" className="relative">
      {/* Interactive Connecting Particle Net Background */}
      <ParticlesNetwork particleCount={25} />
      
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight font-display text-slate-900 dark:text-white">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        <div className="h-1.5 w-16 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full" />
      </div>

      {/* Grouped Skills Columns */}
      <div className="flex flex-wrap gap-6 py-6 justify-between max-w-5xl mx-auto px-4">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={catIdx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={cardVariants}
            whileHover={shouldReduceMotion ? {} : { y: -6 }}
            className="bg-white dark:bg-gray-900/60 backdrop-blur-md px-6 sm:px-10 py-8 sm:py-6 mb-8 w-full md:w-[48%] rounded-2xl border border-slate-200 dark:border-white/10 shadow-[0_0_20px_1px_rgba(130,69,236,0.1)] dark:shadow-[0_0_22px_1px_rgba(130,69,236,0.25)] transition-all duration-300 flex flex-col justify-start"
          >
            {/* Category header */}
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-gray-300 mb-6 text-center uppercase tracking-wide">
              {category.category}
            </h3>

            {/* Grid of skill elements */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
              {category.items.map((skill, skillIdx) => {
                const IconComponent = skill.icon;
                return (
                  <div 
                    key={skillIdx}
                    className="flex items-center justify-center space-x-1.5 bg-transparent border border-slate-200 dark:border-gray-700 rounded-3xl py-2 px-1 sm:px-2 text-center hover:border-brand-primary dark:hover:border-brand-accent transition-all duration-300 group"
                  >
                    <IconComponent className={`w-5 h-5 sm:w-6 sm:h-6 ${skill.color} shrink-0 group-hover:scale-110 transition-transform duration-300`} />
                    <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-gray-300 truncate">
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skills;
