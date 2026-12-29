import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
const EASE_IN_OUT = [0.65, 0, 0.35, 1];

const EXPERIENCES = [
  // Professional (0..2)
  {
    id: 'pt-inti',
    track: 'professional',
    org: 'PT INTI (Persero)',
    role: 'Solutions Engineering Intern',
    period: 'Dec 2026 – Present',
    summary:
      'Solutions engineering internship bridging edge IoT telemetry, hardware integration, and scalable field deployments for telecommunications infrastructure.',
    chips: ['IoT Systems', 'Edge Telemetry', 'Solutions Eng', 'Field Deploy'],
  },
  {
    id: 'vex-u',
    track: 'professional',
    org: 'VEX U Universitas Padjadjaran',
    role: 'Robot Designer & Autonomous Programmer',
    period: 'Aug 2026 – Present',
    summary:
      'Designed 3D CAD chassis, intake, and lift assemblies in Autodesk Fusion 360. Developed closed-loop PID routines in VEXcode Python and ran HIL diagnostics to sharpen positioning accuracy.',
    chips: ['Fusion 360 CAD', 'VEXcode Python', 'Closed-Loop PID', 'HIL Testing'],
  },
  {
    id: 'python-lab',
    track: 'professional',
    org: 'Universitas Padjadjaran',
    role: 'Programming Laboratory Assistant (Python)',
    period: 'Aug 2025 – Dec 2025',
    summary:
      'Audited 200+ Python submissions across 40 modules and mentored 5 engineering students in algorithms and debugging, lifting average performance to 93%.',
    chips: ['Python', '200+ Audits', '40 Modules', '93% Avg'],
  },
  // Organization (3..8)
  {
    id: 'dpm-hmte',
    track: 'organization',
    org: 'DPM HMTE Universitas Padjadjaran',
    role: 'Head of Information Media Bureau',
    period: 'Jan 2026 – Present',
    impactValue: 'Grand Design',
    impactLabel: 'Brand guidelines & SOPs',
    summary:
      'Leading the Information Media Bureau and authoring the organization’s Grand Design—standardizing brand guidelines, SOPs, and reusable visual templates.',
    chips: ['Brand Guidelines', 'SOPs', 'Visual Systems', 'Templates'],
  },
  {
    id: 'bem-fmipa',
    track: 'organization',
    org: 'BEM Kema FMIPA Universitas Padjadjaran',
    role: 'Media Information Staff',
    period: 'Mar 2025 – Mar 2026',
    impactValue: '2.7M',
    impactLabel: 'Views in 90 days · 102K+ accounts',
    summary:
      'Co-developed the organization’s design system and brand guidelines spanning carousels, Reels covers, and integrated feeds with 93.4% engagement.',
    chips: ['102K+ Accounts', '93.4% Engagement', 'Design System', 'Editorial'],
  },
  {
    id: 'hmte-media',
    track: 'organization',
    org: 'HMTE Universitas Padjadjaran',
    role: 'Media Information Staff (Hybrid)',
    period: 'Jan 2025 – Dec 2025',
    impactValue: '+85.3%',
    impactLabel: 'Reach growth · 42.2K accounts',
    summary:
      'Built cohesive logo systems and campaign visual identities across social channels, driving 6.7K organic interactions.',
    chips: ['42.2K Accounts', 'Logo Systems', '6.7K Interactions', 'Campaigns'],
  },
  {
    id: 'pkmt-ugts',
    track: 'organization',
    org: 'PKMT Unpad Goes to School 2025',
    role: 'Vice Project Officer',
    period: 'Dec 2024 – Feb 2025',
    impactValue: '150%',
    impactLabel: 'Attendance target · IDR 10M+',
    summary:
      'Directed cross-division execution and sponsorship strategy for university outreach, securing IDR 10M+ in sponsorships.',
    chips: ['IDR 10M+ Sponsors', 'Strategy', 'Operations', 'Leadership'],
  },
  {
    id: 'tasik-edufest',
    track: 'organization',
    org: 'Tasik Edufest 2025',
    role: 'Staff of Sponsorship',
    period: 'Dec 2024 – Jan 2025',
    impactValue: 'IDR 25M+',
    impactLabel: '19 sponsors closed',
    summary:
      'Managed end-to-end partner pitching, deck customization, and contract negotiation across regional education sponsors.',
    chips: ['19 Sponsors', 'Partnerships', 'Negotiation', 'Outreach'],
  },
  {
    id: 'archinoda',
    track: 'organization',
    org: 'HMTE · FUTURA & LED 2024',
    role: 'PR Staff & Head of Design Subdivision',
    period: 'Sep 2024 – Jan 2025',
    impactValue: 'Archinoda',
    impactLabel: 'LED 2024 Design Lead · FUTURA PR',
    summary:
      'Led visual identity and design operations for LED 2024: Archinoda (@archinoda.te) alongside nationwide public relations campaigns for FUTURA 2024.',
    chips: ['@archinoda.te', 'Brand Identity', 'Nationwide PR', 'Event Design'],
  },
];

const PRO_COUNT = EXPERIENCES.filter((e) => e.track === 'professional').length;
const ORG_COUNT = EXPERIENCES.length - PRO_COUNT;
const EDGE_HOLD = 0.085;

// Map scroll progress [0, 1] -> card index [0, N-1] with flat dwell plateaus on
// the first and last cards and a gentle deceleration pocket around every card.
function progressToCardFloat(progress) {
  const maxIdx = EXPERIENCES.length - 1;
  if (progress <= EDGE_HOLD) return 0;
  if (progress >= 1 - EDGE_HOLD) return maxIdx;

  const normalized = (progress - EDGE_HOLD) / (1 - 2 * EDGE_HOLD);
  const raw = normalized * maxIdx;
  const base = Math.floor(raw);
  const frac = raw - base;
  const smooth = frac * frac * (3 - 2 * frac);
  return Math.min(maxIdx, base + frac * 0.4 + smooth * 0.6);
}

function useHeaderToneSync(sectionRef, activeTrack) {
  const lastDetailRef = useRef(null);

  useEffect(() => {
    const dispatchIfChanged = (detail) => {
      if (lastDetailRef.current === detail) return;
      lastDetailRef.current = detail;
      window.dispatchEvent(new CustomEvent('portfolio:header-tone', { detail }));
    };

    const updateTone = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inHeaderBand = rect.top <= 52 && rect.bottom > 76;
      dispatchIfChanged(inHeaderBand && activeTrack === 'organization' ? 'light' : 'auto');
    };

    updateTone();
    window.addEventListener('scroll', updateTone, { passive: true });
    window.addEventListener('resize', updateTone, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateTone);
      window.removeEventListener('resize', updateTone);
      dispatchIfChanged('auto');
    };
  }, [sectionRef, activeTrack]);
}

function DiagonalCard({
  item,
  index,
  activeFloat,
  isActive,
  onSelect,
  spreadX,
  spreadY,
}) {
  const isOrg = item.track === 'organization';
  const isLastPro = index === PRO_COUNT - 1;

  const x = useTransform(activeFloat, (v) => (index - v) * spreadX);
  const y = useTransform(activeFloat, (v) => (index - v) * -spreadY);
  const scale = useTransform(activeFloat, (v) => {
    const dist = Math.min(1.2, Math.abs(index - v));
    return 1 - dist * 0.13;
  });
  const rotate = useTransform(activeFloat, (v) => (index - v) * 1.85);
  const opacity = useTransform(activeFloat, (v) => {
    const dist = Math.abs(index - v);
    if (dist >= 1.7) return 0;
    return Math.max(0, 1 - dist * 0.62);
  });
  const visibility = useTransform(activeFloat, (v) =>
    Math.abs(index - v) >= 1.75 ? 'hidden' : 'visible'
  );
  const pointerEvents = useTransform(activeFloat, (v) =>
    Math.abs(index - v) >= 1.45 ? 'none' : 'auto'
  );
  const filter = useTransform(activeFloat, (v) => {
    const dist = Math.abs(index - v);
    if (dist < 0.08 || dist >= 1.7) return 'none';
    const px = Math.min(2.0, ((dist - 0.08) / 0.92) * 2.0);
    return `blur(${px.toFixed(1)}px)`;
  });
  const zIndex = useTransform(activeFloat, (v) => {
    const dist = Math.abs(index - v);
    return Math.round(20 - dist * 6);
  });

  // Smoothstep focus curve for continuous chamfer + accent transitions
  const focus = useTransform(activeFloat, (v) => {
    const dist = Math.abs(index - v);
    const t = Math.max(0, Math.min(1, 1 - dist / 0.72));
    return t * t * (3 - 2 * t);
  });

  const clipPath = useTransform(focus, (f) => {
    if (f <= 0.005) return 'none';
    const c = (f * 38).toFixed(1);
    return isOrg
      ? `polygon(${c}px 0, 100% 0, 100% 100%, 0 100%, 0 ${c}px)`
      : `polygon(0 0, 100% 0, 100% calc(100% - ${c}px), calc(100% - ${c}px) 100%, 0 100%)`;
  });

  // GPU transform shift (avoids per-frame layout reflow from paddingLeft)
  const topShiftX = useTransform(focus, (f) => (isOrg ? f * 26 : 0));
  const accentOpacity = useTransform(focus, [0.32, 1], [0, 1]);
  const accentScale = useTransform(focus, [0.32, 1], [0.68, 1]);

  const stateClass = isActive
    ? isOrg
      ? 'exp-reel-card--active exp-reel-card--active-org'
      : 'exp-reel-card--active exp-reel-card--active-pro'
    : 'exp-reel-card--inactive';

  return (
    <motion.article
      className={`exp-reel-card ${stateClass}`}
      style={{
        x,
        y,
        scale,
        rotate,
        opacity,
        visibility,
        pointerEvents,
        filter,
        zIndex,
        clipPath,
      }}
      onClick={() => {
        if (!isActive) onSelect(index);
      }}
      role="button"
      tabIndex={isActive ? 0 : -1}
      aria-label={`${item.role} at ${item.org}, ${item.period}`}
      aria-current={isActive ? 'true' : undefined}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(index);
        }
      }}
    >
      <motion.div
        className="exp-reel-card-top mono"
        style={{ x: topShiftX }}
      >
        <span className="exp-reel-card-period">{item.period}</span>
      </motion.div>

      <div className="exp-reel-card-main">
        {isOrg && item.impactValue && (
          <div className="exp-org-impact">
            <span className="exp-org-impact-val">{item.impactValue}</span>
            <span className="exp-org-impact-lbl">{item.impactLabel}</span>
          </div>
        )}
        <h3 className="exp-reel-card-role">{item.role}</h3>
        <div className="exp-reel-card-org">{item.org}</div>
        <p className="exp-reel-card-summary">{item.summary}</p>
        <div className="exp-reel-chips">
          {item.chips.map((chip) => (
            <span key={chip} className="exp-reel-chip">
              {chip}
            </span>
          ))}
        </div>
      </div>

      {isLastPro && (
        <div className="exp-reel-card-foot mono">
          <span className="exp-reel-scroll-hint">NEXT: ORGANIZATION ↘</span>
        </div>
      )}

      <motion.svg
        className={`exp-reel-chamfer-accent ${isOrg ? 'exp-reel-chamfer-accent--tl' : ''}`}
        viewBox="0 0 42 42"
        fill="none"
        aria-hidden="true"
        style={{
          opacity: accentOpacity,
          scale: accentScale,
          transformOrigin: isOrg ? 'top left' : 'bottom right',
        }}
      >
        <line
          x1="2"
          y1="40"
          x2="40"
          y2="2"
          stroke={isOrg ? '#E26D5A' : '#b84333'}
          strokeWidth="2.2"
        />
      </motion.svg>
    </motion.article>
  );
}

function DesktopExperienceReel({ viewportWidth }) {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const targetFloat = useTransform(scrollYProgress, progressToCardFloat);
  const activeFloat = useSpring(targetFloat, {
    stiffness: 140,
    damping: 20,
    mass: 0.7,
    restDelta: 0.001,
    restSpeed: 0.001,
  });
  const proFill = useTransform(activeFloat, [0, PRO_COUNT - 1], [0, 1]);
  const orgFill = useTransform(activeFloat, [PRO_COUNT, EXPERIENCES.length - 1], [0, 1]);

  useMotionValueEvent(activeFloat, 'change', (latest) => {
    const rounded = Math.max(0, Math.min(EXPERIENCES.length - 1, Math.round(latest)));
    setActiveIdx((prev) => (prev === rounded ? prev : rounded));
  });

  const activeTrack = activeIdx < PRO_COUNT ? 'professional' : 'organization';
  const themeClass = activeTrack === 'organization' ? 'exp-theme--org' : 'exp-theme--pro';

  useHeaderToneSync(sectionRef, activeTrack);

  const scrollToIndex = (targetIdx) => {
    const maxIdx = EXPERIENCES.length - 1;
    const clamped = Math.max(0, Math.min(maxIdx, targetIdx));
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);

    // Target the comfortable midpoint of the entry/exit dwell plateaus for first & last cards
    let targetProgress;
    if (clamped === 0) {
      targetProgress = EDGE_HOLD * 0.45;
    } else if (clamped === maxIdx) {
      targetProgress = 1 - EDGE_HOLD * 0.45;
    } else {
      targetProgress = EDGE_HOLD + (clamped / maxIdx) * (1 - 2 * EDGE_HOLD);
    }

    const targetScrollY = sectionTop + targetProgress * scrollable;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  const spreadX = Math.max(410, Math.min(520, viewportWidth * 0.41));
  const spreadY = Math.max(125, Math.min(170, viewportWidth * 0.13));

  const proDisplayNum =
    activeTrack === 'professional'
      ? String(activeIdx + 1).padStart(2, '0')
      : String(PRO_COUNT).padStart(2, '0');
  const orgDisplayNum =
    activeTrack === 'organization'
      ? String(activeIdx - PRO_COUNT + 1).padStart(2, '0')
      : '00';

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className={`exp-reel-section ${themeClass}`}
    >
      <div className="exp-reel-sticky">
        {/* Giant Background Track Watermark */}
        <div className="exp-reel-watermark" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activeTrack}
              className="exp-reel-wm-main"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
            >
              {activeTrack === 'professional' ? 'PROFESSIONAL' : 'ORGANIZATION'}
            </motion.span>
          </AnimatePresence>
          <span className="exp-reel-wm-sub">
            {activeTrack === 'professional' ? 'ORGANIZATION' : 'PROFESSIONAL'}
          </span>
        </div>

        {/* Faint Dashed Diagonal Guide */}
        <svg
          className="exp-reel-guide"
          viewBox="0 0 1280 600"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="490"
            x2="1280"
            y2="95"
            stroke={
              activeTrack === 'organization'
                ? 'rgba(184, 67, 51, 0.24)'
                : 'rgba(226, 109, 90, 0.18)'
            }
            strokeWidth="1"
            strokeDasharray="4 8"
          />
        </svg>

        {/* Top Bar */}
        <div className="exp-reel-topbar">
          <h2 id="experience-heading" className="exp-reel-heading">
            EXPERIENCE
          </h2>

          <div className="exp-track-pill" role="tablist" aria-label="Experience tracks">
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'professional'}
              className={`exp-track-btn ${activeTrack === 'professional' ? 'exp-track-btn--active' : ''}`}
              onClick={() => scrollToIndex(0)}
            >
              {activeTrack === 'professional' && (
                <motion.span
                  layoutId="exp-track-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="exp-track-bg"
                  aria-hidden="true"
                />
              )}
              <span className="exp-track-label">
                Professional{' '}
                <span className="exp-track-count mono">{String(PRO_COUNT).padStart(2, '0')}</span>
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'organization'}
              className={`exp-track-btn ${activeTrack === 'organization' ? 'exp-track-btn--active' : ''}`}
              onClick={() => scrollToIndex(PRO_COUNT)}
            >
              {activeTrack === 'organization' && (
                <motion.span
                  layoutId="exp-track-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="exp-track-bg"
                  aria-hidden="true"
                />
              )}
              <span className="exp-track-label">
                Organization{' '}
                <span className="exp-track-count mono">{String(ORG_COUNT).padStart(2, '0')}</span>
              </span>
            </button>
          </div>
        </div>

        {/* Diagonal Scroll Stage */}
        <div className="exp-reel-stage">
          {EXPERIENCES.map((item, idx) => (
            <DiagonalCard
              key={item.id}
              item={item}
              index={idx}
              activeFloat={activeFloat}
              isActive={idx === activeIdx}
              onSelect={scrollToIndex}
              spreadX={spreadX}
              spreadY={spreadY}
            />
          ))}
        </div>

        {/* Bottom Split Dual-Track Rail */}
        <div className="exp-reel-rail">
          <div className="exp-reel-controls">
            <button
              type="button"
              className="btn-icon"
              aria-label="Previous experience"
              disabled={activeIdx === 0}
              onClick={() => scrollToIndex(activeIdx - 1)}
              style={{ opacity: activeIdx === 0 ? 0.35 : 1 }}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn-icon"
              aria-label="Next experience"
              disabled={activeIdx === EXPERIENCES.length - 1}
              onClick={() => scrollToIndex(activeIdx + 1)}
              style={{ opacity: activeIdx === EXPERIENCES.length - 1 ? 0.35 : 1 }}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="exp-rail-split">
            <button
              type="button"
              className={`exp-rail-seg ${activeTrack === 'professional' ? 'exp-rail-seg--active' : ''}`}
              onClick={() => scrollToIndex(0)}
              aria-label="Jump to Professional track"
            >
              <span className="mono exp-rail-seg-lbl">
                PRO {proDisplayNum}/{String(PRO_COUNT).padStart(2, '0')}
              </span>
              <span className="exp-rail-seg-track exp-rail-seg-track--pro">
                <motion.span
                  className="exp-reel-fill"
                  style={{ scaleX: proFill, transformOrigin: '0% 50%' }}
                />
              </span>
            </button>

            <span className="exp-rail-divider" aria-hidden="true" />

            <button
              type="button"
              className={`exp-rail-seg ${activeTrack === 'organization' ? 'exp-rail-seg--active' : ''}`}
              onClick={() => scrollToIndex(PRO_COUNT)}
              aria-label="Jump to Organization track"
            >
              <span className="mono exp-rail-seg-lbl">
                ORG {orgDisplayNum}/{String(ORG_COUNT).padStart(2, '0')}
              </span>
              <span className="exp-rail-seg-track exp-rail-seg-track--org">
                <motion.span
                  className="exp-reel-fill"
                  style={{ scaleX: orgFill, transformOrigin: '0% 50%' }}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileExperienceView() {
  const sectionRef = useRef(null);
  const [track, setTrack] = useState('professional');
  const [idxInTrack, setIdxInTrack] = useState(0);

  const items = EXPERIENCES.filter((e) => e.track === track);
  const current = items[idxInTrack] || items[0];
  const isOrg = track === 'organization';
  const themeClass = isOrg ? 'exp-theme--org' : 'exp-theme--pro';

  useHeaderToneSync(sectionRef, track);

  const switchTrack = (nextTrack) => {
    setTrack(nextTrack);
    setIdxInTrack(0);
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading-mobile"
      className={`exp-mobile-section ${themeClass}`}
    >
      <div className="exp-mobile-inner">
        <div className="exp-mobile-head">
          <h2 id="experience-heading-mobile" className="exp-reel-heading">
            EXPERIENCE
          </h2>

          <div className="exp-track-pill" role="tablist" aria-label="Experience tracks">
            <button
              type="button"
              role="tab"
              aria-selected={track === 'professional'}
              className={`exp-track-btn ${track === 'professional' ? 'exp-track-btn--active' : ''}`}
              onClick={() => switchTrack('professional')}
            >
              {track === 'professional' && (
                <motion.span
                  layoutId="exp-track-pill-mobile"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="exp-track-bg"
                  aria-hidden="true"
                />
              )}
              <span className="exp-track-label">
                Professional{' '}
                <span className="exp-track-count mono">{String(PRO_COUNT).padStart(2, '0')}</span>
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={track === 'organization'}
              className={`exp-track-btn ${track === 'organization' ? 'exp-track-btn--active' : ''}`}
              onClick={() => switchTrack('organization')}
            >
              {track === 'organization' && (
                <motion.span
                  layoutId="exp-track-pill-mobile"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="exp-track-bg"
                  aria-hidden="true"
                />
              )}
              <span className="exp-track-label">
                Organization{' '}
                <span className="exp-track-count mono">{String(ORG_COUNT).padStart(2, '0')}</span>
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={current.id}
            initial={{ opacity: 0, x: 24, y: -8 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -24, y: 8 }}
            transition={{ duration: 0.28, ease: EASE_IN_OUT }}
            className={`exp-reel-card exp-reel-card--active exp-reel-card--mobile ${
              isOrg ? 'exp-reel-card--active-org' : 'exp-reel-card--active-pro'
            }`}
          >
            <div className={`exp-reel-card-top mono ${isOrg ? 'exp-reel-card-top--tl-pad' : ''}`}>
              <span className="exp-reel-card-period">{current.period}</span>
            </div>

            <div className="exp-reel-card-main">
              {isOrg && current.impactValue && (
                <div className="exp-org-impact">
                  <span className="exp-org-impact-val">{current.impactValue}</span>
                  <span className="exp-org-impact-lbl">{current.impactLabel}</span>
                </div>
              )}
              <h3 className="exp-reel-card-role">{current.role}</h3>
              <div className="exp-reel-card-org">{current.org}</div>
              <p className="exp-reel-card-summary">{current.summary}</p>
              <div className="exp-reel-chips">
                {current.chips.map((chip) => (
                  <span key={chip} className="exp-reel-chip">
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            {!isOrg && idxInTrack === items.length - 1 && (
              <div className="exp-reel-card-foot mono">
                <button
                  type="button"
                  className="exp-mobile-next-track"
                  onClick={() => switchTrack('organization')}
                >
                  ORGANIZATION →
                </button>
              </div>
            )}

            {!isOrg ? (
              <svg
                className="exp-reel-chamfer-accent"
                viewBox="0 0 42 42"
                fill="none"
                aria-hidden="true"
              >
                <line x1="2" y1="40" x2="40" y2="2" stroke="#b84333" strokeWidth="2.2" />
              </svg>
            ) : (
              <svg
                className="exp-reel-chamfer-accent exp-reel-chamfer-accent--tl"
                viewBox="0 0 42 42"
                fill="none"
                aria-hidden="true"
              >
                <line x1="2" y1="40" x2="40" y2="2" stroke="#E26D5A" strokeWidth="2.2" />
              </svg>
            )}
          </motion.article>
        </AnimatePresence>

        <div className="exp-mobile-nav">
          <button
            type="button"
            className="btn-icon"
            aria-label="Previous role"
            disabled={idxInTrack === 0}
            onClick={() => setIdxInTrack((i) => Math.max(0, i - 1))}
            style={{ opacity: idxInTrack === 0 ? 0.35 : 1 }}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>

          <div className="exp-mobile-dots" role="tablist" aria-label="Select role">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === idxInTrack}
                aria-label={item.org}
                className={`exp-mobile-dot ${idx === idxInTrack ? 'exp-mobile-dot--active' : ''}`}
                onClick={() => setIdxInTrack(idx)}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-icon"
            aria-label="Next role"
            disabled={idxInTrack === items.length - 1}
            onClick={() => setIdxInTrack((i) => Math.min(items.length - 1, i + 1))}
            style={{ opacity: idxInTrack === items.length - 1 ? 0.35 : 1 }}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Experience() {
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (viewportWidth < 900 || shouldReduceMotion) {
    return <MobileExperienceView />;
  }

  return <DesktopExperienceReel viewportWidth={viewportWidth} />;
}
