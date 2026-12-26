import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Code2, Database, Cpu, ArrowUpRight, Radio, Server, Activity } from 'lucide-react';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

const SQL_TABS = [
  {
    id: 'insights',
    label: 'insights.sql',
    lines: [
      [
        { t: 'SELECT', c: '#c678dd' },
        { t: ' insights', c: '#e5e5ea' },
      ],
      [
        { t: 'FROM', c: '#c678dd' },
        { t: ' raw_data', c: '#e5e5ea' },
      ],
      [
        { t: 'WHERE', c: '#c678dd' },
        { t: ' impact > ', c: '#e5e5ea' },
        { t: '0.99', c: '#e26d5a' },
        { t: ';', c: '#a1a1aa' },
      ],
    ],
    meta: '3 rows · 12ms · index scan',
  },
  {
    id: 'cohort',
    label: 'cohort.sql',
    lines: [
      [
        { t: 'SELECT', c: '#c678dd' },
        { t: ' segment, ', c: '#e5e5ea' },
        { t: 'AVG', c: '#61afef' },
        { t: '(ltv)', c: '#e5e5ea' },
      ],
      [
        { t: 'FROM', c: '#c678dd' },
        { t: ' msme_clusters', c: '#e5e5ea' },
      ],
      [
        { t: 'GROUP BY', c: '#c678dd' },
        { t: ' 1 ', c: '#e26d5a' },
        { t: 'ORDER BY', c: '#c678dd' },
        { t: ' 2 ', c: '#e26d5a' },
        { t: 'DESC', c: '#c678dd' },
        { t: ';', c: '#a1a1aa' },
      ],
    ],
    meta: '5 clusters · 18ms · PCA-ready',
  },
  {
    id: 'anomaly',
    label: 'anomaly.sql',
    lines: [
      [
        { t: 'SELECT', c: '#c678dd' },
        { t: ' tx_id, risk_score', c: '#e5e5ea' },
      ],
      [
        { t: 'FROM', c: '#c678dd' },
        { t: ' fraud_scored', c: '#e5e5ea' },
      ],
      [
        { t: 'WHERE', c: '#c678dd' },
        { t: ' gap < ', c: '#e5e5ea' },
        { t: '0.026', c: '#e26d5a' },
        { t: ';', c: '#a1a1aa' },
      ],
    ],
    meta: '0 leakage · 9ms · verified',
  },
];

const updateSpotlight = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

export default function BentoServices() {
  const [time, setTime] = useState(() => new Date());
  const [activeSqlTab, setActiveSqlTab] = useState('insights');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) =>
    date.toLocaleTimeString('en-GB', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

  const formatDate = (date) =>
    date.toLocaleDateString('en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });

  const tzLabel = (() => {
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(time);
      return parts.find((p) => p.type === 'timeZoneName')?.value || 'Local';
    } catch {
      return 'Local';
    }
  })();

  const activeQuery = SQL_TABS.find((t) => t.id === activeSqlTab) || SQL_TABS[0];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="services"
      style={{
        backgroundColor: 'var(--bg-primary)',
        padding: 'clamp(72px, 10vw, 120px) var(--page-pad-x)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        className="bento-grid"
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        {/* Intro / Live Clock Card */}
        <motion.div
          onPointerMove={updateSpotlight}
          initial={{ opacity: 0.96, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="glass-panel spotlight-card bento-intro"
          style={{
            padding: 'clamp(28px, 3vw, 40px)',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%',
          }}
        >
          <div>
            <h3
              style={{
                fontSize: 'clamp(1.65rem, 2.5vw, 2.05rem)',
                marginBottom: '16px',
                color: 'var(--accent-primary)',
                lineHeight: 1.15,
              }}
            >
              Data &amp; ML Engineer experienced in building intelligent systems.
            </h3>
            <p
              style={{
                color: 'var(--text-secondary)',
                marginBottom: '28px',
                lineHeight: 1.62,
                fontSize: '15px',
              }}
            >
              If you&apos;re looking to start a new data-driven project, get in touch to discuss your requirements with me in more detail.
            </p>
            <button type="button" onClick={scrollToContact} className="btn-primary">
              Say hello
              <ArrowUpRight size={16} className="btn-arrow" aria-hidden="true" />
            </button>
          </div>

          <div
            style={{
              marginTop: '40px',
              paddingTop: '20px',
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px' }}>
                {formatDate(time)}
              </p>
              <span
                className="mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '11px',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.04em',
                }}
              >
                <span className="status-beacon" style={{ width: '8px', height: '8px' }} aria-hidden="true">
                  <span className="status-beacon-dot" style={{ width: '5px', height: '5px' }} />
                </span>
                {tzLabel}
              </span>
            </div>
            <p
              className="mono"
              style={{
                fontSize: 'clamp(1.75rem, 2.6vw, 2.2rem)',
                fontWeight: 500,
                letterSpacing: '-0.03em',
                color: 'var(--text-primary)',
              }}
            >
              {formatTime(time)}
            </p>
          </div>
        </motion.div>

        {/* Machine Learning Card */}
        <motion.div
          onPointerMove={updateSpotlight}
          initial={{ opacity: 0.96, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, delay: 0.04, ease: EASE_OUT_EXPO }}
          className="glass-panel spotlight-card bento-ml"
          style={{
            padding: 'clamp(24px, 2.6vw, 32px)',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '22px',
            height: '100%',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'var(--accent-soft)',
                  border: '1px solid rgba(226, 109, 90, 0.25)',
                }}
              >
                <Code2 size={19} color="var(--accent-primary)" aria-hidden="true" />
              </div>
              <h4 style={{ fontSize: '20px', color: 'var(--text-primary)' }}>Machine Learning</h4>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.58 }}>
              Designing and deploying robust machine learning models to solve complex real-world challenges.
            </p>
          </div>

          {/* Animated Training Convergence Readout */}
          <div
            style={{
              backgroundColor: 'rgba(12, 12, 14, 0.72)',
              border: '1px solid var(--border-light)',
              borderRadius: '14px',
              padding: '12px 14px',
            }}
          >
            <div
              className="mono"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '11px',
                color: 'var(--text-muted)',
                marginBottom: '8px',
              }}
            >
              <span>StratifiedKFold</span>
              <span style={{ color: 'var(--accent-primary)' }}>gap &lt; 0.026</span>
            </div>
            <svg viewBox="0 0 240 54" style={{ width: '100%', height: '54px', display: 'block' }} aria-hidden="true">
              <defs>
                <linearGradient id="mlCurveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(226, 109, 90, 0.26)" />
                  <stop offset="100%" stopColor="rgba(226, 109, 90, 0)" />
                </linearGradient>
              </defs>
              {/* Subtle reference lines */}
              <line x1="0" y1="14" x2="240" y2="14" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <line x1="0" y1="30" x2="240" y2="30" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <line x1="0" y1="46" x2="240" y2="46" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

              {/* Train loss curve area */}
              <motion.path
                d="M 4 8 C 36 10, 48 34, 86 38 C 122 41, 160 43, 232 46 L 232 54 L 4 54 Z"
                fill="url(#mlCurveFill)"
                initial={{ opacity: 0.7 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5 }}
              />

              {/* Validation dashed reference */}
              <motion.path
                d="M 4 12 C 42 15, 58 36, 98 40 C 138 43, 174 44, 232 47"
                fill="none"
                stroke="rgba(245, 244, 240, 0.34)"
                strokeWidth="1.25"
                strokeDasharray="3 4"
                initial={{ pathLength: 0.85, opacity: 0.75 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              />

              {/* Primary convergence curve */}
              <motion.path
                d="M 4 8 C 36 10, 48 34, 86 38 C 122 41, 160 43, 232 46"
                fill="none"
                stroke="#E26D5A"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0.82 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
              />

              <motion.circle
                cx="232"
                cy="46"
                r="3.5"
                fill="#E26D5A"
                initial={{ opacity: 0.8, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35 }}
              />
            </svg>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'MLflow'].map((tech) => (
              <span key={tech} className="tech-chip">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Data Analytics Card with Interactive SQL Console */}
        <motion.div
          onPointerMove={updateSpotlight}
          initial={{ opacity: 0.96, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="glass-panel spotlight-card spotlight-card--blue bento-da"
          style={{
            padding: 'clamp(24px, 2.6vw, 32px)',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '20px',
            height: '100%',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'var(--accent-blue-soft)',
                  border: '1px solid rgba(59, 130, 246, 0.28)',
                }}
              >
                <Database size={19} color="var(--accent-blue)" aria-hidden="true" />
              </div>
              <h4 style={{ fontSize: '20px', color: 'var(--text-primary)' }}>Data Analytics</h4>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.58 }}>
              Translating raw, unstructured data into clear, actionable insights that drive business decisions.
            </p>
          </div>

          <div
            style={{
              background: '#101114',
              borderRadius: '14px',
              border: '1px solid var(--border-light)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              flexGrow: 1,
            }}
          >
            {/* Interactive Tab Header */}
            <div
              role="tablist"
              aria-label="SQL query examples"
              style={{
                display: 'flex',
                gap: '4px',
                padding: '8px',
                borderBottom: '1px solid var(--border-light)',
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                overflowX: 'auto',
              }}
            >
              {SQL_TABS.map((tab) => {
                const isActive = tab.id === activeSqlTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSqlTab(tab.id)}
                    className="mono"
                    style={{
                      position: 'relative',
                      padding: '4px 9px',
                      borderRadius: '7px',
                      border: 'none',
                      background: 'transparent',
                      color: isActive ? '#f5f4f0' : 'var(--text-muted)',
                      fontSize: '11px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sql-tab"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '7px',
                          backgroundColor: 'rgba(59, 130, 246, 0.18)',
                          border: '1px solid rgba(59, 130, 246, 0.34)',
                          zIndex: 0,
                        }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Query Body */}
            <div
              className="mono"
              style={{
                padding: '16px',
                fontSize: '12.5px',
                lineHeight: 1.68,
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeQuery.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                >
                  {activeQuery.lines.map((line, lIdx) => (
                    <div key={lIdx} style={{ whiteSpace: 'pre-wrap' }}>
                      {line.map((tok, tIdx) => (
                        <span key={tIdx} style={{ color: tok.c }}>
                          {tok.t}
                        </span>
                      ))}
                      {lIdx === activeQuery.lines.length - 1 && (
                        <motion.span
                          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [1, 0, 1] }}
                          transition={
                            shouldReduceMotion
                              ? undefined
                              : { repeat: Infinity, duration: 1.1, ease: 'steps(1)' }
                          }
                          aria-hidden="true"
                          style={{
                            display: 'inline-block',
                            width: '7px',
                            height: '13px',
                            background: 'var(--accent-blue)',
                            marginLeft: '5px',
                            verticalAlign: '-2px',
                            borderRadius: '1px',
                          }}
                        />
                      )}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

              <div
                style={{
                  fontSize: '10.5px',
                  color: '#7aa7f5',
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                  paddingTop: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent-blue)',
                  }}
                />
                {activeQuery.meta}
              </div>
            </div>
          </div>
        </motion.div>

        {/* IoT Card with Animated Edge-to-Cloud Pipeline */}
        <motion.div
          onPointerMove={updateSpotlight}
          initial={{ opacity: 0.96, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="glass-panel spotlight-card bento-iot"
          style={{
            padding: 'clamp(24px, 2.8vw, 32px)',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '24px',
            height: '100%',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'var(--accent-soft)',
                  border: '1px solid rgba(226, 109, 90, 0.25)',
                }}
              >
                <Cpu size={19} color="var(--accent-success)" aria-hidden="true" />
              </div>
              <h4 style={{ fontSize: '20px', color: 'var(--text-primary)' }}>Internet of Things</h4>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.58, maxWidth: '58ch' }}>
              Bridging the gap between edge hardware and cloud analytics to build intelligent sensor networks.
            </p>
          </div>

          {/* Horizontal Telemetry Pipeline Diagram */}
          <div className="iot-pipeline">
            {/* Node 1: ESP32 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  flexShrink: 0,
                  borderRadius: '10px',
                  backgroundColor: 'rgba(226, 109, 90, 0.14)',
                  border: '1px solid rgba(226, 109, 90, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Radio size={16} color="var(--accent-primary)" aria-hidden="true" />
              </div>
              <div>
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  ESP32 Node
                </div>
                <div className="mono" style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                  Edge I/O
                </div>
              </div>
            </div>

            {/* Connector 1 */}
            <svg viewBox="0 0 120 12" style={{ width: '100%', height: '12px', minWidth: '24px' }} aria-hidden="true">
              <line x1="0" y1="6" x2="120" y2="6" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
              <line
                x1="0"
                y1="6"
                x2="120"
                y2="6"
                stroke="#E26D5A"
                strokeWidth="2"
                strokeLinecap="round"
                className="iot-flow-dash"
              />
            </svg>

            {/* Node 2: MQTT Broker */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  flexShrink: 0,
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-hover)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Server size={16} color="#f5f4f0" aria-hidden="true" />
              </div>
              <div>
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  MQTT Broker
                </div>
                <div className="mono" style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                  Telemetry
                </div>
              </div>
            </div>

            {/* Connector 2 */}
            <svg viewBox="0 0 120 12" style={{ width: '100%', height: '12px', minWidth: '24px' }} aria-hidden="true">
              <line x1="0" y1="6" x2="120" y2="6" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
              <line
                x1="0"
                y1="6"
                x2="120"
                y2="6"
                stroke="#3b82f6"
                strokeWidth="2"
                strokeLinecap="round"
                className="iot-flow-dash--reverse"
              />
            </svg>

            {/* Node 3: ML Inference */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  flexShrink: 0,
                  borderRadius: '10px',
                  backgroundColor: 'rgba(59, 130, 246, 0.14)',
                  border: '1px solid rgba(59, 130, 246, 0.32)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Activity size={16} color="var(--accent-blue)" aria-hidden="true" />
              </div>
              <div>
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  ML Inference
                </div>
                <div className="mono" style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                  Cloud API
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['ESP32', 'Arduino', 'Sensors', 'FPGA', 'Raspberry Pi', 'System Architecture'].map((tech) => (
              <span key={tech} className="tech-chip">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
