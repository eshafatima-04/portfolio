import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';

export default function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  // Autoplay functionality every 6 seconds
  useEffect(() => {
    const interval = setInterval(handleNext, 6000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  return (
    <section id="testimonials" className="py-20 bg-neutral-50 dark:bg-neutral-950/40 relative overflow-hidden">
      {/* Background radial accent */}
      <div id="testimonials-radial-light" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 dark:bg-emerald-500/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Heading block with scroll-triggered fade-up reveal */}
        <motion.div 
          id="testimonials-heading-block" 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <span id="testimonials-subtitle" className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
            Client Feedback
          </span>
          <h2 id="testimonials-title" className="font-display font-bold text-3xl md:text-4xl text-neutral-900 dark:text-white mt-4">
            What Clients Say
          </h2>
        </motion.div>

        {/* Testimonial slider card with scroll-triggered fade-up reveal */}
        <motion.div 
          id="testimonials-card" 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative bg-white dark:bg-neutral-900 rounded-3xl p-8 md:p-14 border border-neutral-100 dark:border-neutral-800 shadow-lg overflow-hidden"
        >
          {/* Large decorative quotation mark */}
          <div className="absolute top-8 right-8 text-neutral-100 dark:text-neutral-800/60 pointer-events-none">
            <Quote size={80} strokeWidth={1} />
          </div>

          <div className="relative min-h-[220px] md:min-h-[160px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                id={`testimonial-slide-${activeIndex}`}
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Quote Text */}
                <p className="font-display text-lg md:text-2xl text-neutral-800 dark:text-neutral-200 leading-relaxed italic">
                  "{TESTIMONIALS[activeIndex].quote}"
                </p>

                {/* Client Metadata */}
                <div className="flex items-center space-x-4 pt-4">
                  <img
                    id={`testimonial-avatar-${activeIndex}`}
                    src={TESTIMONIALS[activeIndex].avatarUrl}
                    alt={TESTIMONIALS[activeIndex].author}
                    className="w-12 h-12 rounded-full object-cover border border-neutral-200 dark:border-neutral-700"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white text-base">
                      {TESTIMONIALS[activeIndex].author}
                    </h4>
                    <p className="text-sm text-neutral-400 dark:text-neutral-500 font-medium">
                      {TESTIMONIALS[activeIndex].role} &middot;{' '}
                      <span className="text-emerald-500">{TESTIMONIALS[activeIndex].company}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div id="testimonials-controls" className="flex justify-between items-center mt-8 pt-6 border-t border-neutral-100 dark:border-neutral-800/80">
            {/* Slide Dots Indicator */}
            <div className="flex space-x-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  id={`testimonial-dot-${idx}`}
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                    idx === activeIndex ? 'w-6 bg-emerald-500' : 'w-2 bg-neutral-200 dark:bg-neutral-800'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Previous/Next Arrows */}
            <div className="flex space-x-3">
              <button
                id="testimonial-prev-btn"
                onClick={handlePrev}
                className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white transition-all duration-200 focus:outline-none"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                id="testimonial-next-btn"
                onClick={handleNext}
                className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white transition-all duration-200 focus:outline-none"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
