import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Download } from 'lucide-react';
import { containerVariants, itemVariants } from '../utils/animations';
import { RESUME_URL } from '../config/resume';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'jalluri.s@northeastern.edu',
      href: 'mailto:jalluri.s@northeastern.edu?subject=Contact%20from%20Portfolio'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1-351-244-5141',
      href: 'tel:+13512445141'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Boston, MA',
      href: null
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          variants={containerVariants}
          className="mb-12"
        >
          <p className="text-xs uppercase tracking-wider text-light-subheading dark:text-dark-subheading mb-2">
            GET IN TOUCH
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-heading dark:text-dark-heading">
            LET'S START A CONVERSATION!
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Contact Information */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-center gap-4 p-4 bg-light-card dark:bg-dark-card rounded-lg border border-light-border dark:border-dark-border hover:shadow-lg transition-shadow"
              >
                <div className="p-3 rounded-lg bg-light-accent/10 dark:bg-dark-accent/10">
                  <info.icon className="w-6 h-6 text-light-accent dark:text-dark-accent" />
                </div>
                <div>
                  <p className="text-sm text-light-secondary dark:text-dark-secondary">{info.label}</p>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-base font-semibold text-light-primary dark:text-dark-primary hover:text-light-accent dark:hover:text-dark-accent transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-base font-semibold text-light-primary dark:text-dark-primary">
                      {info.value}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex gap-4 pt-4 justify-center"
            >
              <motion.a
                href="https://www.linkedin.com/in/swethajalluri/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:bg-light-accent dark:hover:bg-dark-accent transition-colors group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin className="w-6 h-6 text-light-primary dark:text-dark-primary group-hover:text-white transition-colors" />
              </motion.a>
              <motion.a
                href="https://github.com/Swetha-Jalluri"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:bg-light-accent dark:hover:bg-dark-accent transition-colors group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github className="w-6 h-6 text-light-primary dark:text-dark-primary group-hover:text-white transition-colors" />
              </motion.a>
            </motion.div>

            {/* View Resume */}
            <motion.a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
              }}
              variants={itemVariants}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-light-accent dark:bg-dark-accent text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-5 h-5" />
              View My Resume
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

