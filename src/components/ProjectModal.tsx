import { useState } from 'react';
import { X, Briefcase, Calendar, User, Award, CheckCircle2, Compass, Layers, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

type TabType = 'overview' | 'challenge' | 'process' | 'results';

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const tabs: { id: TabType; label: string; icon: any }[] = [
    { id: 'overview', label: 'Overview', icon: Compass },
    { id: 'challenge', label: 'The Challenge', icon: Layers },
    { id: 'process', label: 'Design Process', icon: Briefcase },
    { id: 'results', label: 'Results & Impact', icon: Award },
  ];

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        id="project-modal-content-container"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-5xl bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl border border-neutral-200/50 dark:border-neutral-800/50 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div id="project-modal-header" className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/90 dark:bg-neutral-900/90 backdrop-blur border-b border-neutral-100 dark:border-neutral-800">
          <div>
            <span id="project-modal-header-category" className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-500">
              {project.category} Project
            </span>
            <h3 id="project-modal-header-title" className="font-display font-bold text-2xl text-neutral-900 dark:text-white">
              {project.title}
            </h3>
          </div>
          <button
            id="project-modal-close-btn"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors duration-200 focus:outline-none"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Container */}
        <div id="project-modal-scrollable-body" className="overflow-y-auto flex-1">
          {/* Main Hero Image */}
          <div id="project-modal-hero-image-wrapper" className="relative h-[250px] md:h-[400px] bg-neutral-100 dark:bg-neutral-950 overflow-hidden">
            <img
              id="project-modal-hero-image"
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div id="project-modal-hero-overlay" className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6 md:p-8">
              <span id="project-modal-hero-tag" className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-sm font-medium border border-white/20">
                {project.role}
              </span>
            </div>
          </div>

          {/* Core metadata pills */}
          <div id="project-modal-metadata-grid" className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 py-6 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/20">
            <div id="project-meta-role" className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 rounded-lg">
                <User size={18} />
              </div>
              <div>
                <p className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">My Role</p>
                <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">{project.role}</p>
              </div>
            </div>
            <div id="project-meta-client" className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 rounded-lg">
                <Compass size={18} />
              </div>
              <div>
                <p className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">Client</p>
                <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">{project.client || 'Internal'}</p>
              </div>
            </div>
            <div id="project-meta-duration" className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 rounded-lg">
                <Calendar size={18} />
              </div>
              <div>
                <p className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">Timeline</p>
                <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">{project.duration}</p>
              </div>
            </div>
            <div id="project-meta-industry" className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 rounded-lg">
                <Layers size={18} />
              </div>
              <div>
                <p className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">Deliverables</p>
                <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">{project.category} App</p>
              </div>
            </div>
          </div>

          {/* Sub Tab Bar */}
          <div id="project-modal-tab-bar" className="sticky top-0 z-10 flex space-x-2 p-2 border-b border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 justify-start overflow-x-auto">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  id={`project-modal-tab-${tab.id}`}
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                  }`}
                >
                  <TabIcon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Panels */}
          <div id="project-modal-tab-panels" className="p-6 md:p-8">
            {/* OVERVIEW PANEL */}
            {activeTab === 'overview' && (
              <motion.div
                id="panel-overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                <div>
                  <h4 id="overview-about-title" className="font-display font-bold text-xl text-neutral-900 dark:text-white mb-3">About the Project</h4>
                  <p id="overview-about-content" className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-base">
                    {project.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div id="overview-responsibilities-container" className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-100 dark:border-neutral-800/50">
                    <h5 id="responsibilities-title" className="font-display font-semibold text-lg text-neutral-900 dark:text-white mb-4 flex items-center space-x-2">
                      <span className="w-1.5 h-6 bg-emerald-500 rounded-full" />
                      <span>My Responsibilities</span>
                    </h5>
                    <ul id="responsibilities-list" className="space-y-3">
                      {project.responsibilities.map((resp, i) => (
                        <li id={`resp-item-${i}`} key={i} className="flex items-start space-x-2.5 text-neutral-600 dark:text-neutral-300">
                          <Check className="text-emerald-500 shrink-0 mt-1" size={16} />
                          <span className="text-sm font-medium">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div id="overview-outcomes-container" className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-100 dark:border-neutral-800/50">
                    <h5 id="outcomes-title" className="font-display font-semibold text-lg text-neutral-900 dark:text-white mb-4 flex items-center space-x-2">
                      <span className="w-1.5 h-6 bg-emerald-500 rounded-full" />
                      <span>Key Outcomes</span>
                    </h5>
                    <ul id="outcomes-list" className="space-y-3">
                      {project.outcome.map((out, i) => (
                        <li id={`outcome-item-${i}`} key={i} className="flex items-start space-x-2.5 text-neutral-600 dark:text-neutral-300">
                          <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={18} />
                          <span className="text-sm font-medium">{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {/* CHALLENGE PANEL */}
            {activeTab === 'challenge' && (
              <motion.div
                id="panel-challenge"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h4 id="challenge-core-title" className="font-display font-bold text-xl text-neutral-900 dark:text-white mb-3">The Problem & Core Challenges</h4>
                  <p id="challenge-core-content" className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-base">
                    {project.challenge}
                  </p>
                </div>

                <div className="p-5 bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-start space-x-4">
                  <div className="p-2 bg-amber-500/10 dark:bg-amber-500/20 text-amber-500 rounded-lg shrink-0 mt-0.5">
                    <Layers size={20} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-neutral-900 dark:text-amber-400 text-sm mb-1">Critical Insight</h5>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300">
                      UX optimization was not just about making the layout clean, but about reducing cognitive loads for the user during stressful decision points (e.g., choosing medical specialists or reviewing multi-step bank details).
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* PROCESS PANEL */}
            {activeTab === 'process' && (
              <motion.div
                id="panel-process"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                <div>
                  <h4 id="process-overview-title" className="font-display font-bold text-xl text-neutral-900 dark:text-white mb-2">My Design Approach</h4>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">Following a user-centered product workflow to guide visual and functional development.</p>
                </div>

                <div id="process-timeline-container" className="space-y-8 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[2px] before:bg-neutral-200 dark:before:bg-neutral-800">
                  {project.process.map((step, idx) => (
                    <div id={`process-timeline-step-${idx}`} key={idx} className="flex items-start space-x-6 relative">
                      <div className="w-9 h-9 rounded-full bg-neutral-900 dark:bg-neutral-100 flex items-center justify-center text-sm font-bold text-white dark:text-neutral-950 z-10 shrink-0 shadow">
                        {idx + 1}
                      </div>
                      <div className="bg-neutral-50 dark:bg-neutral-950/20 p-5 rounded-2xl border border-neutral-100 dark:border-neutral-800/50 flex-1">
                        <h5 className="font-display font-semibold text-neutral-900 dark:text-white text-base mb-1">{step.step}</h5>
                        <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">{step.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* RESULTS PANEL */}
            {activeTab === 'results' && (
              <motion.div
                id="panel-results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                <div>
                  <h4 id="results-headline" className="font-display font-bold text-xl text-neutral-900 dark:text-white mb-3">Key Results & Business Impact</h4>
                  <p id="results-full-text" className="text-neutral-600 dark:text-neutral-300 leading-relaxed text-base">
                    {project.results}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 text-center">
                    <span className="block font-display font-bold text-4xl text-emerald-500 mb-1">100%</span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Usability Score</span>
                  </div>
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 text-center">
                    <span className="block font-display font-bold text-4xl text-emerald-500 mb-1">-30%</span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Completion Friction</span>
                  </div>
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 text-center">
                    <span className="block font-display font-bold text-4xl text-emerald-500 mb-1">+4.7★</span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">Average App Rating</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Footer sticky bar with prompt to close */}
        <div id="project-modal-footer" className="sticky bottom-0 bg-neutral-50 dark:bg-neutral-950 px-6 py-4 flex justify-end border-t border-neutral-100 dark:border-neutral-800">
          <button
            id="project-modal-footer-close-btn"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-sm font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors duration-200"
          >
            Close Case Study
          </button>
        </div>
      </motion.div>
    </div>
  );
}
