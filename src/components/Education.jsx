import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { containerVariants, itemVariants } from '../utils/animations';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const education = [
    {
      institution: 'Northeastern University',
      location: 'Boston, MA',
      degree: 'Master of Science, Data Analytics Engineering',
      period: 'Expected December 2026',
      gpa: 'GPA: 3.74',
      coursework: [
        'Machine Learning Operations',
        'Data Mining',
        'Data Management & Databases',
        'Generative AI Modeling',
        'Prompt Engineering',
        'Statistical Analysis'
      ]
    },
    {
      institution: 'Gandhi Institute of Technology and Management',
      location: 'Hyderabad, India',
      degree: 'Bachelor of Technology, Computer Science and Business Systems',
      period: 'Graduated May 2024',
      gpa: 'GPA: 3.58',
      coursework: []
    }
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          variants={containerVariants}
          className="mb-12"
        >
          <p className="text-xs uppercase tracking-wider text-light-subheading dark:text-dark-subheading mb-2">
            EDUCATION
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-heading dark:text-dark-heading">
            WHERE DID I STUDY?
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {education.map((edu, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-light-card dark:bg-dark-card rounded-lg p-6 border border-light-border dark:border-dark-border hover:shadow-lg transition-shadow"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-lg bg-light-accent/10 dark:bg-dark-accent/10">
                  <GraduationCap className="w-6 h-6 text-light-accent dark:text-dark-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-light-primary dark:text-dark-primary mb-1">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-light-secondary dark:text-dark-secondary mb-2">
                    {edu.location}
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-lg font-semibold text-light-accent dark:text-dark-accent mb-2">
                  {edu.degree}
                </p>
                <div className="flex items-center gap-4 text-sm text-light-secondary dark:text-dark-secondary">
                  <span>{edu.period}</span>
                  <span className="flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    {edu.gpa}
                  </span>
                </div>
              </div>

              {edu.coursework.length > 0 && (
                <div className="mt-4 pt-4 border-t border-light-border dark:border-dark-border">
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="w-4 h-4 text-light-accent dark:text-dark-accent" />
                    <p className="text-sm font-semibold text-light-primary dark:text-dark-primary">
                      Relevant Coursework:
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs bg-light-card dark:bg-dark-card rounded-full border border-light-border dark:border-dark-border text-light-secondary dark:text-dark-secondary"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;

