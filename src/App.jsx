import { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FoldingStacks from './components/FoldingStacks';
import StickyShowcase from './components/StickyShowcase';
import Experience from './components/Experience';
import BentoServices from './components/BentoServices';
import GameOfLife from './components/GameOfLife';
import Contact from './components/Contact';
import './index.css';

function App() {
  const [revealReady, setRevealReady] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setRevealReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain-overlay" aria-hidden="true" />
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar />
      <main>
        <Hero revealReady={revealReady} />
        <div id="work" style={{ position: 'relative', zIndex: 2 }}>
          <FoldingStacks />
          <StickyShowcase />
        </div>
        <Experience />
        <BentoServices />
        <GameOfLife />
        <Contact />
      </main>
    </MotionConfig>
  );
}

export default App;
