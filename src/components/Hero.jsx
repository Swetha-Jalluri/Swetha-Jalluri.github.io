import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Download } from 'lucide-react';
import { RESUME_URL } from '../config/resume';

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = [
    'Data Analytics Engineer',
    'AI/ML Enthusiast',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-6 mb-8 lg:mb-10 px-4 lg:px-8">
          {/* Left Column - Profile Photo */}
          <motion.div
            className="flex justify-center flex-shrink-0"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-52 h-52 md:w-60 md:h-60 lg:w-72 lg:h-72 rounded-full overflow-hidden border-2 border-light-accent/20 dark:border-dark-accent/20 shadow-lg">
              <img
                src="/images/profile.jpg"
                alt="Swetha Jalluri"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            className="space-y-4 lg:space-y-4 flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Name */}
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
              <span className="text-light-heading dark:text-dark-heading">Swetha</span>{' '}
              <span className="text-light-accent dark:text-dark-accent">Jalluri</span>
            </h1>

            {/* Title */}
            <div className="h-6 md:h-7 lg:h-8">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={currentRole}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-base md:text-lg lg:text-xl font-medium text-light-heading dark:text-dark-heading"
                >
                  {roles[currentRole]}
                </motion.h2>
              </AnimatePresence>
            </div>

            {/* Location and Availability Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 bg-light-card dark:bg-dark-card rounded-md text-xs font-medium text-light-heading dark:text-dark-heading border border-light-border dark:border-dark-border">
                Boston, MA
              </span>
              <span className="px-3 py-1 bg-light-accent dark:bg-dark-accent rounded-md text-xs font-medium text-white">
                Available for opportunities
              </span>
            </div>

            {/* Bio */}
            <p className="text-sm md:text-base text-light-secondary dark:text-dark-secondary leading-relaxed max-w-xl mx-auto lg:mx-0 pt-1">
              I design AI-enabled systems that operate smoothly in the real world. From LLM/RAG architectures to automated ML workflows, I focus on building infrastructure that makes AI dependable—fast pipelines, reproducible experiments, and deployments that scale without friction.
            </p>
            <p className="text-sm md:text-base text-light-secondary dark:text-dark-secondary leading-relaxed max-w-xl mx-auto lg:mx-0 pt-2">
              I love the engineering behind AI: versioning what matters, automating what breaks, and optimizing the intelligence inside a system. Good AI doesn't just predict—it performs. And I build the systems that ensure it does.
            </p>

            {/* Contact Buttons */}
            <div className="flex flex-wrap gap-2 pt-2 justify-center lg:justify-start">
              <motion.a
                href="https://www.linkedin.com/in/swethajalluri/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open('https://www.linkedin.com/in/swethajalluri/', '_blank', 'noopener,noreferrer');
                }}
                className="px-3 py-1.5 bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-lg text-xs font-medium text-light-primary dark:text-dark-primary hover:bg-light-accent dark:hover:bg-dark-accent hover:text-white transition-all flex items-center gap-1.5"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
              </motion.a>

              <motion.a
                href="https://github.com/Swetha-Jalluri"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open('https://github.com/Swetha-Jalluri', '_blank', 'noopener,noreferrer');
                }}
                className="px-3 py-1.5 bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-lg text-xs font-medium text-light-primary dark:text-dark-primary hover:bg-light-accent dark:hover:bg-dark-accent hover:text-white transition-all flex items-center gap-1.5"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </motion.a>

              <motion.a
                href="mailto:jalluri.s@northeastern.edu?subject=Contact%20from%20Portfolio"
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="px-3 py-1.5 bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-lg text-xs font-medium text-light-primary dark:text-dark-primary hover:bg-light-accent dark:hover:bg-dark-accent hover:text-white transition-all flex items-center gap-1.5"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Mail className="w-3.5 h-3.5" />
                Email
              </motion.a>

              <motion.a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
                }}
                className="px-3 py-1.5 bg-light-accent dark:bg-dark-accent text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity inline-block flex items-center gap-1.5"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download className="w-3.5 h-3.5" />
                Download Resume
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
