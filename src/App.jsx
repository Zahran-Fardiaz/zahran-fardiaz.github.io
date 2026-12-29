import { useState, useCallback, useEffect } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FoldingStacks from './components/FoldingStacks';
import StickyShowcase from './components/StickyShowcase';
import Experience from './components/Experience';
import BentoServices from './components/BentoServices';
import GameOfLife from './components/GameOfLife';
import Contact from './components/Contact';
import ProjectsPage from './components/ProjectsPage';
import ProjectDetailPage from './components/ProjectDetailPage';
import './index.css';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
const VALID_DISCIPLINES = new Set(['engineering', 'ml-programming', 'design']);

function parseRoute(hashStr) {
  const raw = (hashStr || '').replace(/^#/, '');
  if (!raw.startsWith('/projects')) {
    return { view: 'home', discipline: null, slug: null };
  }

  const parts = raw.split('/').filter(Boolean); // ['projects', discipline?, slug?]
  const discipline = VALID_DISCIPLINES.has(parts[1]) ? parts[1] : 'engineering';
  if (parts[2]) {
    return { view: 'project-detail', discipline, slug: parts[2] };
  }
  return { view: 'projects', discipline, slug: null };
}

function App() {
  const [revealReady, setRevealReady] = useState(false);
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.hash) : { view: 'home' }
  );
  const [pendingSection, setPendingSection] = useState(null);

  const handlePreloaderComplete = useCallback(() => {
    setRevealReady(true);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRoute(window.location.hash);
      setRoute(next);
      if (next.view !== 'home') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.view !== 'home' || !pendingSection) return;
    const id = pendingSection;
    setPendingSection(null);
    const frame = requestAnimationFrame(() => {
      if (id === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [route.view, pendingSection]);

  const navigate = useCallback((path) => {
    const targetHash = path.startsWith('#') ? path : `#${path}`;
    if (window.location.hash === targetHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = targetHash;
  }, []);

  const navigateToSection = useCallback((sectionId) => {
    if (route.view === 'home') {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    setPendingSection(sectionId);
    window.location.hash = '#/';
  }, [route.view]);

  const openDisciplineProjects = useCallback(
    (disciplineId) => {
      navigate(`/projects/${disciplineId}`);
    },
    [navigate]
  );

  const routeKey =
    route.view === 'home'
      ? 'home'
      : route.view === 'projects'
        ? `projects-${route.discipline}`
        : `detail-${route.discipline}-${route.slug}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain-overlay" aria-hidden="true" />
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar
        route={route}
        onNavigate={navigate}
        onNavigateSection={navigateToSection}
      />

      <AnimatePresence mode="wait" initial={false}>
        {route.view === 'home' && (
          <motion.main
            key="home"
            initial={{ opacity: 0.96 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          >
            <Hero revealReady={revealReady} />
            <div id="work" style={{ position: 'relative', zIndex: 2 }}>
              <FoldingStacks onOpenProjects={openDisciplineProjects} />
              <StickyShowcase />
            </div>
            <Experience />
            <BentoServices />
            <GameOfLife />
            <Contact />
          </motion.main>
        )}

        {route.view === 'projects' && (
          <motion.main
            key={routeKey}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
          >
            <ProjectsPage
              discipline={route.discipline}
              onNavigate={navigate}
              onBackHome={() => navigateToSection('work')}
            />
          </motion.main>
        )}

        {route.view === 'project-detail' && (
          <motion.main
            key={routeKey}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
          >
            <ProjectDetailPage
              discipline={route.discipline}
              slug={route.slug}
              onNavigate={navigate}
            />
          </motion.main>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
