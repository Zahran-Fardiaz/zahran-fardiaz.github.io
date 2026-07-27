import { useState } from 'react';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import StickyShowcase from './components/StickyShowcase';
import BentoServices from './components/BentoServices';
import GameOfLife from './components/GameOfLife';
import Contact from './components/Contact';
import './index.css';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Preloader onComplete={() => setLoading(false)} />
      {!loading && (
        <main>
          <Hero />
          <StickyShowcase />
          <BentoServices />
          <GameOfLife />
          <Contact />
        </main>
      )}
    </>
  );
}

export default App;
