import { Search, Target, Lightbulb, PenTool, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { DESIGN_PROCESS } from '../data';

export default function ProcessSection() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Search':
        return <Search className="text-emerald-500" size={24} />;
      case 'Target':
        return <Target className="text-emerald-500" size={24} />;
      case 'Lightbulb':
        return <Lightbulb className="text-emerald-500" size={24} />;
      case 'PenTool':
        return <PenTool className="text-emerald-500" size={24} />;
      case 'CheckCircle':
        return <CheckCircle className="text-emerald-500" size={24} />;
      default:
        return <Search className="text-emerald-500" size={24} />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="process" className="py-20 bg-neutral-50 dark:bg-neutral-950/40 relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div id="process-bg-accent" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 dark:bg-emerald-500/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading block with scroll-triggered fade-up reveal */}
        <motion.div 
          id="process-heading-block" 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <span id="process-subtitle" className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Methodology
          </span>
          <h2 id="process-title" className="font-display font-bold text-3xl md:text-4xl text-neutral-900 dark:text-white mt-4 mb-4">
            My Design Process
          </h2>
          <p id="process-description" className="text-neutral-500 dark:text-neutral-400">
            A structured, user-centered approach to solving complex problems and designing products that deliver meaningful experiences.
          </p>
        </motion.div>

        {/* 5-step visual roadmap */}
        <motion.div
          id="process-grid-container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-5 gap-6 relative"
        >
          {/* Timeline Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[52px] left-[5%] right-[5%] h-[2px] bg-neutral-200 dark:bg-neutral-800 z-0" />

          {DESIGN_PROCESS.map((step, index) => (
            <motion.div
              id={`process-card-${step.stepNumber}`}
              key={step.stepNumber}
              variants={cardVariants}
              className="relative z-10 flex flex-col items-center text-center bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Step indicator */}
              <div className="absolute top-4 left-4 font-mono font-bold text-xs text-neutral-300 dark:text-neutral-700">
                {step.stepNumber}
              </div>

              {/* Icon Container with active hover pulse */}
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 flex items-center justify-center mb-5 relative group-hover:scale-115 transition-transform duration-300">
                <div className="absolute inset-0 rounded-full bg-emerald-500/5 dark:bg-emerald-500/2 scale-125 animate-ping opacity-30" />
                {getIcon(step.iconName)}
              </div>

              {/* Step content */}
              <h3 className="font-display font-semibold text-lg text-neutral-900 dark:text-white mb-2.5">
                {step.title}
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {step.explanation}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
