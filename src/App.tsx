import { useState, useEffect } from 'react';
import { ArrowDown, Layers, Smartphone, Monitor, ChevronRight, Sparkles, MapPin, Briefcase, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import ProjectModal from './components/ProjectModal';
import ProcessSection from './components/ProcessSection';
import SkillsSection from './components/SkillsSection';
import ExperienceTimeline from './components/ExperienceTimeline';
import TestimonialSlider from './components/TestimonialSlider';
import ContactForm from './components/ContactForm';
import ToolSlider from './components/ToolSlider';
import { PROJECTS, PERSONAL_INFO } from './data';
import { Project } from './types';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('theme');
        if (stored) return stored === 'dark';
      } catch (e) {
        console.warn('LocalStorage access is restricted in this environment:', e);
      }
    }
    return true; // Default to dark mode
  });

  const [activeSection, setActiveSection] = useState('hero');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Mobile' | 'Web' | 'Dashboard'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Apply dark mode styling to document root
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      try {
        localStorage.setItem('theme', 'dark');
      } catch (e) {
        console.warn('Failed to save dark mode setting:', e);
      }
    } else {
      document.documentElement.classList.remove('dark');
      try {
        localStorage.setItem('theme', 'light');
      } catch (e) {
        console.warn('Failed to save light mode setting:', e);
      }
    }
  }, [isDarkMode]);

  // Track active section during scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'work', 'process', 'experience', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      if (window.scrollY < 100) {
        setActiveSection('hero');
        return;
      }

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(project => project.category === selectedCategory);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - 80;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 transition-colors duration-300 antialiased font-sans">
      
      {/* Header component */}
      <Header
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        activeSection={activeSection}
      />

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-emerald-500/[0.03] via-transparent to-transparent"
      >
        {/* Soft Background Accents */}
        <div id="hero-bg-accent-left" className="absolute top-1/4 left-0 w-96 h-96 bg-emerald-400/5 dark:bg-emerald-500/2 rounded-full blur-[80px] pointer-events-none" />
        <div id="hero-bg-accent-right" className="absolute bottom-1/4 right-0 w-96 h-96 bg-teal-400/5 dark:bg-teal-500/2 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero text details */}
          <div id="hero-text-container" className="lg:col-span-7 space-y-8 text-left">
            <div id="hero-tagline-badge" className="inline-flex items-center space-x-2 bg-emerald-500/10 dark:bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 px-4 py-2 rounded-full border border-emerald-500/20 shadow-sm">
              <Sparkles size={16} />
              <span className="text-xs font-semibold uppercase tracking-wider font-mono">Available for new opportunities</span>
            </div>
            
            <h1 id="hero-title" className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-neutral-900 dark:text-white leading-[1.1] tracking-tight">
              Hi, I'm Fatima — <br />
              <span className="text-emerald-500">UI/UX Designer</span> Creating Meaningful Digital Experiences
            </h1>
            
            <p id="hero-subtitle" className="text-neutral-500 dark:text-neutral-400 text-lg md:text-xl leading-relaxed max-w-2xl font-light">
              I design intuitive, user-centered interfaces that transform complex problems into simple and engaging experiences.
            </p>

            {/* Call To Actions */}
            <div id="hero-ctas" className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-view-work-btn"
                onClick={() => scrollToSection('work')}
                className="px-8 py-4 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-semibold rounded-xl hover:bg-neutral-800 dark:hover:bg-neutral-100 shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer focus:outline-none"
              >
                <span>View My Work</span>
                <ChevronRight size={18} />
              </button>
              <button
                id="hero-contact-btn"
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 font-semibold rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-850 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer focus:outline-none"
              >
                <span>Contact Me</span>
              </button>
            </div>

            {/* Highlighted Micro Metrics */}
            <div id="hero-metrics" className="grid grid-cols-3 gap-6 pt-8 border-t border-neutral-100 dark:border-neutral-800/80 max-w-md">
              <div>
                <span className="block font-display font-bold text-2xl md:text-3xl text-neutral-900 dark:text-white">01+</span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">Years Experience</span>
              </div>
              <div>
                <span className="block font-display font-bold text-2xl md:text-3xl text-neutral-900 dark:text-white">15+</span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">UI Systems Built</span>
              </div>
              <div>
                <span className="block font-display font-bold text-2xl md:text-3xl text-neutral-900 dark:text-white">99%</span>
                <span className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">Client Rating</span>
              </div>
            </div>
          </div>

          {/* Hero Profile Mockup Image replaced with elegant suspended Freelancer badge */}
          <div id="hero-avatar-container" className="lg:col-span-5 flex flex-col justify-center items-center relative min-h-[380px] md:min-h-[440px] w-full">
            {/* Ambient background ring glow */}
            <div className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] bg-gradient-to-tr from-emerald-500/20 to-teal-500/10 rounded-full blur-[60px] scale-90 pointer-events-none animate-pulse" />
            
            {/* Elegant Hanging Rope / Wave Line */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg className="w-[320px] h-[320px] md:w-[420px] md:h-[420px] text-neutral-300 dark:text-neutral-800" viewBox="0 0 100 100" fill="none">
                {/* Rope anchors at top-left and top-right of the container space */}
                <path 
                  d="M 5,20 C 30,85 70,85 95,20" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeDasharray="4 3" 
                  strokeLinecap="round" 
                  className="opacity-85 dark:opacity-60"
                />
                {/* Tiny metallic anchor hooks at the top */}
                <circle cx="5" cy="20" r="2.5" className="fill-neutral-400 dark:fill-neutral-600" />
                <circle cx="95" cy="20" r="2.5" className="fill-neutral-400 dark:fill-neutral-600" />
                {/* Small attachment ring hanging from the middle (half of the rope) */}
                <circle cx="50" cy="68.5" r="3" stroke="currentColor" strokeWidth="1.5" className="fill-neutral-50 dark:fill-neutral-900" />
              </svg>
            </div>

            {/* Suspended Animated Freelancer Badge (positioned at the middle/"half" of the rope) */}
            <motion.div
              id="hero-freelancer-badge"
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ 
                opacity: 1, 
                y: [-2, 4, -2],
                rotate: [-2, 2, -2]
              }}
              transition={{
                opacity: { duration: 0.5 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }}
              whileHover={{ 
                scale: 1.08,
                rotate: 0,
                transition: { type: "spring", stiffness: 400, damping: 15 }
              }}
              className="relative z-10 cursor-pointer bg-white/75 dark:bg-neutral-900/80 backdrop-blur-md border border-neutral-200/80 dark:border-neutral-800 p-6 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:border-emerald-500/40 dark:hover:border-emerald-400/40 w-72 md:w-80 group transition-all"
            >
              {/* Top suspension chain connector */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-1.5 h-4 bg-neutral-300 dark:bg-neutral-700 rounded-full border border-neutral-200 dark:border-neutral-800" />
              
              {/* Inner card content */}
              <div className="flex flex-col items-center text-center space-y-4">
                
                {/* Animated holographic badge icon container */}
                <div className="relative flex items-center justify-center p-4 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-2xl w-16 h-16 border border-emerald-500/20 group-hover:bg-emerald-500/15 dark:group-hover:bg-emerald-500/10 transition-colors duration-300">
                  {/* Beacon pulse animation */}
                  <span className="absolute top-2 right-2 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                  </span>
                  
                  {/* Glowing center circle */}
                  <Award className="w-8 h-8 text-emerald-500 group-hover:scale-110 transition-transform duration-300" />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-emerald-500 dark:text-emerald-400 font-mono tracking-widest font-bold uppercase block">
                    STATUS: ACTIVE
                  </span>
                  <h3 className="font-display font-extrabold text-2xl text-neutral-950 dark:text-white tracking-wide">
                    Freelancer
                  </h3>
                  <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium">
                    Available for UI/UX & Product Design Contracts Worldwide
                  </p>
                </div>

                {/* Micro tech metrics / visual design elements */}
                <div className="flex items-center justify-between w-full pt-3 border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-mono text-neutral-400 dark:text-neutral-500">
                  <span>HRLY / FIX RATE</span>
                  <span className="text-emerald-500 font-bold">READY TO START</span>
                </div>

              </div>
            </motion.div>

          </div>

        </div>

        {/* Scroll anchor arrow */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block">
          <button
            onClick={() => scrollToSection('about')}
            className="p-3 bg-white dark:bg-neutral-900 rounded-full border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-all cursor-pointer focus:outline-none"
            aria-label="Scroll to about"
          >
            <ArrowDown size={18} className="animate-bounce" />
          </button>
        </div>
      </section>

      {/* Tool Logos Infinite Slider */}
      <ToolSlider />

      {/* About Me Section */}
      <section id="about" className="py-20 bg-white dark:bg-neutral-900 relative border-t border-neutral-100 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual meta stats column with scroll-triggered sliding-in reveal */}
            <motion.div 
              id="about-visual-column" 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-5 space-y-6"
            >
              <div id="about-info-card" className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-950/20 border border-neutral-100 dark:border-neutral-800/80 space-y-6">
                <div className="space-y-4">
                  <h4 className="font-display font-bold text-xl text-neutral-900 dark:text-white">Fatima's Profile</h4>
                  <div className="h-[2px] w-12 bg-emerald-500 rounded-full" />
                </div>
                
                <div className="space-y-4 text-sm font-medium">
                  {/* Meta 1 */}
                  <div id="about-meta-experience" className="flex items-center space-x-3 text-neutral-700 dark:text-neutral-300">
                    <Award className="text-emerald-500 shrink-0" size={18} />
                    <div>
                      <p className="text-xs text-neutral-400 dark:text-neutral-500 font-semibold font-mono">EXPERIENCE</p>
                      <p className="font-semibold text-neutral-800 dark:text-neutral-200">{PERSONAL_INFO.experienceYears} of Experience</p>
                    </div>
                  </div>

                  {/* Meta 2 */}
                  <div id="about-meta-location" className="flex items-center space-x-3 text-neutral-700 dark:text-neutral-300">
                    <MapPin className="text-emerald-500 shrink-0" size={18} />
                    <div>
                      <p className="text-xs text-neutral-400 dark:text-neutral-500 font-semibold font-mono">LOCATION</p>
                      <p className="font-semibold text-neutral-800 dark:text-neutral-200">{PERSONAL_INFO.location}</p>
                    </div>
                  </div>

                  {/* Meta 3 */}
                  <div id="about-meta-status" className="flex items-center space-x-3 text-neutral-700 dark:text-neutral-300">
                    <Briefcase className="text-emerald-500 shrink-0" size={18} />
                    <div>
                      <p className="text-xs text-neutral-400 dark:text-neutral-500 font-semibold font-mono">AVAILABILITY</p>
                      <p className="font-semibold text-neutral-800 dark:text-neutral-200">{PERSONAL_INFO.availability}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Text description column with scroll-triggered sliding-in reveal */}
            <motion.div 
              id="about-text-column" 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              <span id="about-badge" className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
                My Biography
              </span>
              <h2 id="about-title" className="font-display font-bold text-3xl md:text-4xl text-neutral-900 dark:text-white mt-2">
                About Fatima
              </h2>
              <p id="about-content" className="text-neutral-600 dark:text-neutral-300 text-lg leading-relaxed font-light">
                {PERSONAL_INFO.about}
              </p>
              
              <div id="about-sub-content" className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-white text-base mb-2">User Research Driven</h4>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    I believe great interfaces are born from deep empathetic listening, surveys, and thorough behavioral analytics mapping.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-white text-base mb-2">Scalable Systems</h4>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    I build robust typography systems, auto-layout guidelines, component token libraries, and responsive grid layouts.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Skills Section component */}
      <SkillsSection />

      {/* Featured Projects (Work) Section */}
      <section id="work" className="py-20 bg-neutral-50 dark:bg-neutral-950/40 relative">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Work Heading with scroll-triggered fade-up reveal */}
          <motion.div 
            id="work-heading-block" 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12"
          >
            <div className="max-w-xl text-left">
              <span id="work-badge" className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
                Featured Work
              </span>
              <h2 id="work-title" className="font-display font-bold text-3xl md:text-4xl text-neutral-900 dark:text-white mt-4 mb-3">
                Design Case Studies
              </h2>
              <p id="work-description" className="text-neutral-500 dark:text-neutral-400 text-sm">
                Explore comprehensive design solutions demonstrating end-to-end interface execution, research insights, and metrics.
              </p>
            </div>

            {/* Filter Buttons */}
            <div id="work-filter-bar" className="flex flex-wrap items-center gap-2 mt-6 md:mt-0 bg-white dark:bg-neutral-900 p-1.5 rounded-2xl border border-neutral-100 dark:border-neutral-800 shadow-sm overflow-x-auto">
              {(['All', 'Mobile', 'Web', 'Dashboard'] as const).map((cat) => (
                <button
                  id={`work-filter-btn-${cat.toLowerCase()}`}
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 focus:outline-none select-none cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Grid Layout of Project Cards with scroll-triggered reveal */}
          <motion.div
            id="work-grid"
            layout
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  id={`project-card-${project.id}`}
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-100 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:border-emerald-500/20 dark:hover:border-emerald-500/10 transition-all duration-300 flex flex-col"
                >
                  {/* Image frame */}
                  <div id={`project-card-image-wrapper-${project.id}`} className="relative h-[220px] md:h-[280px] bg-neutral-100 dark:bg-neutral-950 overflow-hidden">
                    <img
                      id={`project-card-image-${project.id}`}
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient shadow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Floating pill indicators */}
                    <div className="absolute top-4 left-4 flex space-x-2">
                      <span className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-neutral-900/95 text-neutral-800 dark:text-neutral-200 text-xs font-semibold shadow-sm backdrop-blur-sm">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Text Details */}
                  <div id={`project-card-details-${project.id}`} className="p-8 text-left flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-500">
                        {project.role}
                      </span>
                      <h3 className="font-display font-bold text-2xl text-neutral-900 dark:text-white leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-neutral-100 dark:border-neutral-800/80 mt-6 flex items-center justify-between text-neutral-900 dark:text-white">
                      <span className="text-xs font-semibold text-neutral-400 dark:text-neutral-500">
                        {project.client || 'Personal Project'}
                      </span>
                      <div className="flex items-center space-x-1.5 font-semibold text-sm group-hover:text-emerald-500 transition-colors">
                        <span>Read Case Study</span>
                        <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* Design Process Section component */}
      <ProcessSection />

      {/* Experience timeline section component */}
      <ExperienceTimeline />

      {/* Testimonials slider component */}
      <TestimonialSlider />

      {/* Contact Section form wrapper component */}
      <ContactForm />

      {/* Footer Section */}
      <footer id="footer" className="py-12 bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-200/50 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo brand */}
          <div id="footer-logo-brand">
            <a
              id="footer-logo"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display font-bold text-xl tracking-tight text-neutral-900 dark:text-white"
            >
              Fatima<span className="text-emerald-500">.</span>
            </a>
          </div>

          {/* Legal Rights text */}
          <p id="footer-copyright" className="text-sm text-neutral-400 dark:text-neutral-500 font-medium">
            &copy; 2026 Fatima. All Rights Reserved.
          </p>

          {/* Quick links to profiles */}
          <div id="footer-social-panel" className="flex items-center space-x-6 text-sm font-medium text-neutral-500">
            <a
              id="footer-link-linkedin"
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>

        </div>
      </footer>

      {/* Case Study Modal Dialog */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
