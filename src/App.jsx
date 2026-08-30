import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

// Layout & Global Components
import Navbar from './sections/Navbar';
import Footer from './sections/Footer';
import ScrollProgress from './components/ScrollProgress';
import Preloader from './components/Preloader';
import { ThemeProvider } from './context/ThemeContext';

// Sections
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Education from './pages/Education';
import Contact from './pages/Contact';

const AppContent = () => {
  const [loading, setLoading] = useState(true);

  // Lock body scroll while loader is active
  useEffect(() => {
    if (loading) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [loading]);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="flex flex-col min-h-screen">
        {/* Scroll indicator watcher */}
        <ScrollProgress />
        
        {/* Sticky header navbar */}
        <Navbar />
        
        {/* Main Sections Content stacked sequentially */}
        <main className="flex-grow">
          <Home />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        
        {/* Page bottom links/social footer */}
        <Footer />
      </div>
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
