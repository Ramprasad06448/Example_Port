import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f0f7ff] text-slate-900 flex flex-col selection:bg-blue-600 selection:text-white font-sans">
      {/* Top Sticky Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Resume />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating Scroll to Top */}
      <ScrollToTop />
    </div>
  );
}
