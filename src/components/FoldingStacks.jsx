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
    const gndPoints = [
      [45, 88],   // DIN2 (pin 10)
      [22, 146],  // C76 (pin 2)
      [78, 182],  // C79 (pin 2)
      [220, 178], // U11 GND (pin 15)
      [278, 178], // C77 (pin 2)
      [276, 64],  // J4 pin 3
    ];
    const ncPoints = [
      [102, 101], // ROUT2 (pin 9)
      [215, 88],  // DOUT2 (pin 7)
      [215, 101], // RIN2 (pin 8)
    ];
    const leftPins = [
      { y: 56, name: 'DIN1', num: '11', dir: 'in', accent: true },
      { y: 70, name: 'ROUT1', num: '12', dir: 'out', accent: false },
      { y: 88, name: 'DIN2', num: '10', dir: 'in', accent: false },
      { y: 101, name: 'ROUT2', num: '9', dir: 'out', accent: false },
      { y: 119, name: 'C1+', num: '1' },
      { y: 133, name: 'C1-', num: '3' },
      { y: 148, name: 'V+', num: '2' },
      { y: 163, name: 'VCC', num: '16', accent: true },
    ];
    const rightPins = [
      { y: 56, name: 'DOUT1', num: '14', dir: 'out', accent: true },
      { y: 70, name: 'RIN1', num: '13', dir: 'in', accent: false },
      { y: 88, name: 'DOUT2', num: '7', dir: 'out', accent: false },
      { y: 101, name: 'RIN2', num: '8', dir: 'in', accent: false },
      { y: 119, name: 'C2+', num: '4' },
      { y: 133, name: 'C2-', num: '5' },
      { y: 148, name: 'V-', num: '6' },
      { y: 163, name: 'GND', num: '15' },
    ];
    const j4Terminals = [
      { cx: 241, pin: '1', accent: true },
      { cx: 253, pin: '2', accent: false },
      { cx: 265, pin: '3', accent: false },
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
        {/* Matte dark schematic substrate */}
        <rect
          x="10"
          y="8"
          width="300"
          height="184"
          rx="8"
          fill="#121418"
          stroke="rgba(245,244,240,0.16)"
          strokeWidth="1.2"
        />

        {/* Subtle reference drafting grid */}
        <g stroke="rgba(245,244,240,0.032)" strokeWidth="0.8">
          <path d="M10 56H310M10 101H310M10 148H310" strokeDasharray="2 6" />
          <path d="M83 8V192M158 8V192M245 8V192" strokeDasharray="2 6" />
        </g>

        {/* Static schematic nets */}
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Primary TX active path (RS232_TX -> DIN1, DOUT1 -> J4.1) */}
          <path d="M95 56H116" stroke="rgba(226,109,90,0.72)" strokeWidth="1.35" />
          <path d="M200 56H241V38" stroke="rgba(226,109,90,0.72)" strokeWidth="1.35" />

          {/* Primary RX active path (J4.2 -> RIN1, ROUT1 -> RS232_RX) */}
          <path d="M253 38V70H200" stroke="rgba(245,244,240,0.52)" strokeWidth="1.25" />
          <path d="M116 70H95" stroke="rgba(245,244,240,0.52)" strokeWidth="1.25" />

          {/* +3V3_DIG rail -> VCC (pin 16) + C79 decoupling */}
          <path d="M116 163H98V168H56V162" stroke="#E26D5A" strokeWidth="1.25" />
          <path d="M50 162H62" stroke="#E26D5A" strokeWidth="1.4" />
          <path d="M78 168V173M78 178V182" stroke="rgba(245,244,240,0.44)" strokeWidth="1.15" />

          {/* DIN2 (pin 10) -> GND */}
          <path d="M116 88H98V81H45V88" stroke="rgba(245,244,240,0.38)" strokeWidth="1.15" />

          {/* No-connect stubs (pins 9, 7, 8) */}
          <path d="M116 101H102M200 88H215M200 101H215" stroke="rgba(245,244,240,0.34)" strokeWidth="1.1" />

          {/* Charge-pump cap C71 (C1+ pin 1 <-> C1- pin 3) */}
          <path d="M116 119H86M80 119H64V133H116" stroke="rgba(245,244,240,0.44)" strokeWidth="1.15" />

          {/* V+ cap C76 (V+ pin 2 -> C76 -> GND) */}
          <path d="M116 148H38V136M38 130V117H22V146" stroke="rgba(245,244,240,0.44)" strokeWidth="1.15" />

          {/* Charge-pump cap C72 (C2+ pin 4 <-> C2- pin 5) */}
          <path d="M200 119H242M248 119H278V133H200" stroke="rgba(245,244,240,0.44)" strokeWidth="1.15" />

          {/* V- cap C77 (V- pin 6 -> C77 -> GND) */}
          <path d="M200 148H242M248 148H278V178" stroke="rgba(245,244,240,0.44)" strokeWidth="1.15" />

          {/* U11 GND (pin 15) & J4 pin 3 -> GND */}
          <path d="M200 163H220V178" stroke="rgba(245,244,240,0.38)" strokeWidth="1.15" />
          <path d="M265 38V53H276V64" stroke="rgba(245,244,240,0.38)" strokeWidth="1.15" />
        </g>

        {/* Animated RS-232 TX & RX signal pulses */}
        {!shouldReduceMotion && (
          <g strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* TX pulses: RS232_TX -> DIN1 & DOUT1 -> J4.1 */}
            <path d="M95 56H116" stroke="#E26D5A" strokeWidth="1.8" className="schem-tx-pulse" />
            <path d="M200 56H241V38" stroke="#E26D5A" strokeWidth="1.8" className="schem-tx-pulse" />
            {/* RX pulses: J4.2 -> RIN1 & ROUT1 -> RS232_RX */}
            <path d="M253 38V70H200" stroke="#f5f4f0" strokeWidth="1.5" className="schem-rx-pulse" />
            <path d="M116 70H95" stroke="#f5f4f0" strokeWidth="1.5" className="schem-rx-pulse" />
          </g>
        )}

        {/* +3V3_DIG junction dot */}
        <circle cx="78" cy="168" r="1.9" fill="#E26D5A" />

        {/* Capacitors (C71, C72, C77 horizontal; C76, C79 vertical — all 100nF 50V) */}
        <g stroke="rgba(245,244,240,0.82)" strokeWidth="1.45" strokeLinecap="round">
          {/* C71 */}
          <line x1="80" y1="112" x2="80" y2="126" />
          <line x1="86" y1="112" x2="86" y2="126" />
          {/* C76 */}
          <line x1="32" y1="130" x2="44" y2="130" />
          <line x1="32" y1="136" x2="44" y2="136" />
          {/* C79 */}
          <line x1="72" y1="173" x2="84" y2="173" />
          <line x1="72" y1="178" x2="84" y2="178" />
          {/* C72 */}
          <line x1="242" y1="112" x2="242" y2="126" />
          <line x1="248" y1="112" x2="248" y2="126" />
          {/* C77 */}
          <line x1="242" y1="141" x2="242" y2="155" />
          <line x1="248" y1="141" x2="248" y2="155" />
        </g>

        {/* GND earth symbols */}
        {gndPoints.map(([gx, gy]) => (
          <g
            key={`gnd-${gx}-${gy}`}
            stroke="rgba(245,244,240,0.46)"
            strokeWidth="1.15"
            strokeLinecap="round"
          >
            <line x1={gx - 5.5} y1={gy} x2={gx + 5.5} y2={gy} />
            <line x1={gx - 3.4} y1={gy + 2.5} x2={gx + 3.4} y2={gy + 2.5} />
            <line x1={gx - 1.4} y1={gy + 5} x2={gx + 1.4} y2={gy + 5} />
          </g>
        ))}

        {/* No-connect X marks */}
        {ncPoints.map(([nx, ny]) => (
          <g
            key={`nc-${nx}-${ny}`}
            stroke="rgba(226,109,90,0.68)"
            strokeWidth="1.1"
            strokeLinecap="round"
          >
            <line x1={nx - 2.6} y1={ny - 2.6} x2={nx + 2.6} y2={ny + 2.6} />
            <line x1={nx + 2.6} y1={ny - 2.6} x2={nx - 2.6} y2={ny + 2.6} />
          </g>
        ))}

        {/* RS232_TX & RS232_RX port chevron flags */}
        <path
          d="M39 50.5H90L95 56L90 61.5H39L34 56Z"
          fill="#1b1d22"
          stroke="#E26D5A"
          strokeWidth="1.05"
        />
        <path
          d="M39 64.5H90L95 70L90 75.5H39L34 70Z"
          fill="#1b1d22"
          stroke="rgba(245,244,240,0.44)"
          strokeWidth="1.05"
        />

        {/* J4 3-pin screw terminal block (691102710003) */}
        <rect
          x="231"
          y="19"
          width="44"
          height="19"
          rx="2.5"
          fill="#1b1d22"
          stroke="rgba(245,244,240,0.48)"
          strokeWidth="1.15"
        />
        {j4Terminals.map(({ cx, pin, accent }) => (
          <g key={`j4-${pin}`}>
            <circle
              cx={cx}
              cy="28.5"
              r="3.4"
              fill="#121418"
              stroke={accent ? '#E26D5A' : 'rgba(245,244,240,0.58)'}
              strokeWidth="1.1"
            />
            <line
              x1={cx - 2}
              y1="26.5"
              x2={cx + 2}
              y2="30.5"
              stroke={accent ? '#E26D5A' : 'rgba(245,244,240,0.48)'}
              strokeWidth="0.9"
            />
          </g>
        ))}

        {/* U11 MAX3232EIDR IC package */}
        <rect
          x="116"
          y="42"
          width="84"
          height="130"
          rx="3"
          fill="#1b1d22"
          stroke="rgba(245,244,240,0.46)"
          strokeWidth="1.2"
        />
        {/* Pin-1 orientation marker */}
        <circle cx="123" cy="48" r="1.7" fill="#E26D5A" />

        {/* Subtle directional pin chevrons on U11 */}
        {leftPins.map((p) =>
          p.dir ? (
            <polygon
              key={`ldir-${p.num}`}
              points={
                p.dir === 'in'
                  ? `112,${p.y - 2} 116,${p.y} 112,${p.y + 2}`
                  : `116,${p.y - 2} 112,${p.y} 116,${p.y + 2}`
              }
              fill={p.accent ? '#E26D5A' : 'rgba(245,244,240,0.55)'}
            />
          ) : null
        )}
        {rightPins.map((p) =>
          p.dir ? (
            <polygon
              key={`rdir-${p.num}`}
              points={
                p.dir === 'out'
                  ? `200,${p.y - 2} 204,${p.y} 200,${p.y + 2}`
                  : `204,${p.y - 2} 200,${p.y} 204,${p.y + 2}`
              }
              fill={p.accent ? '#E26D5A' : 'rgba(245,244,240,0.55)'}
            />
          ) : null
        )}

        {/* Crisp monospace schematic labels */}
        <g fontFamily="JetBrains Mono, monospace">
          {/* Port labels */}
          <text x="64.5" y="58.1" textAnchor="middle" fontSize="6" fill="#E26D5A" fontWeight="600">
            RS232_TX
          </text>
          <text x="64.5" y="72.1" textAnchor="middle" fontSize="6" fill="rgba(245,244,240,0.88)" fontWeight="600">
            RS232_RX
          </text>
          <text x="56" y="158.5" textAnchor="middle" fontSize="5.8" fill="#E26D5A" fontWeight="600">
            +3V3
          </text>

          {/* IC & connector designators */}
          <text x="116" y="37" fontSize="7.4" fill="rgba(245,244,240,0.82)" fontWeight="600">
            U11
          </text>
          <text x="158" y="183" textAnchor="middle" fontSize="7" fill="rgba(245,244,240,0.68)" fontWeight="500">
            MAX3232EIDR
          </text>
          <text x="231" y="15.5" fontSize="7.4" fill="rgba(245,244,240,0.82)" fontWeight="600">
            J4
          </text>

          {/* Capacitor designators */}
          <g fill="rgba(245,244,240,0.62)" fontSize="6.2">
            <text x="83" y="108.5" textAnchor="middle">C71</text>
            <text x="47" y="135.2">C76</text>
            <text x="87" y="177.5">C79</text>
            <text x="245" y="108.5" textAnchor="middle">C72</text>
            <text x="245" y="164" textAnchor="middle">C77</text>
          </g>

          {/* Pin names inside U11 */}
          {leftPins.map((p) => (
            <text
              key={`lp-${p.num}`}
              x="121"
              y={p.y + 2.1}
              fontSize="6"
              fill={p.accent ? '#E26D5A' : 'rgba(245,244,240,0.72)'}
            >
              {p.name}
            </text>
          ))}
          {rightPins.map((p) => (
            <text
              key={`rp-${p.num}`}
              x="195"
              y={p.y + 2.1}
              textAnchor="end"
              fontSize="6"
              fill={p.accent ? '#E26D5A' : 'rgba(245,244,240,0.72)'}
            >
              {p.name}
            </text>
          ))}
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
