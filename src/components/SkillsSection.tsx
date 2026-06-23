import { Layers, Users, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data';

export default function SkillsSection() {
  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'UI Design':
        return <Layers className="text-emerald-500" size={24} />;
      case 'UX Design':
        return <Users className="text-emerald-500" size={24} />;
      case 'Tools & Platforms':
        return <Wrench className="text-emerald-500" size={24} />;
      default:
        return <Layers className="text-emerald-500" size={24} />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 12,
      },
    },
  };

  return (
    <section id="skills" className="py-20 bg-white dark:bg-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading block with scroll-triggered fade-up reveal */}
        <motion.div 
          id="skills-heading-block" 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span id="skills-subtitle" className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Expertise
          </span>
          <h2 id="skills-title" className="font-display font-bold text-3xl md:text-4xl text-neutral-900 dark:text-white mt-4 mb-4">
            Professional Skillset
          </h2>
          <p id="skills-description" className="text-neutral-500 dark:text-neutral-400">
            A balanced spectrum of user experience strategy, high-fidelity interface design, and modern production tools used to build end-to-end digital systems.
          </p>
        </motion.div>

        <motion.div
          id="skills-grid-container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {SKILL_CATEGORIES.map((category) => (
            <motion.div
              id={`skills-category-card-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
              key={category.title}
              variants={cardVariants}
              className="p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-950/20 border border-neutral-100 dark:border-neutral-800/60 hover:border-emerald-500/30 dark:hover:border-emerald-500/20 transition-all duration-300 flex flex-col group"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-800 shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {getCategoryIcon(category.title)}
                </div>
                <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills Badges and Lists */}
              <div className="space-y-4 flex-1">
                {category.skills.map((skill, skillIdx) => (
                  <div
                    id={`skill-item-${category.title.toLowerCase().replace(/\s+/g, '-')}-${skillIdx}`}
                    key={skill}
                    className="flex flex-col space-y-1.5"
                  >
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-neutral-700 dark:text-neutral-300">{skill}</span>
                      <span className="text-xs text-neutral-400 dark:text-neutral-500 font-mono">Expert</span>
                    </div>
                    {/* Visual Progress Bar */}
                    <div className="h-1.5 w-full bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: skillIdx === 0 || skillIdx === 1 ? '95%' : skillIdx === 2 || skillIdx === 3 ? '90%' : '85%' }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                        viewport={{ once: true }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
