import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const GREETINGS = ['hello!', 'halo!', 'hola!', 'bonjour!', 'ciao!', 'konnichiwa!', 'hallo!'];
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
const EASE_IN_OUT = [0.65, 0, 0.35, 1];

/**
 * Alternating Zipper Cascade + Clean Outer-Stroke-to-Ink Fill Sweep.
 * Uses `paint-order: stroke fill` with stone interior fill so variable-font
 * overlapping contours are completely hidden behind a razor-clean outline.
 */
function KineticGreeting({ text, shouldReduceMotion }) {
  const [hoveredChar, setHoveredChar] = useState(-1);
  const chars = text.split('');

  const FULL = 'inset(-40% -120% -60% -120%)';
  const HIDE_TOP = 'inset(160% -120% -60% -120%)';
  const HIDE_BOTTOM = 'inset(-40% -120% 140% -120%)';

  return (
    <motion.span
      key={text}
      onPointerLeave={() => setHoveredChar(-1)}
      style={{
        gridArea: '1 / 1',
        display: 'inline-flex',
        alignItems: 'baseline',
        fontStyle: 'italic',
        fontWeight: 800,
        paddingRight: '0.14em',
        whiteSpace: 'nowrap',
      }}
    >
      {chars.map((char, i) => {
        const fromTop = i % 2 === 1;
        const isCharHovered = !shouldReduceMotion && hoveredChar === i;
        const solidHidden = fromTop ? HIDE_BOTTOM : HIDE_TOP;
        const strokeHidden = fromTop ? HIDE_TOP : HIDE_BOTTOM;

        const enterTransition = {
          duration: 0.58,
          delay: i * 0.032 + 0.16,
          ease: EASE_IN_OUT,
        };
        const exitTransition = {
          duration: 0.32,
          delay: i * 0.018,
          ease: EASE_IN_OUT,
        };
        const hoverTransition = { duration: 0.32, ease: EASE_IN_OUT };

        if (shouldReduceMotion) {
          return (
            <motion.span
              key={`${text}-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              style={{
                display: 'inline-block',
                color: '#b84333',
              }}
            >
              {char}
            </motion.span>
          );
        }

        return (
          <motion.span
            key={`${text}-${i}`}
            onPointerEnter={() => setHoveredChar(i)}
            initial={{
              y: fromTop ? '-108%' : '108%',
              skewX: fromTop ? 8 : -8,
              scaleY: 0.9,
              opacity: 0,
            }}
            animate={{
              y: isCharHovered ? -6 : 0,
              skewX: 0,
              scaleY: 1,
              opacity: 1,
            }}
            exit={{
              y: fromTop ? '108%' : '-108%',
              skewX: fromTop ? -8 : 8,
              scaleY: 0.9,
              opacity: 0,
              transition: {
                y: { duration: 0.48, delay: i * 0.022, ease: EASE_IN_OUT },
                skewX: { duration: 0.48, delay: i * 0.022, ease: EASE_IN_OUT },
                scaleY: { duration: 0.48, delay: i * 0.022, ease: EASE_IN_OUT },
                opacity: { duration: 0.34, delay: i * 0.022, ease: EASE_IN_OUT },
              },
            }}
            transition={
              isCharHovered
                ? { duration: 0.34, ease: EASE_IN_OUT }
                : {
                    y: { duration: 0.68, delay: i * 0.032, ease: EASE_IN_OUT },
                    skewX: { duration: 0.68, delay: i * 0.032, ease: EASE_IN_OUT },
                    scaleY: { duration: 0.68, delay: i * 0.032, ease: EASE_IN_OUT },
                    opacity: { duration: 0.48, delay: i * 0.032, ease: EASE_IN_OUT },
                  }
            }
            style={{
              position: 'relative',
              display: 'inline-block',
              paddingRight: '0.02em',
              transformOrigin: fromTop ? '50% 18%' : '50% 82%',
            }}
          >
            {/* Complementary stroked outline — NEVER paints behind filled ink */}
            <motion.span
              aria-hidden="true"
              initial={{ clipPath: FULL }}
              animate={{ clipPath: isCharHovered ? FULL : strokeHidden }}
              exit={{ clipPath: FULL, transition: exitTransition }}
              transition={isCharHovered ? hoverTransition : enterTransition}
              style={{
                position: 'absolute',
                inset: 0,
                color: 'var(--hero-bg)',
                WebkitTextStroke: 'clamp(2.2px, 0.32vw, 3.8px) #b84333',
                paintOrder: 'stroke fill',
                pointerEvents: 'none',
                paddingRight: '0.02em',
                zIndex: -1,
              }}
            >
              {char}
            </motion.span>

            {/* Base sizing & crisp native solid ink layer */}
            <motion.span
              initial={{ clipPath: solidHidden }}
              animate={{ clipPath: isCharHovered ? solidHidden : FULL }}
              exit={{ clipPath: solidHidden, transition: exitTransition }}
              transition={isCharHovered ? hoverTransition : enterTransition}
              style={{
                display: 'inline-block',
                color: '#b84333',
              }}
            >
              {char}
            </motion.span>
          </motion.span>
        );
      })}
    </motion.span>
  );
}

export default function Hero({ revealReady = true }) {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [viewportH, setViewportH] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight : 900
  );

  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const { scrollY } = useScroll();

  const contentScale = useTransform(scrollY, [0, viewportH], [1, 0.94]);
  const contentY = useTransform(scrollY, [0, viewportH], [0, -34]);
  const contentOpacity = useTransform(scrollY, [0, viewportH * 0.9], [1, 0.3]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 56);
    };
    const handleResize = () => {
      setViewportH(window.innerHeight);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (isScrolled || isHovered || !revealReady || shouldReduceMotion) return;

    const interval = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [isScrolled, isHovered, revealReady, shouldReduceMotion]);

  // Subtle interactive vector signal-field canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let nodes = [];
    let rafId = null;
    let isVisible = true;
    let isTabVisible = document.visibilityState === 'visible';
    const pointer = { x: -9999, y: -9999, active: false };

    const spacing = 58;
    const influenceRadius = 155;
    const linkRadius = 115;

    const buildGrid = () => {
      const rect = section.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + c * spacing;
          const baseY = offsetY + r * spacing;
          nodes.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            vx: 0,
            vy: 0,
          });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(20, 20, 22, 0.14)';
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.baseX, n.baseY, 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = () => {
      if (!isVisible || !isTabVisible) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const nearNodes = [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let targetX = n.baseX;
        let targetY = n.baseY;
        let proximity = 0;

        if (pointer.active) {
          const dx = n.baseX - pointer.x;
          const dy = n.baseY - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < influenceRadius && dist > 0.001) {
            const strength = 1 - dist / influenceRadius;
            const eased = strength * strength;
            // Subtle architectural push away from cursor
            targetX = n.baseX + (dx / dist) * eased * 18;
            targetY = n.baseY + (dy / dist) * eased * 18;
            proximity = eased;
            nearNodes.push({ n, strength: eased });
          }
        }

        n.vx = (n.vx + (targetX - n.x) * 0.11) * 0.74;
        n.vy = (n.vy + (targetY - n.y) * 0.11) * 0.74;
        n.x += n.vx;
        n.y += n.vy;

        if (proximity > 0.02) {
          const alpha = 0.16 + proximity * 0.52;
          ctx.fillStyle = `rgba(226, 109, 90, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.15 + proximity * 1.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(20, 20, 22, 0.15)';
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Connect nearby activated nodes with hairline terracotta telemetry links
      if (nearNodes.length > 1) {
        ctx.lineWidth = 0.85;
        for (let i = 0; i < nearNodes.length; i++) {
          const a = nearNodes[i];
          for (let j = i + 1; j < nearNodes.length; j++) {
            const b = nearNodes[j];
            const dist = Math.hypot(a.n.x - b.n.x, a.n.y - b.n.y);
            if (dist < linkRadius) {
              const lineAlpha =
                Math.min(a.strength, b.strength) * (1 - dist / linkRadius) * 0.55;
              if (lineAlpha > 0.015) {
                ctx.strokeStyle = `rgba(226, 109, 90, ${lineAlpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.n.x, a.n.y);
                ctx.lineTo(b.n.x, b.n.y);
                ctx.stroke();
              }
            }
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (reducedMotion || rafId !== null || !isVisible || !isTabVisible) return;
      rafId = requestAnimationFrame(render);
    };

    buildGrid();
    if (reducedMotion) {
      drawStatic();
    } else {
      startLoop();
    }

    const handleResize = () => {
      buildGrid();
      if (reducedMotion) drawStatic();
    };

    const handlePointerMove = (e) => {
      if (!isFinePointer) return;
      const rect = section.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
      if (isTabVisible) startLoop();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(section);

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (isFinePointer && !reducedMotion) {
      section.addEventListener('pointermove', handlePointerMove, { passive: true });
      section.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  const currentGreeting = isScrolled ? GREETINGS[0] : GREETINGS[greetingIndex];

  const cycleGreeting = () => {
    setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero-section"
      style={{
        position: 'sticky',
        top: 0,
        height: '100svh',
        minHeight: '620px',
        backgroundColor: 'var(--hero-bg)',
        color: 'var(--hero-ink)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {/* Interactive vector lattice background */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Scroll-depth responsive content container */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          scale: contentScale,
          y: contentY,
          opacity: contentOpacity,
          transformOrigin: 'center center',
        }}
      >
        {/* Top spacer for floating header bar */}
        <div aria-hidden="true" style={{ height: '1px' }} />

        {/* Main Display Headline */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBlock: '24px' }}>
          <h1
            style={{
              fontSize: 'clamp(3.15rem, 11.2vw, 9.6rem)',
              lineHeight: 0.94,
              letterSpacing: '-0.04em',
              color: 'var(--hero-ink)',
            }}
          >
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.04em' }}>
              <motion.span
                style={{ display: 'block' }}
                initial={{ y: '105%' }}
                animate={revealReady ? { y: '0%' } : { y: '105%' }}
                transition={{ duration: 0.78, delay: 0.14, ease: EASE_OUT_EXPO }}
              >
                Zahran Fardiaz—
              </motion.span>
            </span>

            <span
              style={{
                display: 'block',
                overflow: 'hidden',
                paddingTop: '0.06em',
                paddingBottom: '0.22em',
                minHeight: '1.26em',
              }}
            >
              <motion.span
                initial={{ y: '105%' }}
                animate={revealReady ? { y: '0%' } : { y: '105%' }}
                transition={{ duration: 0.78, delay: 0.22, ease: EASE_OUT_EXPO }}
                style={{ display: 'inline-block' }}
              >
                <button
                  type="button"
                  onClick={cycleGreeting}
                  onPointerEnter={() => setIsHovered(true)}
                  onPointerLeave={() => setIsHovered(false)}
                  aria-label={`Current greeting: ${currentGreeting}. Click to switch greeting.`}
                  title="Click to switch greeting"
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    font: 'inherit',
                    color: 'inherit',
                    cursor: 'pointer',
                    textAlign: 'left',
                    display: 'inline-grid',
                    alignItems: 'baseline',
                  }}
                >
                  <AnimatePresence mode="sync" initial={false}>
                    <KineticGreeting
                      key={currentGreeting}
                      text={currentGreeting}
                      shouldReduceMotion={Boolean(shouldReduceMotion)}
                    />
                  </AnimatePresence>
                </button>
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Bottom Row */}
        <motion.div
          className="flex-col-mobile items-end"
          initial={{ opacity: 0, y: 14 }}
          animate={revealReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.7, delay: 0.32, ease: EASE_OUT_EXPO }}
          style={{
            borderTop: '1px solid var(--hero-rule)',
            paddingTop: '18px',
            position: 'relative',
          }}
        >
          <div style={{ fontSize: '14px', fontWeight: 500, lineHeight: 1.75, color: 'var(--hero-muted)' }}>
            Find me on{' '}
            <a
              href="https://github.com/Zahran-Fardiaz"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
              style={{ color: 'var(--hero-ink)' }}
            >
              GitHub
              <ArrowUpRight size={13} className="link-arrow" aria-hidden="true" />
            </a>{' '}
            and{' '}
            <a
              href="https://www.linkedin.com/in/zahran-fardiaz/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
              style={{ color: 'var(--hero-ink)' }}
            >
              LinkedIn
              <ArrowUpRight size={13} className="link-arrow" aria-hidden="true" />
            </a>
            .<br />
            Download my{' '}
            <a
              href="https://drive.google.com/file/d/1w0Mj_SWptIk7xSJwuPOAFEaV14Ipm3hf/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
              style={{ color: 'var(--hero-ink)' }}
            >
              resume (PDF)
              <ArrowUpRight size={13} className="link-arrow" aria-hidden="true" />
            </a>
            .
          </div>

          <p
            className="hero-bottom-text"
            style={{
              fontSize: 'clamp(14.5px, 1.2vw, 16px)',
              lineHeight: 1.55,
              fontWeight: 500,
              color: 'var(--hero-ink)',
              textWrap: 'balance',
            }}
          >
            Electrical Engineering undergraduate at Universitas Padjadjaran. I build across Machine Learning, wireless communications, and autonomous robotics, with hands-on IoT experience.
          </p>
        </motion.div>
      </motion.div>

      {/* Subtle centered scroll cue */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: isScrolled || !revealReady ? 0 : 0.72, y: isScrolled ? 8 : 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
        style={{
          position: 'absolute',
          bottom: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        <div className="scroll-cue-track">
          <div className="scroll-cue-runner" />
        </div>
      </motion.div>
    </section>
  );
}
