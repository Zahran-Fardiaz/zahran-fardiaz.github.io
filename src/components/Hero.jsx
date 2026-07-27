import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GREETINGS = ['hello!', 'hola!', 'bonjour!', 'ciao!', 'konnichiwa!', 'hallo!'];

export default function Hero() {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isScrolled) return;
    const interval = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 800); // 0.8s interval
    return () => clearInterval(interval);
  }, [isScrolled]);

  const currentGreeting = isScrolled ? GREETINGS[0] : GREETINGS[greetingIndex];

  return (
    <section id="hero" style={{
      position: 'sticky',
      top: 0,
      height: '100vh',
      backgroundColor: 'var(--hero-bg)',
      color: '#111',
      padding: '40px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      zIndex: 1
    }}>
      {/* Top bar area within hero */}
      <div className="flex-col-mobile items-start">
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: 600, letterSpacing: '-0.02em' }}>Data, ML & IoT Engineer</h2>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ 
              display: 'inline-block', 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              backgroundColor: 'var(--accent-success)',
              boxShadow: '0 0 8px var(--accent-success)'
            }}></span>
            <span style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Open for new projects</span>
          </div>
        </div>
      </div>

      {/* Main Title Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 style={{ fontSize: 'clamp(4rem, 12vw, 12rem)', lineHeight: 0.9, letterSpacing: '-0.04em' }}>
          Zahran Fardiaz—
          <br />
          <AnimatePresence mode="wait">
            <motion.span
              key={currentGreeting}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{ display: 'inline-block', fontStyle: 'italic', fontWeight: 800 }}
            >
              {currentGreeting}
            </motion.span>
          </AnimatePresence>
        </h1>
      </div>

      {/* Bottom Area */}
      <div className="flex-col-mobile items-end">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '14px', fontWeight: 500, lineHeight: 1.5, opacity: 0.8 }}>
            Find me on <a href="https://github.com/Zahran-Fardiaz" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>GitHub</a> and <a href="https://www.linkedin.com/in/zahran-fardiaz/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>LinkedIn</a>.<br/>
            Download my <a href="https://drive.google.com/file/d/1w0Mj_SWptIk7xSJwuPOAFEaV14Ipm3hf/view?usp=sharing" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>resume (PDF)</a>.
          </div>
        </div>
        
        <div className="hero-bottom-text" style={{ fontSize: '16px', lineHeight: 1.5, fontWeight: 500, textWrap: 'balance' }}>
          I specialize in Machine Learning, Internet of Things, and Data Analytics. I love turning complex data into actionable insights and building intelligent systems.
        </div>
      </div>
    </section>
  );
}
