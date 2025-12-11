import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { fadeInUp } from '../utils/animations';
import { Sparkles, Target, Heart } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          variants={fadeInUp}
          className="mb-12"
        >
          <p className="text-xs uppercase tracking-wider text-light-subheading dark:text-dark-subheading mb-2">
            ABOUT ME
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-heading dark:text-dark-heading">
            WHO AM I?
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Content */}
          <motion.div
            className="space-y-6"
            initial="initial"
            animate={isInView ? 'animate' : 'initial'}
            variants={fadeInUp}
          >
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-base text-light-secondary dark:text-dark-secondary leading-relaxed mb-4">
                Before I fell in love with data, I was a <span className="font-semibold text-light-accent dark:text-dark-accent">Kuchipudi dancer</span>. Dancing taught me something unexpected: patterns are everywhere—in rhythm, in movement, in life. Now, I find those same patterns in data, building intelligent systems that solve real-world problems.
              </p>
              
              <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mb-4">
                I'm currently pursuing my Master's in <span className="font-semibold">Data Analytics Engineering</span> at Northeastern University, where I specialize in MLOps, machine learning production systems, and AI-driven automation. My journey into analytics began at Flip Health, where I developed a symptom analyzer that achieved <span className="font-semibold text-light-accent dark:text-dark-accent">95% accuracy</span> and improved diagnostic support efficiency by <span className="font-semibold text-light-accent dark:text-dark-accent">40%</span>. That experience taught me something powerful—AI isn't just algorithms; it's about creating systems that genuinely help people.
              </p>
              
              <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mb-4">
                What sets me apart is my unique perspective. My Computer Science and Business Systems foundation means I don't just build models—I understand their business impact and production requirements. My meditation practice keeps me focused through complex system architectures, while my dance background helps me spot patterns others miss and approach problems with creative solutions.
              </p>
              
              <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mb-4">
                Currently, I'm building <span className="font-semibold text-light-accent dark:text-dark-accent">Lab Lens</span>, a comprehensive MLOps platform for medical text summarization, processing <span className="font-semibold">5,000+ MIMIC-III discharge summaries</span> with zero critical data loss. I'm passionate about making AI systems production-ready, implementing fairness evaluations, and ensuring AI works reliably in high-stakes environments like healthcare.
              </p>
              
              <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mb-4">
                My expertise spans the full ML lifecycle—from data ingestion and feature engineering to model training, experiment tracking (MLflow, DVC), containerization (Docker, Airflow), and deployment automation. I've built multi-agent AI systems, reinforcement learning-based security testing frameworks, and real-time streaming MLOps pipelines with Kafka and ELK stack.
              </p>
              
              <p className="text-light-secondary dark:text-dark-secondary leading-relaxed">
                Beyond technical skills, I'm driven by a mission to make technology more accessible, especially for older generations who deserve simpler, more intuitive digital experiences. Whether I'm engineering ML pipelines, implementing bias detection systems, or building AI agents, I'm always asking: <span className="italic">How can this technology serve people better?</span>
              </p>
              
              <p className="text-light-secondary dark:text-dark-secondary leading-relaxed mt-4">
                When I'm not building ML systems, you'll find me planning my next travel adventure, experimenting with new recipes, or finding peace in meditation. I believe the best engineers are well-rounded humans who bring diverse perspectives to problem-solving.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <motion.div
                className="p-4 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border"
                whileHover={{ scale: 1.05 }}
              >
                <Sparkles className="w-6 h-6 text-light-accent dark:text-dark-accent mb-2" />
                <p className="text-sm font-semibold">Pattern Recognition</p>
                <p className="text-xs text-light-secondary dark:text-dark-secondary">From dance to data</p>
              </motion.div>
              <motion.div
                className="p-4 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border"
                whileHover={{ scale: 1.05 }}
              >
                <Target className="w-6 h-6 text-light-accent dark:text-dark-accent mb-2" />
                <p className="text-sm font-semibold">Production Focus</p>
                <p className="text-xs text-light-secondary dark:text-dark-secondary">Real-world impact</p>
              </motion.div>
              <motion.div
                className="p-4 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border"
                whileHover={{ scale: 1.05 }}
              >
                <Heart className="w-6 h-6 text-light-accent dark:text-dark-accent mb-2" />
                <p className="text-sm font-semibold">Human-Centered</p>
                <p className="text-xs text-light-secondary dark:text-dark-secondary">Accessible technology</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

