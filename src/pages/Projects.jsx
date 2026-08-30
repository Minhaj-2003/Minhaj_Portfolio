import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import { portfolioData } from '../data';
import ParticlesNetwork from '../components/ParticlesNetwork';

const Projects = () => {
  const shouldReduceMotion = useReducedMotion();
  const allProjects = portfolioData.projects;
  const filteredProjects = allProjects;

  return (
    <SectionWrapper id="projects" className="relative">
      {/* Interactive Connecting Particle Net Background */}
      <ParticlesNetwork particleCount={25} />
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight font-display text-slate-900 dark:text-white">
          My <span className="text-gradient">Projects</span>
        </h2>
        <div className="h-1.5 w-16 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full" />
      </div>



      {/* Grid of Projects */}
      <motion.div 
        layout={!shouldReduceMotion}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="flex"
            >
              <Card 
                className="flex flex-col overflow-hidden w-full p-0 border border-slate-200 dark:border-white/5 bg-white dark:bg-darkBg-card rounded-2xl group"
                hoverEffect={true}
              >
                {/* Project Image Container */}
                <a 
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative overflow-hidden h-48 w-full bg-slate-900 block"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 z-20 px-3 py-1 text-xs font-semibold text-white bg-slate-900/60 backdrop-blur-md rounded-full border border-white/10 uppercase tracking-wider">
                    {project.category}
                  </span>
                </a>

                {/* Card Details Body */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors duration-200">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {project.title}
                    </a>
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  {/* Tech stack items tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map((techItem) => (
                      <span
                        key={techItem}
                        className="px-2.5 py-0.5 text-xs font-medium bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 rounded"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionWrapper>
  );
};

export default Projects;
