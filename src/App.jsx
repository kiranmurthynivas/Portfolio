import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Publications from './components/Publications';
import Education from './components/Education';
import Leadership from './components/Leadership';
import Footer from './components/Footer';
import AnimatedSection from './components/AnimatedSection';
import './index.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <AnimatedSection delay={0.1}>
        <Hero />
      </AnimatedSection>
      <Skills />
      <Experience />
      <Projects />
      <Publications />
      <Education />
      <Leadership />
      <AnimatedSection delay={0.2}>
        <Footer />
      </AnimatedSection>
    </div>
  );
}

export default App;
