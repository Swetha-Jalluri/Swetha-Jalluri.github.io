import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { containerVariants, itemVariants } from '../utils/animations';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    {
      company: 'Flip Health',
      title: 'AI & Data Analytics Intern',
      date: 'June 2023 - July 2023',
      location: 'Hyderabad, India',
      responsibilities: [
        'Developed and validated a Gaussian Naive Bayes prediction model achieving 95% accuracy, increasing diagnostic support efficiency by 40%',
        'Designed a real-time SQL ingestion pipeline (SQLAlchemy, MySQL) processing 10,000+ patient records with 0% schema violation rate, improving downstream data reliability',
        'Built Flask-based API endpoints to support a dynamic questionnaire workflow, enabling smoother data capture and improving overall user interaction',
        'Built Power BI dashboards reducing clinician analysis time by 30% and improving adoption of ML insights across the care team',
        'Documented model behavior, feature importance, and evaluation findings, supporting reproducibility and iterative model refinement'
      ],
      techStack: ['Python', 'Scikit-learn', 'Flask', 'SQLAlchemy', 'MySQL', 'Power BI']
    },
    {
      company: 'Pantech IT Solutions',
      title: 'Data Analytics Engineer Intern',
      date: 'January 2023 - May 2023',
      location: 'Hyderabad, India',
      responsibilities: [
        'Architected a cloud-based big data analytics infrastructure on AWS EC2 using Docker-containerized Apache Hive and Spark, implementing Sqoop for automated data ingestion from relational sources to HDFS, enabling scalable processing of 100,000+ AdventureWorks e-commerce transactions with sub-minute query response times',
        'Engineered an optimized Hive data warehouse with partitioned and bucketed table structures, reducing query execution time by 60% through strategic schema design and implementing ETL pipelines that transformed raw sales data into analytics-ready dimensional models supporting business intelligence workflows',
        'Delivered actionable business insights by executing complex HiveQL analytics across customer demographics and sales performance data, identifying top 10 revenue-generating customers contributing 35% of total sales, uncovering discount optimization opportunities, and analyzing territory-wise performance metrics that informed strategic decision-making'
      ],
      techStack: ['AWS EC2', 'Apache Hive', 'Apache Spark', 'Apache Sqoop', 'Docker', 'HiveQL', 'Big Data']
    },
    {
      company: 'Department of Mathematics, GITAM University',
      title: 'Research Assistant',
      date: 'January 2022 - December 2022',
      location: 'Hyderabad, India',
      responsibilities: [
        'Assisted research in Probability, Statistics, Time Series, and Queuing Systems',
        'Implemented ML models (Logistic Regression, Random Forest) and reusable preprocessing pipelines (missing-value handling, outlier detection, normalization)',
        'Applied NLP techniques to analyze qualitative survey responses, extracting sentiment and key themes for research reporting'
      ],
      techStack: ['Python', 'Statistics', 'Time Series', 'ML Models', 'NLP']
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          variants={containerVariants}
          className="mb-12"
        >
          <p className="text-xs uppercase tracking-wider text-light-subheading dark:text-dark-subheading mb-2">
            WORK EXPERIENCE
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-heading dark:text-dark-heading">
            HOW HAVE I MADE AN IMPACT?
          </h2>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline line - centered */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#F97316]/50 dark:bg-[#F97316]/50 transform -translate-x-1/2" />

          <motion.div
            className="space-y-10 md:space-y-12"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2, ease: 'easeOut' }}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 w-3 h-3 rounded-full bg-[#F97316] dark:bg-[#F97316] border-[3px] border-light-bg dark:border-[#0A1929] transform -translate-x-1/2 z-10" />

                {/* Experience Card - Centered and Full Width */}
                <div className="mx-auto w-[90%] max-w-[1000px]">
                  <motion.div
                    className="bg-[#162236] dark:bg-[#162236] rounded-2xl p-6 md:p-8 border border-white/10 dark:border-white/10 hover:shadow-[0_8px_30px_rgba(249,115,22,0.2)] transition-all duration-300"
                    whileHover={{ y: -4, borderColor: 'rgba(249,115,22,0.3)' }}
                  >
                    {/* Company Header */}
                    <div className="flex items-center gap-3 mb-3">
                      <Briefcase className="w-5 h-5 text-[#F97316] dark:text-[#F97316]" />
                      <h3 className="text-xl md:text-2xl font-semibold text-white dark:text-white">
                        {exp.company}
                      </h3>
                    </div>

                    {/* Job Title */}
                    <p className="text-lg md:text-xl font-semibold text-[#3B82F6] dark:text-[#60A5FA] mb-4">
                      {exp.title}
                    </p>

                    {/* Date & Location Row */}
                    <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-300 dark:text-gray-300">
                        <Calendar className="w-4 h-4 text-gray-400 dark:text-gray-400" />
                        <span>{exp.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-300 dark:text-gray-300">
                        <MapPin className="w-4 h-4 text-gray-400 dark:text-gray-400" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Responsibilities List */}
                    <ul className="space-y-3 mt-6">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <motion.li
                          key={idx}
                          className="flex items-start gap-3 text-base text-gray-200 dark:text-gray-200 leading-relaxed"
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                          transition={{ duration: 0.4, delay: index * 0.2 + idx * 0.1 }}
                        >
                          <span className="text-[#F97316] dark:text-[#F97316] mt-1.5 flex-shrink-0">•</span>
                          <span className="flex-1">{responsibility}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
