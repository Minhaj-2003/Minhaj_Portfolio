import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import { portfolioData } from '../data';

const Education = () => {
  const educationList = portfolioData.education;
  const shouldReduceMotion = useReducedMotion();

  // Animation variants for cards
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1
      }
    }
  };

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
        damping: 20 
      }
    }
  };

  return (
    <SectionWrapper id="education">
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight font-display text-slate-900 dark:text-white">
          Academic <span className="text-gradient">Education</span>
        </h2>
        <div className="h-1.5 w-16 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full" />
      </div>

      {/* Grid of Education Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
      >
        {educationList.map((edu) => (
          <motion.div 
            key={edu.id}
            variants={cardVariants}
            className="flex"
          >
            <Card 
              className="relative flex flex-col justify-between w-full p-8 border border-slate-200 dark:border-white/5 hover:border-brand-secondary/25 bg-white dark:bg-darkBg-card rounded-2xl group transition-all duration-300"
              hoverEffect={true}
            >
              <div>
                {/* Graduation Icon Badge */}
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-brand-secondary/10 text-brand-secondary mb-6 group-hover:scale-110 transition-transform duration-300">
                  <FaGraduationCap className="w-6 h-6" />
                </div>

                {/* Period / Period text */}
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  {edu.period}
                </span>

                {/* Degree Name */}
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-secondary transition-colors duration-200">
                  {edu.degree}
                </h3>

                {/* Institution Name */}
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
                  {edu.institution}
                </h4>

                {/* Description details */}
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};

export default Education;
