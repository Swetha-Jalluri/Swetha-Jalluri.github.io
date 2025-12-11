/**
 * HomePage Component
 * 
 * This is the main page component that contains all portfolio sections.
 * Sections are displayed in order: Hero, About, Skills, Projects, Experience, Education, Contact.
 */

import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Contact from '../components/Contact';

const HomePage = () => {
  return (
    <main>
      {/* Hero section with profile photo and introduction */}
      <Hero />
      
      {/* About section with professional story */}
      <About />
      
      {/* Skills section showcasing technical expertise */}
      <Skills />
      
      {/* Projects section with featured work */}
      <Projects />
      
      {/* Experience section with work history */}
      <Experience />
      
      {/* Education section with academic background */}
      <Education />
      
      {/* Contact section with contact information */}
      <Contact />
    </main>
  );
};

export default HomePage;

