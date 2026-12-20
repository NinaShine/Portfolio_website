import React from 'react';

import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import CaseStudies from './components/CaseStudies';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { LangProvider } from './i18n';

function App() {
  return (
    <LangProvider>
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <About />
        <Skills />
        <CaseStudies />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
    </LangProvider>
  );
}

export default App;