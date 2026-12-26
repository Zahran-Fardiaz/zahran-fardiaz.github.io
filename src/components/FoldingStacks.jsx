import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { LOGO_VIEWBOX, LOGO_PATH_MAIN, LOGO_PATH_CREST } from '../constants/logoPaths';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
const EASE_IN_OUT = [0.65, 0, 0.35, 1];

const ML_TABS = [
  {
    id: 'model',
    label: 'model.py',
    lines: [
      [
        { t: 'model = ', c: '#e5e5ea' },
        { t: 'RandomForest', c: '#c678dd' },
        { t: '(n=', c: '#e5e5ea' },
        { t: '200', c: '#e26d5a' },
        { t: ')', c: '#e5e5ea' },
      ],
      [
        { t: 'model.', c: '#e5e5ea' },
        { t: 'fit', c: '#61afef' },
        { t: '(X_train, y_train)', c: '#e5e5ea' },
      ],
      [
        { t: 'score = ', c: '#e5e5ea' },
        { t: 'cv_score', c: '#61afef' },
        { t: '(model)', c: '#e5e5ea' },
      ],
    ],
    meta: '5 folds · gap < 0.026',
  },
  {
    id: 'shap',
    label: 'shap.py',
    lines: [
      [
        { t: 'exp = shap.', c: '#e5e5ea' },
        { t: 'TreeExplainer', c: '#c678dd' },
        { t: '(m)', c: '#e5e5ea' },
      ],
      [
        { t: 'vals = exp.', c: '#e5e5ea' },
        { t: 'shap_values', c: '#61afef' },
        { t: '(X)', c: '#e5e5ea' },
      ],
      [
        { t: 'audit', c: '#61afef' },
        { t: '(vals, top_k=', c: '#e5e5ea' },
        { t: '5', c: '#e26d5a' },
        { t: ')', c: '#e5e5ea' },
      ],
    ],
    meta: 'xAI · zero leakage',
  },
  {
    id: 'api',
    label: 'api.py',
    lines: [
      [
        { t: '@app.', c: '#a1a1aa' },
        { t: 'post', c: '#61afef' },
        { t: '(', c: '#e5e5ea' },
        { t: '"/predict"', c: '#e26d5a' },
        { t: ')', c: '#e5e5ea' },
      ],
      [
        { t: 'def ', c: '#c678dd' },
        { t: 'score', c: '#61afef' },
        { t: '(req: RiskIn):', c: '#e5e5ea' },
      ],
      [
        { t: '  return ', c: '#c678dd' },
        { t: '{"risk": pred}', c: '#e5e5ea' },
      ],
    ],
    meta: 'FastAPI · 200 OK · 14ms',
  },
];

const STACKS = [
  {
    id: 'engineering',
    title: 'Engineering',
    disciplines: ['Embedded & IoT', 'Wireless Comms', 'Autonomous Robotics', '3D CAD & HIL'],
    description:
      'Designing hardware-grounded systems from edge firmware to wireless channel simulations—spanning closed-loop VEX U robotics in Fusion 360 & Python, 900/1800 MHz rural uplink modeling (RuralLink), and IoT solutions engineering at PT INTI.',
    highlights: [
      {
        title: 'RuralLink Uplink Simulator',
        detail:
          '900/1800 MHz LOS/NLOS Monte Carlo engine — reduced 2 km NLOS outage from 38.9% to 5.7%.',
      },
      {
        title: 'VEX U Autonomous Robotics',
        detail:
          'Skills Champion · Fusion 360 3D CAD chassis, closed-loop PID in VEXcode Python & HIL diagnostics.',
      },
      {
        title: 'PT INTI Solutions Engineering',
        detail:
          'Ongoing IoT solutions engineering internship bridging edge telemetry with field deployments.',
      },
    ],
  },
  {
    id: 'ml-programming',
    title: 'ML & Programming',
    disciplines: [
      'Predictive Modeling',
      'Explainable AI (SHAP)',
      'Data Pipelines & SQL',
      'FastAPI & MLOps',
    ],
    description:
      'Engineering leakage-free machine learning pipelines, behavioral segmentation, and production REST APIs—validated at PIDI DIGDAYA x Bank Indonesia (Top 800 Semifinalist) and across 200+ audited Python lab submissions at Unpad.',
    highlights: [
      {
        title: 'Risk Profiler for MSMEs',
        detail:
          'StratifiedKFold Random Forest (gap < 0.026) with SHAP explainability & FastAPI microservice.',
        targetProjectId: 'risk-profiler',
      },
      {
        title: 'Financial Fraud & Segmentation ML',
        detail:
          'Supervised anomaly classifiers paired with PCA + K-Means customer behavioral clustering.',
        targetProjectId: 'fraud-detection',
      },
      {
        title: 'Python Programming Lab Assistant',
        detail:
          'Audited 200+ submissions across 40 modules, cutting recurring student errors by 45%.',
      },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    disciplines: [
      'Brand Guidelines',
      'Visual Identity Systems',
      'Editorial & Social Layout',
      'Content Operations',
    ],
    description:
      "Crafting cohesive visual identity systems, typography standards, and reusable layout architectures—leading DPM HMTE's Grand Design and co-building BEM Kema FMIPA's brand system reaching 102K+ unique accounts and 2.7M views.",
    highlights: [
      {
        title: 'DPM HMTE Unpad — Grand Design',
        detail:
          'Head of Information Media Bureau · standardized brand guidelines, SOPs, and reusable templates.',
      },
      {
        title: 'BEM Kema FMIPA Brand System',
        detail:
          'Co-developed identity & layout guidelines driving 2.7M views in 90 days across 102K+ accounts.',
      },
      {
        title: 'HMTE Unpad & LED 2024: Archinoda',
        detail:
          'Built main/sub-logo systems and digital campaigns lifting account reach by +85.3%.',
      },
    ],
  },
];

function MLCodePreview({ shouldReduceMotion }) {
  const [activeTabId, setActiveTabId] = useState('model');
  const activeTab = ML_TABS.find((t) => t.id === activeTabId) || ML_TABS[0];

  return (
    <div
      className="folding-code-card"
      onClick={(e) => e.stopPropagation()}
    >
      <div
        role="tablist"
        aria-label="ML code examples"
        className="folding-code-tabs mono"
      >
        {ML_TABS.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={(e) => {
                e.stopPropagation();
                setActiveTabId(tab.id);
              }}
              className={`folding-code-tab ${isActive ? 'folding-code-tab--active-btn' : ''}`}
            >
              {isActive && (
                <motion.span
                  layoutId="folding-ml-tab"
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  aria-hidden="true"
                  className="folding-code-tab-bg"
                />
              )}
              <span className="folding-code-tab-label">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="folding-code-body mono">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          >
            {activeTab.lines.map((line, lIdx) => (
              <div key={lIdx} className="folding-code-line">
                {line.map((tok, tIdx) => (
                  <span key={tIdx} style={{ color: tok.c }}>
                    {tok.t}
                  </span>
                ))}
                {lIdx === activeTab.lines.length - 1 && (
                  <motion.span
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [1, 0, 1] }}
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : { repeat: Infinity, duration: 1.1, ease: 'steps(1)' }
                    }
                    aria-hidden="true"
                    className="folding-code-cursor"
                  />
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="folding-code-footer mono">
          <span className="folding-code-dot" aria-hidden="true" />
          <span>{activeTab.meta}</span>
        </div>
      </div>
    </div>
  );
}

function StackVisualPlate({ stackId, shouldReduceMotion }) {
  if (stackId === 'engineering') {
    const qfnOffsets = [-21, -15, -9, -3, 3, 9, 15, 21];
    const headerYs = [60, 76, 92, 108, 124, 140];
    const mountHoles = [
      [29, 27],
      [291, 27],
      [29, 173],
      [291, 173],
    ];
    const vias = [
      [89, 151],
      [116, 164],
      [128, 163],
      [176, 157],
      [274, 105],
      [270, 137],
      [290, 54],
      [226, 31],
    ];

    return (
      <svg
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="folding-plate-svg"
      >
        <rect width="320" height="200" fill="#0d0e11" />
        {/* Matte dark PCB substrate */}
        <rect
          x="16"
          y="14"
          width="288"
          height="172"
          rx="8"
          fill="#121418"
          stroke="rgba(245,244,240,0.16)"
          strokeWidth="1.2"
        />

        {/* Subtle ground-plane reference grid */}
        <path
          d="M40 34H280M40 166H280"
          stroke="rgba(245,244,240,0.035)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />

        {/* 45-degree chamfered copper traces (no 90-degree bends) */}
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* J1 -> U1 left pads */}
          <path d="M48 60H76L95 79H118" stroke="#E26D5A" strokeWidth="1.8" />
          <path d="M48 76H78L87 85H118" stroke="#E26D5A" strokeWidth="1.25" />
          <path d="M48 92H82L87 97H118" stroke="rgba(245,244,240,0.42)" strokeWidth="1.2" />
          <path d="M48 108H86L91 103H118" stroke="rgba(245,244,240,0.42)" strokeWidth="1.2" />
          <path d="M48 124H84L93 115H118" stroke="#E26D5A" strokeWidth="1.25" />
          <path d="M48 140H78L89 151" stroke="rgba(245,244,240,0.34)" strokeWidth="1.2" />

          {/* U1 top/right -> Y1 crystal & C1 */}
          <path d="M169 64V56L177 48H227L232 53" stroke="#E26D5A" strokeWidth="1.3" />
          <path d="M190 79H246L262 63V53" stroke="#E26D5A" strokeWidth="1.3" />
          <path d="M232 53V37L226 31" stroke="rgba(245,244,240,0.36)" strokeWidth="1.15" />
          <path d="M262 53L267 48H274" stroke="rgba(245,244,240,0.42)" strokeWidth="1.15" />
          <path d="M284 48L290 54" stroke="rgba(245,244,240,0.34)" strokeWidth="1.15" />

          {/* U1 right pads -> R1 / R2 */}
          <path d="M190 103H210L220 113H230" stroke="#E26D5A" strokeWidth="1.25" />
          <path d="M252 113H266L274 105" stroke="rgba(245,244,240,0.38)" strokeWidth="1.2" />
          <path d="M190 115H204L226 137H230" stroke="rgba(245,244,240,0.42)" strokeWidth="1.2" />
          <path d="M252 137H270" stroke="rgba(245,244,240,0.38)" strokeWidth="1.2" />

          {/* U1 bottom pads -> C3 & fanout vias */}
          <path d="M151 136V144L146 149V157" stroke="#E26D5A" strokeWidth="1.3" />
          <path d="M157 136V144L162 149V157" stroke="rgba(245,244,240,0.4)" strokeWidth="1.2" />
          <path d="M162 157H176" stroke="rgba(245,244,240,0.34)" strokeWidth="1.2" />
          <path d="M139 136V152L128 163" stroke="rgba(245,244,240,0.32)" strokeWidth="1.15" />
          <path d="M133 136V147L116 164" stroke="rgba(245,244,240,0.32)" strokeWidth="1.15" />
        </g>

        {/* Vias (annular copper ring + center drill) */}
        {vias.map(([cx, cy]) => (
          <g key={`via-${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="3.1" fill="#121418" stroke="rgba(245,244,240,0.52)" strokeWidth="1.2" />
            <circle cx={cx} cy={cy} r="1.2" fill="#0d0e11" />
          </g>
        ))}

        {/* 4 corner mounting holes */}
        {mountHoles.map(([cx, cy]) => (
          <g key={`hole-${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="6.2" fill="#121418" stroke="rgba(245,244,240,0.38)" strokeWidth="1.4" />
            <circle cx={cx} cy={cy} r="3.2" fill="#0d0e11" />
          </g>
        ))}

        {/* Left 6-pin header J1 (square pin-1 pad) */}
        <rect
          x="38"
          y="50"
          width="20"
          height="100"
          rx="2.5"
          stroke="rgba(245,244,240,0.28)"
          strokeWidth="1"
          fill="rgba(255,255,255,0.015)"
        />
        {headerYs.map((cy, idx) =>
          idx === 0 ? (
            <g key={`pin-${cy}`}>
              <rect
                x="42.5"
                y={cy - 5.5}
                width="11"
                height="11"
                rx="1.5"
                fill="rgba(226,109,90,0.26)"
                stroke="#E26D5A"
                strokeWidth="1.2"
              />
              <circle cx="48" cy={cy} r="2.6" fill="#0d0e11" />
            </g>
          ) : (
            <g key={`pin-${cy}`}>
              <circle
                cx="48"
                cy={cy}
                r="5.3"
                fill="#121418"
                stroke="rgba(245,244,240,0.52)"
                strokeWidth="1.25"
              />
              <circle cx="48" cy={cy} r="2.6" fill="#0d0e11" />
            </g>
          )
        )}

        {/* QFN-32 MCU package U1 */}
        {qfnOffsets.map((offset) => (
          <g key={`qfn-${offset}`}>
            {/* Left */}
            <rect x="116" y={100 + offset - 1.5} width="6" height="3" rx="0.6" fill="rgba(245,244,240,0.6)" />
            {/* Right */}
            <rect x="186" y={100 + offset - 1.5} width="6" height="3" rx="0.6" fill="rgba(245,244,240,0.6)" />
            {/* Top */}
            <rect x={154 + offset - 1.5} y="62" width="3" height="6" rx="0.6" fill="rgba(245,244,240,0.6)" />
            {/* Bottom */}
            <rect x={154 + offset - 1.5} y="132" width="3" height="6" rx="0.6" fill="rgba(245,244,240,0.6)" />
          </g>
        ))}
        <rect
          x="122"
          y="68"
          width="64"
          height="64"
          rx="3"
          fill="#1b1d22"
          stroke="rgba(245,244,240,0.42)"
          strokeWidth="1.2"
        />
        <circle cx="131" cy="77" r="2.1" fill="#E26D5A" />

        {/* Crystal oscillator Y1 */}
        <rect x="229" y="48" width="6" height="10" rx="1" fill="rgba(245,244,240,0.58)" />
        <rect x="259" y="48" width="6" height="10" rx="1" fill="rgba(245,244,240,0.58)" />
        <rect
          x="232"
          y="44"
          width="30"
          height="18"
          rx="2.5"
          fill="#1b1d22"
          stroke="rgba(245,244,240,0.42)"
          strokeWidth="1.1"
        />

        {/* SMD Cap C1 (beside Y1) */}
        <rect x="272" y="44" width="4" height="8" rx="0.8" fill="rgba(245,244,240,0.58)" />
        <rect x="282" y="44" width="4" height="8" rx="0.8" fill="rgba(245,244,240,0.58)" />
        <rect x="276" y="44.8" width="6" height="6.4" rx="0.6" fill="#2a2826" stroke="rgba(245,244,240,0.28)" strokeWidth="0.8" />

        {/* SMD Resistor R1 */}
        <rect x="228" y="109" width="4.5" height="8" rx="0.8" fill="rgba(245,244,240,0.58)" />
        <rect x="249.5" y="109" width="4.5" height="8" rx="0.8" fill="rgba(245,244,240,0.58)" />
        <rect x="232.5" y="109.6" width="17" height="6.8" rx="0.6" fill="#1b1d22" stroke="rgba(226,109,90,0.42)" strokeWidth="0.9" />

        {/* SMD Resistor R2 */}
        <rect x="228" y="133" width="4.5" height="8" rx="0.8" fill="rgba(245,244,240,0.58)" />
        <rect x="249.5" y="133" width="4.5" height="8" rx="0.8" fill="rgba(245,244,240,0.58)" />
        <rect x="232.5" y="133.6" width="17" height="6.8" rx="0.6" fill="#1b1d22" stroke="rgba(245,244,240,0.32)" strokeWidth="0.9" />

        {/* Decoupling Cap C3 */}
        <rect x="144" y="153" width="4" height="8" rx="0.8" fill="rgba(245,244,240,0.58)" />
        <rect x="160" y="153" width="4" height="8" rx="0.8" fill="rgba(245,244,240,0.58)" />
        <rect x="148" y="153.8" width="12" height="6.4" rx="0.6" fill="#2a2826" stroke="rgba(245,244,240,0.28)" strokeWidth="0.8" />

        {/* Minimal silkscreen reference designators */}
        <g fill="rgba(245,244,240,0.58)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          <text x="48" y="45" textAnchor="middle">J1</text>
          <text x="154" y="103" textAnchor="middle" fill="rgba(245,244,240,0.72)">U1</text>
          <text x="247" y="56" textAnchor="middle">Y1</text>
          <text x="279" y="39" textAnchor="middle" fontSize="7.5">C1</text>
          <text x="241" y="104" textAnchor="middle" fontSize="7.5">R1</text>
          <text x="241" y="128" textAnchor="middle" fontSize="7.5">R2</text>
          <text x="154" y="170" textAnchor="middle" fontSize="7.5">C3</text>
        </g>
      </svg>
    );
  }

  if (stackId === 'ml-programming') {
    return <MLCodePreview shouldReduceMotion={shouldReduceMotion} />;
  }

  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="folding-plate-svg"
    >
      <rect width="320" height="200" fill="#121215" />
      {/* Architectural layout grid & baseline guides */}
      <rect x="18" y="18" width="284" height="164" rx="4" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <line x1="168" y1="18" x2="168" y2="182" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="18" y1="126" x2="302" y2="126" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      {/* Actual ZF monogram inside brand frame */}
      <svg x="36" y="42" width="114" height="62" viewBox={LOGO_VIEWBOX}>
        <path d={LOGO_PATH_MAIN} fill="#F5F4F0" />
        <path d={LOGO_PATH_CREST} fill="#E26D5A" />
      </svg>
      {/* Typography specimen bars */}
      <rect x="186" y="48" width="94" height="10" rx="2" fill="rgba(245,244,240,0.88)" />
      <rect x="186" y="68" width="66" height="7" rx="2" fill="rgba(245,244,240,0.42)" />
      <rect x="186" y="84" width="82" height="5" rx="2" fill="rgba(245,244,240,0.2)" />
      <rect x="186" y="96" width="54" height="5" rx="2" fill="rgba(245,244,240,0.16)" />
      {/* Brand palette swatches */}
      <rect x="36" y="142" width="38" height="22" rx="4" fill="#D3D0CB" />
      <rect x="82" y="142" width="38" height="22" rx="4" fill="#E26D5A" />
      <rect x="128" y="142" width="24" height="22" rx="4" fill="#232327" stroke="rgba(255,255,255,0.18)" />
    </svg>
  );
}

function FoldingRow({ stack, isExpanded, onToggle, shouldReduceMotion }) {
  const rowRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 98%', 'start 50%'],
  });

  const smoothFold = useSpring(scrollYProgress, {
    stiffness: 250,
    damping: 32,
    mass: 0.35,
  });

  const rotateX = useTransform(smoothFold, [0, 1], [-68, 0]);
  const y = useTransform(smoothFold, [0, 1], [-24, 0]);
  const scale = useTransform(smoothFold, [0, 1], [0.975, 1]);
  const opacity = useTransform(smoothFold, [0, 0.2, 1], [0.35, 0.92, 1]);
  const shadowOpacity = useTransform(smoothFold, [0, 1], [1, 0]);
  const blurFilter = useTransform(smoothFold, (v) => {
    const amount = Math.max(0, (1 - Math.min(1, v / 0.85)) * 2.2);
    return amount < 0.08 ? 'none' : `blur(${amount.toFixed(2)}px)`;
  });

  const handleJumpToProject = (projectId) => {
    const btn = document.querySelector(`[data-project-open="${projectId}"]`);
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        btn.click();
      }, 420);
      return;
    }
    document.getElementById('selected-work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={rowRef} id={`stack-${stack.id}`} className="folding-row-stage">
      <motion.article
        className={`folding-row-card ${isExpanded ? 'folding-row-card--open' : ''}`}
        style={
          shouldReduceMotion
            ? { transformOrigin: '50% 0%' }
            : {
                rotateX,
                y,
                scale,
                opacity,
                filter: blurFilter,
                transformOrigin: '50% 0%',
              }
        }
      >
        {!shouldReduceMotion && (
          <motion.div
            className="folding-row-shadow"
            aria-hidden="true"
            style={{ opacity: shadowOpacity }}
          />
        )}

        <div
          className="folding-row-trigger"
          onClick={() => onToggle(stack.id)}
        >
          <button
            type="button"
            className="folding-row-title-btn"
            aria-expanded={isExpanded}
            aria-controls={`stack-drawer-${stack.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggle(stack.id);
            }}
          >
            <span className="folding-row-title">{stack.title}</span>
            <span className="folding-row-toggle-hint">
              <span>{isExpanded ? 'Hide highlights' : 'View highlights'}</span>
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.28, ease: EASE_IN_OUT }}
                style={{ display: 'inline-flex' }}
                aria-hidden="true"
              >
                <ChevronDown size={14} strokeWidth={2.2} />
              </motion.span>
            </span>
          </button>

          <ul className="folding-row-tags" aria-label={`${stack.title} focus areas`}>
            {stack.disciplines.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <p className="folding-row-desc">{stack.description}</p>

          <div className="folding-row-visual">
            <StackVisualPlate stackId={stack.id} shouldReduceMotion={shouldReduceMotion} />
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={`stack-drawer-${stack.id}`}
              className="folding-row-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: 'auto',
                opacity: 1,
                transition: {
                  height: { duration: 0.4, ease: EASE_IN_OUT },
                  opacity: { duration: 0.28, delay: 0.08, ease: EASE_OUT_EXPO },
                },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: {
                  height: { duration: 0.34, ease: EASE_IN_OUT },
                  opacity: { duration: 0.18, ease: EASE_IN_OUT },
                },
              }}
            >
              <div className="folding-highlight-grid">
                {stack.highlights.map((item) => (
                  <div key={item.title} className="folding-highlight-item">
                    <h4 className="folding-highlight-title">{item.title}</h4>
                    <p className="folding-highlight-detail">{item.detail}</p>
                    {item.targetProjectId && (
                      <button
                        type="button"
                        className="folding-highlight-link"
                        onClick={() => handleJumpToProject(item.targetProjectId)}
                      >
                        Jump to case study
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </div>
  );
}

export default function FoldingStacks() {
  const [expandedId, setExpandedId] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleSelectCategory = (event) => {
      const catId = event?.detail;
      if (STACKS.some((s) => s.id === catId)) {
        setExpandedId(catId);
      }
    };

    window.addEventListener('portfolio:select-work-category', handleSelectCategory);
    return () => {
      window.removeEventListener('portfolio:select-work-category', handleSelectCategory);
    };
  }, []);

  const handleToggle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="disciplines-heading"
      className="folding-section"
    >
      <div className="folding-inner">
        <div className="folding-header">
          <h2 id="disciplines-heading" className="folding-display-heading">
            DISCIPLINES
          </h2>
        </div>

        <div className="folding-rows-list">
          {STACKS.map((stack) => (
            <FoldingRow
              key={stack.id}
              stack={stack}
              isExpanded={expandedId === stack.id}
              onToggle={handleToggle}
              shouldReduceMotion={Boolean(shouldReduceMotion)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
