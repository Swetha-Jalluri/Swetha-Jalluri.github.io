import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { containerVariants, itemVariants } from '../utils/animations';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [expandedCategories, setExpandedCategories] = useState({});

  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const skillCategories = [
    {
      name: 'AI/ML & MLOps',
      icon: '🤖',
      skills: [
        'Machine Learning (Classification, Regression, NLP, Clustering, Forecasting)',
        'MLOps (Airflow, Docker, MLflow, DVC, Experiment Tracking)',
        'LLM & Agentic AI (CrewAI, Prompt Engineering, Multi-Agent Systems, RAG)',
        'Deep Learning Frameworks (TensorFlow, PyTorch basics)',
        'Model Deployment & Monitoring'
      ]
    },
    {
      name: 'Data Engineering & Processing',
      icon: '⚙️',
      skills: [
        'Python (NumPy, Pandas, Scikit-learn)',
        'SQL (MySQL, PostgreSQL, BigQuery)',
        'ETL/ELT Pipelines',
        'Apache Kafka (Streaming)',
        'Data Validation & Quality Assurance'
      ]
    },
    {
      name: 'Cloud & DevOps',
      icon: '☁️',
      skills: [
        'Docker & Containerization',
        'CI/CD (GitHub Actions)',
        'Workflow Orchestration (Airflow)',
        'Version Control (Git, DVC)',
        'Database Management (SQLAlchemy)'
      ]
    },
    {
      name: 'Analytics & Visualization',
      icon: '📊',
      skills: [
        'Statistical Analysis (T-tests, ANOVA, EDA)',
        'Power BI & Tableau',
        'Data Storytelling',
        'Matplotlib & Seaborn',
        'Risk Metrics & Financial Analysis'
      ]
    },
    {
      name: 'Specialized Skills',
      icon: '🎯',
      skills: [
        'Bias Detection & Fairness in AI',
        'Reinforcement Learning',
        'Healthcare Data (MIMIC-III, HIPAA compliance)',
        'Multi-Agent Orchestration',
        'Production ML Systems'
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          variants={containerVariants}
          className="mb-12"
        >
          <p className="text-xs uppercase tracking-wider text-light-subheading dark:text-dark-subheading mb-2">
            TECHNICAL SKILLS
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-heading dark:text-dark-heading">
            WHAT TECHNOLOGIES DO I USE?
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.name}
              variants={itemVariants}
              className="bg-light-card dark:bg-dark-card rounded-lg p-6 border border-light-border dark:border-dark-border hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() => toggleCategory(category.name)}
                className="w-full flex items-center justify-between mb-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="text-lg font-semibold text-left">{category.name}</h3>
                </div>
                {expandedCategories[category.name] ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: expandedCategories[category.name] ? 'auto' : 0,
                  opacity: expandedCategories[category.name] ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <ul className="space-y-2 pt-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skillIndex}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{
                        opacity: expandedCategories[category.name] ? 1 : 0,
                        x: expandedCategories[category.name] ? 0 : -10
                      }}
                      transition={{ delay: skillIndex * 0.05 }}
                      className="flex items-start gap-2"
                    >
                      <span className="text-light-accent dark:text-dark-accent mt-1">•</span>
                      <span className="text-sm text-light-secondary dark:text-dark-secondary">{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Skill badges preview */}
              {!expandedCategories[category.name] && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {category.skills.slice(0, 3).map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs bg-light-card dark:bg-dark-card rounded-full border border-light-border dark:border-dark-border text-light-secondary dark:text-dark-secondary"
                    >
                      {skill.split('(')[0].trim()}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

