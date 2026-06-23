import React, { useState, FormEvent } from 'react';
import { Mail, Linkedin, Globe, Send, Copy, Check, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', details: '' });
  const [formErrors, setFormErrors] = useState({ name: '', email: '', details: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const validateForm = () => {
    let valid = true;
    const errors = { name: '', email: '', details: '' };

    if (!formData.name.trim()) {
      errors.name = 'Please enter your name.';
      valid = false;
    }
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email.';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
      valid = false;
    }
    if (!formData.details.trim()) {
      errors.details = 'Please tell me a little bit about your project details.';
      valid = false;
    }

    setFormErrors(errors);
    return valid;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate an API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', details: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column - Contact Intro, Email copy and Socials with scroll-triggered sliding-in reveal */}
          <motion.div 
            id="contact-info-column" 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col justify-between space-y-10"
          >
            <div className="space-y-6">
              <span id="contact-badge" className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
                Get In Touch
              </span>
              <h2 id="contact-title" className="font-display font-bold text-3xl md:text-5xl text-neutral-900 dark:text-white leading-tight">
                Let's Create Something Amazing Together
              </h2>
              <p id="contact-paragraph" className="text-neutral-500 dark:text-neutral-400 text-base leading-relaxed">
                Have an exciting project, a role opening, or just want to discuss modern UX principles? Reach out via the form, or copy my official email address below. I would love to connect.
              </p>
            </div>

            {/* Premium Email Copy Widget */}
            <div id="contact-email-widget" className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-950/20 border border-neutral-100 dark:border-neutral-800/80 space-y-3">
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Official Email</span>
              <div className="flex items-center justify-between space-x-2 bg-white dark:bg-neutral-900 px-4 py-3 rounded-xl border border-neutral-100 dark:border-neutral-800">
                <span className="text-neutral-800 dark:text-neutral-200 font-mono text-sm font-semibold truncate select-all">
                  {PERSONAL_INFO.email}
                </span>
                <button
                  id="contact-copy-email-btn"
                  onClick={handleCopyEmail}
                  className="p-2 bg-neutral-50 dark:bg-neutral-950 text-neutral-500 hover:text-neutral-900 dark:hover:text-white rounded-lg border border-neutral-100 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all focus:outline-none flex items-center justify-center relative"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="text-emerald-500" size={16} /> : <Copy size={16} />}
                </button>
              </div>
              <AnimatePresence>
                {copied && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-emerald-500 font-medium"
                  >
                    Email copied successfully!
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Social Links Panel */}
            <div id="contact-socials-widget" className="space-y-4">
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Around the Web</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  id="contact-social-linkedin"
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 dark:hover:border-white hover:bg-neutral-50 dark:hover:bg-neutral-950/30 transition-all duration-200"
                >
                  <span className="text-sm font-semibold">LinkedIn</span>
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form Panel with scroll-triggered sliding-in reveal */}
          <motion.div 
            id="contact-form-column" 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="p-8 md:p-10 rounded-3xl bg-neutral-50 dark:bg-neutral-950/20 border border-neutral-100 dark:border-neutral-800/80 shadow-sm relative overflow-hidden">
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    id="contact-form-success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center text-center py-12 space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-500 mb-2">
                      <Check size={36} strokeWidth={3} />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-neutral-900 dark:text-white">
                      Message Sent!
                    </h3>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm max-w-sm">
                      Thank you for reaching out. I have received your details and will get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    id="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {/* Name Input */}
                    <div className="space-y-2">
                      <label htmlFor="form-name" className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold">
                        Your Name
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl bg-white dark:bg-neutral-900 border text-neutral-800 dark:text-white placeholder-neutral-400 focus:outline-none transition-all ${
                          formErrors.name
                            ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                            : 'border-neutral-200 dark:border-neutral-800 focus:border-neutral-900 dark:focus:border-white'
                        }`}
                      />
                      {formErrors.name && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.name}</p>
                      )}
                    </div>

                    {/* Email Input */}
                    <div className="space-y-2">
                      <label htmlFor="form-email" className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold">
                        Your Email
                      </label>
                      <input
                        id="form-email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl bg-white dark:bg-neutral-900 border text-neutral-800 dark:text-white placeholder-neutral-400 focus:outline-none transition-all ${
                          formErrors.email
                            ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                            : 'border-neutral-200 dark:border-neutral-800 focus:border-neutral-900 dark:focus:border-white'
                        }`}
                      />
                      {formErrors.email && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.email}</p>
                      )}
                    </div>

                    {/* Project Details Textarea */}
                    <div className="space-y-2">
                      <label htmlFor="form-details" className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-semibold">
                        Project Details
                      </label>
                      <textarea
                        id="form-details"
                        rows={5}
                        placeholder="Hi Fatima, I would love to build a web application for..."
                        value={formData.details}
                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl bg-white dark:bg-neutral-900 border text-neutral-800 dark:text-white placeholder-neutral-400 focus:outline-none transition-all resize-none ${
                          formErrors.details
                            ? 'border-red-500 focus:ring-1 focus:ring-red-500'
                            : 'border-neutral-200 dark:border-neutral-800 focus:border-neutral-900 dark:focus:border-white'
                        }`}
                      />
                      {formErrors.details && (
                        <p className="text-xs text-red-500 mt-1">{formErrors.details}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      id="form-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 py-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 font-semibold rounded-xl hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all duration-200 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer focus:outline-none active:scale-[0.99]"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white dark:border-neutral-950 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
