import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { LOGO_VIEWBOX, LOGO_PATH_MAIN, LOGO_PATH_CREST } from '../constants/logoPaths';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
const EASE_IN_OUT = [0.65, 0, 0.35, 1];
const RESUME_URL = 'https://drive.google.com/file/d/1w0Mj_SWptIk7xSJwuPOAFEaV14Ipm3hf/view?usp=sharing';
const RING_RADIUS = 7.2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Skills' },
  { id: 'game', label: 'Lab' },
  { id: 'contact', label: 'Contact' },
];

const WORK_CATEGORIES = [
  { id: 'engineering', label: 'Engineering' },
  { id: 'ml-programming', label: 'ML & Programming' },
  { id: 'design', label: 'Design' },
];

function RollText({ children, className = '' }) {
  return (
    <span className={`roll-text ${className}`}>
      <span className="roll-text-primary">{children}</span>
      <span className="roll-text-clone" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

export default function Navbar({
  route = { view: 'home' },
  onNavigate,
  onNavigateSection,
}) {
  const [activeSection, setActiveSection] = useState('hero');
  const [isOverHero, setIsOverHero] = useState(true);
  const [toneOverride, setToneOverride] = useState('auto');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isBodyMounted, setIsBodyMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 720 : false
  );
  const [workExpanded, setWorkExpanded] = useState(false);

  const shellRef = useRef(null);
  const isHome = route.view === 'home';

  const rawScrollProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawScrollProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const ringDashOffset = useTransform(
    smoothProgress,
    (latest) => RING_CIRCUMFERENCE * (1 - Math.max(0, Math.min(1, latest)))
  );
  const ringOpacity = useTransform(smoothProgress, [0, 0.008], [0, 1]);

  useEffect(() => {
    const handleScroll = () => {
      const heroThreshold = window.innerHeight * 0.78;
      setIsOverHero(isHome && window.scrollY < heroThreshold);
      setIsMobile(window.innerWidth <= 720);

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
      rawScrollProgress.set(ratio);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    const sectionEls = isHome
      ? SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean)
      : [];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRect.height - a.intersectionRect.height);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0, 0.05, 0.15, 0.35, 0.6],
      }
    );

    sectionEls.forEach((sec) => observer.observe(sec));

    const handleToneOverride = (e) => {
      setToneOverride(e?.detail === 'light' ? 'light' : 'auto');
    };
    window.addEventListener('portfolio:header-tone', handleToneOverride);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('portfolio:header-tone', handleToneOverride);
      observer.disconnect();
    };
  }, [rawScrollProgress, isHome, route.discipline, route.slug]);

  const closeMenu = () => {
    setMenuOpen(false);
    setWorkExpanded(false);
  };

  // Close menu drawer on Escape or outside click
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeMenu();
    };

    const handlePointerDown = (e) => {
      if (shellRef.current && !shellRef.current.contains(e.target)) {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  const scrollToSection = (e, id) => {
    if (e) e.preventDefault();
    closeMenu();
    if (!isHome && onNavigateSection) {
      onNavigateSection(id);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectWorkCategory = (categoryId) => {
    closeMenu();
    if (onNavigate) {
      onNavigate(`/projects/${categoryId}`);
      return;
    }
    window.dispatchEvent(
      new CustomEvent('portfolio:select-work-category', { detail: categoryId })
    );
    const target =
      document.getElementById(`stack-${categoryId}`) || document.getElementById('work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const toggleMenu = () => {
    if (menuOpen) {
      closeMenu();
    } else {
      setIsBodyMounted(true);
      setMenuOpen(true);
    }
  };

  const showSurface = menuOpen || isBodyMounted;
  const closedWidth = isMobile ? 212 : 228;
  const effectiveActiveSection = isHome ? activeSection : 'work';
  const activeLabel = isHome
    ? SECTIONS.find((s) => s.id === activeSection)?.label || 'Home'
    : route.view === 'project-detail'
      ? 'Case Study'
      : 'Projects';
  const toneClass =
    (isHome && isOverHero) || toneOverride === 'light'
      ? 'header-tone--light'
      : 'header-tone--dark';

  return (
    <header className={`site-header ${toneClass}`}>
      {/* Left Zone: Adaptive ZF Monogram */}
      <motion.div
        className="site-header-left"
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
      >
        <a
          href="#hero"
          aria-label="Zahran Fardiaz — Back to top"
          onClick={(e) => scrollToSection(e, 'hero')}
          className="header-logo-link"
        >
          <svg
            viewBox={LOGO_VIEWBOX}
            fill="currentColor"
            aria-hidden="true"
            className="header-logo-svg"
          >
            <path d={LOGO_PATH_MAIN} />
            <path d={LOGO_PATH_CREST} />
          </svg>
        </a>
      </motion.div>

      {/* Center Zone: Unified Minimal Top Morph Shell */}
      <motion.div
        className="site-header-center"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.68, delay: 0.16, ease: EASE_OUT_EXPO }}
      >
        <motion.div
          ref={shellRef}
          className={`morph-nav-shell ${showSurface ? 'morph-nav-shell--surface' : ''} ${menuOpen ? 'morph-nav-shell--open' : ''}`}
          initial={false}
          animate={{
            width: menuOpen ? 276 : closedWidth,
            padding: menuOpen ? 6 : 0,
            borderRadius: menuOpen ? 24 : 20,
          }}
          transition={{ duration: 0.42, ease: EASE_IN_OUT }}
          style={{ maxWidth: 'calc(100vw - 32px)' }}
        >
          {/* Dark Top Capsule Header (expands full width inside the morphed card) */}
          <button
            type="button"
            className={`menu-pill ${menuOpen ? 'menu-pill--open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="morph-nav-body"
            onClick={toggleMenu}
          >
            <span className="menu-pill-left">
              <span className="menu-burger" aria-hidden="true">
                <motion.span
                  className="menu-burger-line"
                  animate={menuOpen ? { y: 3.25, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.28, ease: EASE_IN_OUT }}
                />
                <motion.span
                  className="menu-burger-line"
                  animate={menuOpen ? { y: -3.25, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.28, ease: EASE_IN_OUT }}
                />
              </span>
              <span className="menu-pill-label">{menuOpen ? 'Close' : 'Menu'}</span>
            </span>

            {/* Active Section + Micro Progress Ring */}
            <span className="menu-status-badge" aria-live="polite">
              <svg
                viewBox="0 0 20 20"
                width="15"
                height="15"
                aria-hidden="true"
                className="menu-progress-ring"
              >
                <circle
                  cx="10"
                  cy="10"
                  r="7.2"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.18)"
                  strokeWidth="2.2"
                />
                <motion.circle
                  cx="10"
                  cy="10"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#E26D5A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  transform="rotate(-90 10 10)"
                  style={{ strokeDashoffset: ringDashOffset, opacity: ringOpacity }}
                />
              </svg>

              <span className="menu-status-slot">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeLabel}
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="menu-status-text"
                  >
                    {activeLabel}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </button>

          {/* Expanding Solid Body Inside the Same Unified Shell */}
          <AnimatePresence
            initial={false}
            onExitComplete={() => setIsBodyMounted(false)}
          >
            {menuOpen && (
              <motion.nav
                id="morph-nav-body"
                aria-label="Primary"
                className="morph-nav-body"
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: 'auto',
                  opacity: 1,
                  transition: {
                    height: { duration: 0.42, ease: EASE_IN_OUT },
                    opacity: { duration: 0.28, delay: 0.08, ease: EASE_OUT_EXPO },
                  },
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                  transition: {
                    height: { duration: 0.42, ease: EASE_IN_OUT },
                    opacity: { duration: 0.22, delay: 0.14, ease: EASE_IN_OUT },
                  },
                }}
              >
                <div className="morph-nav-inner">
                  <span className="morph-nav-eyebrow">Menu</span>

                  <ul className="morph-nav-list">
                    {SECTIONS.map((item) => {
                      const isActive = effectiveActiveSection === item.id;

                      if (item.id === 'work') {
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              aria-expanded={workExpanded}
                              aria-controls="morph-work-submenu"
                              onClick={() => setWorkExpanded((prev) => !prev)}
                              className={`morph-nav-item morph-nav-item--btn ${isActive ? 'morph-nav-item--active' : ''}`}
                            >
                              <span className="morph-nav-item-text">
                                <RollText>{item.label}</RollText>
                                {isActive && <span className="morph-nav-dot" aria-hidden="true" />}
                              </span>
                              <motion.span
                                animate={{ rotate: workExpanded ? 180 : 0 }}
                                transition={{ duration: 0.28, ease: EASE_IN_OUT }}
                                style={{ display: 'inline-flex', opacity: 0.55 }}
                                aria-hidden="true"
                              >
                                <ChevronDown size={16} strokeWidth={2.2} />
                              </motion.span>
                            </button>

                            <AnimatePresence initial={false}>
                              {workExpanded && (
                                <motion.div
                                  id="morph-work-submenu"
                                  className="morph-sublist-wrap"
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{
                                    height: 'auto',
                                    opacity: 1,
                                    transition: {
                                      height: { duration: 0.36, ease: EASE_IN_OUT },
                                      opacity: { duration: 0.24, delay: 0.06, ease: EASE_OUT_EXPO },
                                    },
                                  }}
                                  exit={{
                                    height: 0,
                                    opacity: 0,
                                    transition: {
                                      height: { duration: 0.32, ease: EASE_IN_OUT },
                                      opacity: { duration: 0.18, ease: EASE_IN_OUT },
                                    },
                                  }}
                                >
                                  <div className="morph-sublist-pad">
                                    <ul className="morph-sublist">
                                      {WORK_CATEGORIES.map((cat, idx) => (
                                        <motion.li
                                          key={cat.id}
                                          initial={{ opacity: 0, y: -4 }}
                                          animate={{
                                            opacity: 1,
                                            y: 0,
                                            transition: {
                                              duration: 0.26,
                                              delay: 0.04 + idx * 0.04,
                                              ease: EASE_OUT_EXPO,
                                            },
                                          }}
                                        >
                                          <button
                                            type="button"
                                            className="morph-subitem"
                                            onClick={() => selectWorkCategory(cat.id)}
                                          >
                                            <RollText>{cat.label}</RollText>
                                          </button>
                                        </motion.li>
                                      ))}
                                    </ul>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </li>
                        );
                      }

                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            aria-current={isActive ? 'true' : undefined}
                            onClick={(e) => scrollToSection(e, item.id)}
                            className={`morph-nav-item ${isActive ? 'morph-nav-item--active' : ''}`}
                          >
                            <span className="morph-nav-item-text">
                              <RollText>{item.label}</RollText>
                              {isActive && <span className="morph-nav-dot" aria-hidden="true" />}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="morph-nav-divider" aria-hidden="true" />

                  <div className="morph-nav-secondary">
                    <a
                      href={RESUME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="morph-secondary-link"
                    >
                      <RollText>Resume (PDF)</RollText>
                    </a>
                    <a
                      href="mailto:zahran24001@mail.unpad.ac.id"
                      className="morph-secondary-link"
                    >
                      <RollText>Email</RollText>
                    </a>
                  </div>

                  <div className="morph-nav-socials">
                    <span className="morph-nav-eyebrow">Socials</span>
                    <div className="morph-socials-row">
                      <a
                        href="https://github.com/Zahran-Fardiaz"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="morph-secondary-link"
                      >
                        <RollText>GitHub</RollText>
                      </a>
                      <a
                        href="https://www.linkedin.com/in/zahran-fardiaz/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="morph-secondary-link"
                      >
                        <RollText>LinkedIn</RollText>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </header>
  );
}
