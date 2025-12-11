import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, ExternalLink, CheckCircle, ArrowRight } from 'lucide-react';
import { containerVariants, itemVariants } from '../utils/animations';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'Lab Lens - Healthcare Intelligence MLOps Platform',
      description: 'Multi-modal MLOps platform processing 5,000+ MIMIC-III clinical discharge summaries with comprehensive bias detection and fairness evaluation. Production-grade pipeline combining medical report summarization with automated quality assurance and real-time bias monitoring.',
      achievements: [
        '95/100 data validation score with zero critical-field data loss',
        'Automated bias detection reducing demographic bias score to 5.88',
        'BioBART + Gemini integration with RAG for clinical Q&A',
        'Complete pipeline runtime <3 minutes under 2GB memory'
      ],
      techStack: ['Python', 'BioBART', 'Gemini API', 'MLflow', 'DVC', 'Docker', 'Airflow', 'BigQuery', 'RAG', 'MIMIC-III'],
      tags: ['MLOps', 'Healthcare AI', 'Bias Detection', 'Production Pipeline'],
      github: 'https://github.com/Swetha-Jalluri/lab-lens',
      image: '/images/projects/lab-lens.png',
      color: 'from-blue-500 to-teal-500'
    },
    {
      title: 'Black Swan - RL-Based AI Red Teaming',
      description: 'Automated vulnerability discovery system using RL to identify AI security weaknesses. High-fidelity simulation framework achieving 28,000× speedup over real API testing, enabling unlimited training iterations with zero API costs.',
      achievements: [
        '94% attack success rate on hardened targets using UCB agent',
        '18% faster convergence than Q-Learning (3.1 vs 3.8 turns)',
        'Discovered emotional manipulation as most effective attack (94.5%)',
        'Trained 900 episodes in 3 seconds via simulation'
      ],
      techStack: ['Python', 'Q-Learning', 'UCB', 'Gemini API', 'CrewAI', 'Gymnasium', 'Statistical Analysis', 'RL'],
      tags: ['Reinforcement Learning', 'AI Security', 'Multi-Agent Systems', 'Red Teaming'],
      github: 'https://github.com/Swetha-Jalluri/Black_Swan-RL-Based-AI-Red-Teaming',
      image: '/images/projects/black-swan.png',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Enhanced ELK Stack - Real-Time Air Quality MLOps',
      description: 'Production-grade MLOps pipeline featuring real-time predictions using ELK stack, Apache Kafka streaming, and 8-microservice Docker architecture. Transformed basic academic lab into enterprise-ready system with perfect model accuracy and sub-5ms API latency.',
      achievements: [
        'Perfect 100% test accuracy with XGBoost',
        '4.38ms average API response, 100+ predictions/second throughput',
        '8-microservice Docker Compose orchestration',
        '62× larger real-world dataset (9,326 samples, 22 features)'
      ],
      techStack: ['Python', 'XGBoost', 'Elasticsearch', 'Kafka', 'Docker', 'FastAPI', 'MLflow', 'Redis', 'Kibana'],
      tags: ['MLOps', 'Real-time Streaming', 'Docker', 'Microservices', 'ELK Stack'],
      github: 'https://github.com/Swetha-Jalluri/elk-airquality-mlops-lab',
      image: '/images/projects/elk-stack.png',
      color: 'from-teal-500 to-cyan-500'
    },
    {
      title: 'Financial Risk Analyzer - Multi-Agent AI System',
      description: 'Sophisticated multi-agent orchestration system for comprehensive financial analysis, portfolio risk assessment, and investment insights. Features custom-built Smart Risk Analyzer tool calculating 6+ advanced metrics with automated benchmark comparison against S&P 500.',
      achievements: [
        'Hierarchical 4-agent architecture (Controller, Data, Analysis, Viz)',
        'Custom tool: VaR, CVaR, Sharpe, Sortino, Beta, Alpha metrics',
        'Natural language insight generation from statistical analysis',
        '16 comprehensive unit tests (100% pass rate)'
      ],
      techStack: ['Python', 'CrewAI', 'LangChain', 'Gemini API', 'yfinance', 'pandas', 'pytest', 'Multi-Agent'],
      tags: ['Multi-Agent AI', 'Financial Analysis', 'CrewAI', 'Risk Assessment'],
      github: 'https://github.com/Swetha-Jalluri/financial-analyzer-agent',
      image: '/images/projects/financial-analyzer.png',
      color: 'from-green-500 to-blue-500'
    },
    {
      title: 'StyleForge AI - Advanced Text-to-Image Generation',
      description: 'Comprehensive text-to-image platform going beyond basic prompt-to-image conversion. Features RAG-powered prompt management, 8-style consistency engine, systematic quality optimization, and production-ready batch processing—built for researchers and creative professionals.',
      achievements: [
        'RAG prompt library with FAISS semantic search',
        '8-style consistency engine (photorealistic, anime, watercolor, etc.)',
        'Systematic evaluation of 20 configurations (4 schedulers × 5 CFG)',
        'Fine-tuned SD v1.4 in 15min with 33% memory reduction'
      ],
      techStack: ['Stable Diffusion', 'CLIP', 'FAISS', 'PyTorch', 'Diffusers', 'Inception v3', 'Sentence Transformers'],
      tags: ['Generative AI', 'Text-to-Image', 'Stable Diffusion', 'Computer Vision', 'RAG'],
      github: 'https://github.com/Swetha-Jalluri/StyleForge-AI-Advanced-Text-to-Image-Generation-System',
      image: '/images/projects/styleforge-hero.png',
      color: 'from-purple-500 to-pink-500',
      technicalHighlights: 'Memory Optimization: 256×256 images (75% reduction), SGD optimizer (33% less memory), Fine-tuned only cross-attention layers (10% params), FP16 + checkpointing. Quality Results: Best config Euler Discrete + CFG=10.0, 94% loss reduction, ~13s/image inference, 200+ evaluation images.'
    },
    {
      title: 'AI Travel Itinerary Generator - Multi-Agent System',
      description: 'End-to-end multimodal AI system automatically creating personalized travel itineraries by combining LLM reasoning, real-time APIs, geospatial routing, and professional document generation. Features specialized AI agents for sightseeing, dining, and transportation planning.',
      achievements: [
        '3-agent architecture: Sightseeing, Food, Transport with specialized reasoning',
        'Real-time integration: Geoapify + WeatherAPI (10-day forecasts)',
        'Multi-modal output: Interactive Folium maps + PDF itineraries',
        'Personalized by budget, interests, cuisine preferences'
      ],
      techStack: ['Gemini 1.5', 'GPT-2', 'Geoapify API', 'WeatherAPI', 'Folium', 'ReportLab', 'Transformers'],
      tags: ['Multi-Agent AI', 'Generative AI', 'Geospatial', 'Travel Tech', 'API Integration'],
      github: 'https://github.com/PVRPratyusha/Travel_Itinerary_Generator',
      image: '/images/projects/travel-itinerary-hero.png',
      color: 'from-blue-500 to-orange-500',
      technicalHighlights: 'Agent Pipeline: (1) Sightseeing Agent → interest matching, (2) Transport Agent → cost/time estimates, (3) Food Agent → cuisine + proximity, (4) LLM Layer → GPT-2 refinement + Gemini narrative. Outputs: Daily plans with structured data, AI descriptions, interactive HTML maps, professional PDFs with overview + day-by-day + weather + tips.'
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="initial"
          animate={isInView ? 'animate' : 'initial'}
          variants={containerVariants}
          className="mb-12"
        >
          <p className="text-xs uppercase tracking-wider text-light-subheading dark:text-dark-subheading mb-2">
            MY WORK
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-heading dark:text-dark-heading">
            HOW DO I TURN IDEAS INTO RESULTS?
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group bg-light-card dark:bg-dark-card rounded-lg overflow-hidden border border-light-border dark:border-dark-border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
              whileHover={{ y: -5 }}
            >
              {/* Clickable Project Image */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="relative h-48 bg-gradient-to-br overflow-hidden block"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(project.github, '_blank', 'noopener,noreferrer');
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-80`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl opacity-20">🤖</div>
                </div>
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                )}
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
                  <ExternalLink className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </a>

              {/* Project Content */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Title with hover underline */}
                <h3 className="text-lg font-bold mb-3 text-light-primary dark:text-dark-primary group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors relative">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(project.github, '_blank', 'noopener,noreferrer');
                    }}
                  >
                    {project.title}
                  </a>
                </h3>

                {/* Description */}
                <p className="text-sm text-light-secondary dark:text-dark-secondary mb-4 leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Key Achievements */}
                <div className="mb-4 space-y-2">
                  {project.achievements.slice(0, 4).map((achievement, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 dark:text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-xs text-light-secondary dark:text-dark-secondary leading-relaxed">{achievement}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                {project.tags && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 6).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 6 && (
                    <span className="px-2 py-1 text-xs text-light-secondary dark:text-dark-secondary">
                      +{project.techStack.length - 6} more
                    </span>
                  )}
                </div>

                {/* Technical Highlights (Expandable) */}
                {project.technicalHighlights && (
                  <details className="mb-4 border-t border-light-border dark:border-dark-border pt-4">
                    <summary className="cursor-pointer text-sm font-medium text-light-accent dark:text-dark-accent hover:underline">
                      Technical Deep Dive
                    </summary>
                    <div className="mt-3 text-xs text-light-secondary dark:text-dark-secondary whitespace-pre-line leading-relaxed">
                      {project.technicalHighlights}
                    </div>
                  </details>
                )}

                {/* GitHub Button */}
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2 px-6 py-3 bg-light-accent dark:bg-dark-accent text-white rounded-lg text-sm font-semibold hover:opacity-90 transition-all duration-300 group/button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(project.github, '_blank', 'noopener,noreferrer');
                  }}
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/button:translate-x-1" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

