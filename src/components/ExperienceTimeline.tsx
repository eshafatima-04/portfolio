import { Briefcase, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPERIENCE_HISTORY } from '../data';

export default function ExperienceTimeline() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 12,
      },
    },
  };

  return (
    <section id="experience" className="py-20 bg-white dark:bg-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading block with scroll-triggered fade-up reveal */}
        <motion.div 
          id="experience-heading-block" 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span id="experience-subtitle" className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Journey
          </span>
          <h2 id="experience-title" className="font-display font-bold text-3xl md:text-4xl text-neutral-900 dark:text-white mt-4 mb-4">
            Professional Experience
          </h2>
          <p id="experience-description" className="text-neutral-500 dark:text-neutral-400">
            A history of crafting user-centered solutions in collaborative studio and corporate environments, driving product excellence.
          </p>
        </motion.div>

        <motion.div
          id="experience-timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-4xl mx-auto relative before:absolute before:left-[17px] md:before:left-1/2 before:top-2 before:bottom-2 before:w-[2px] before:bg-neutral-200 dark:before:bg-neutral-800"
        >
          {EXPERIENCE_HISTORY.map((job, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                id={`experience-node-${index}`}
                key={job.role + index}
                variants={itemVariants}
                className={`relative flex flex-col md:flex-row items-stretch mb-12 md:mb-16 last:mb-0 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Node Ring */}
                <div className="absolute left-[8px] md:left-1/2 -translate-x-[9px] md:-translate-x-1/2 top-4 w-5 h-5 rounded-full bg-emerald-500 border-[4px] border-white dark:border-neutral-900 shadow z-10" />

                {/* Left/Right Container */}
                <div className={`w-full md:w-[46%] pl-10 md:pl-0 ${isEven ? 'md:text-right md:pr-10' : 'md:text-left md:pl-10'}`}>
                  <div className="bg-neutral-50 dark:bg-neutral-950/20 p-6 md:p-8 rounded-2xl border border-neutral-100 dark:border-neutral-800/50 hover:border-emerald-500/20 dark:hover:border-emerald-500/10 hover:shadow-md transition-all duration-300">
                    {/* Time frame & Icon */}
                    <div className={`flex items-center space-x-2 text-emerald-500 mb-3 text-sm font-semibold font-mono ${
                      isEven ? 'md:justify-end' : 'md:justify-start'
                    }`}>
                      <Calendar size={14} />
                      <span>{job.period}</span>
                    </div>

                    {/* Role Title */}
                    <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white mb-1">
                      {job.role}
                    </h3>

                    {/* Company Name */}
                    <span className="inline-block text-sm font-semibold text-neutral-400 dark:text-neutral-500 mb-4">
                      {job.company}
                    </span>

                    {/* Responsibilities */}
                    <ul className={`space-y-2.5 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                      {job.responsibilities.map((resp, i) => (
                        <li
                          id={`exp-node-${index}-resp-${i}`}
                          key={i}
                          className={`flex items-start text-sm text-neutral-600 dark:text-neutral-300 ${
                            isEven ? 'md:justify-end md:flex-row-reverse' : 'md:justify-start'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2 ${
                            isEven ? 'md:ml-2.5' : 'mr-2.5'
                          }`} />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Empty block to balance grid on wide displays */}
                <div className="hidden md:block w-[46%]" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
