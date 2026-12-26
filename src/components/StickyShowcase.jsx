import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, ArrowRight, ArrowUpRight, X } from 'lucide-react';

const PROJECTS = [
  {
    id: 'risk-profiler',
    title: 'Automated Credit Risk Assessment & Explainable AI',
    shortTitle: 'Risk Profiler for MSMEs',
    context: 'Top 800 - PIDI Digdaya x Hackathon 2026',
    category: 'ML ENGINEERING',
    year: '2026',
    description:
      'An end-to-end Machine Learning pipeline designed to automate credit risk profiling for MSMEs. Built using a data leakage-free RandomForestClassifier and integrated with the SHAP framework for explainability.',
    tags: ['FastAPI', 'SHAP', 'Random Forest', 'Pydantic'],
    githubUrl: 'https://github.com/Risk-Profiler/risk-profiler-backend',
    status: 'completed',
    meta: [
      { label: 'Context', value: 'Top 800 - PIDI Digdaya x Hackathon 2026' },
      { label: 'Core Tech', value: 'Python, Scikit-Learn, SHAP' },
      { label: 'Deployment', value: 'FastAPI, Pydantic REST API' },
    ],
    sections: [
      {
        heading: 'System Architecture & Modeling',
        content:
          'This project was developed to automate credit risk profiling for Micro, Small, and Medium Enterprises (MSMEs). I built a robust Python pipeline that handles data cleaning and custom financial feature engineering, specifically utilizing QRIS volume and utility delay ratios to capture nuanced financial behaviors.\n\nTo ensure high reliability, the core model utilizes a data leakage-free RandomForestClassifier. The training process incorporates SMOTE for class balancing within a StratifiedKFold validation setup, successfully achieving a generalization gap of less than 0.026.',
      },
      {
        heading: 'Explainability & Deployment',
        content:
          "A major focus of this project was breaking the 'black box' nature of machine learning. I integrated Explainable AI using the SHAP framework to auto-generate natural language risk explanations, providing loan officers with clear, actionable insights into why a specific risk profile was assigned.\n\nFinally, the entire system was packaged and deployed as a production-ready REST API microservice utilizing FastAPI, with Pydantic handling strict schema validation for incoming data requests.",
      },
    ],
  },
  {
    id: 'fraud-detection',
    title: 'Financial Fraud Pipeline & Customer Segmentation',
    shortTitle: 'Financial Fraud Detection ML',
    context: 'Dicoding Academy Capstone',
    category: 'ML ENGINEERING',
    year: '2026',
    description:
      'An end-to-end ML pipeline mitigating financial risk through supervised fraud detection and unsupervised behavioral segmentation utilizing Decision Tree classifiers and K-Means Clustering.',
    tags: ['Random Forest', 'PCA', 'Clustering', 'Joblib'],
    githubUrl: 'https://github.com/zahran-fardiaz/fraud-detection-ml-dicoding',
    status: 'completed',
    meta: [
      { label: 'Context', value: 'Dicoding Academy Capstone' },
      { label: 'Timeline', value: 'May 2026 – Jun 2026' },
      { label: 'Techniques', value: 'Classification, Clustering, PCA' },
    ],
    sections: [
      {
        heading: 'Supervised Fraud Detection',
        content:
          'This pipeline features a robust supervised learning workflow engineered to detect fraudulent transactions. I utilized Random Forest and Decision Tree classifiers as the core algorithms. To combat the inherent class imbalance typical in fraud datasets, I implemented systematic majority-class downsampling and conducted rigorous hyperparameter tuning to eliminate model bias and ensure reliable predictions.',
      },
      {
        heading: 'Unsupervised Customer Segmentation',
        content:
          'Beyond risk mitigation, the pipeline integrates behavioral analytics. I developed an unsupervised learning workflow utilizing K-Means Clustering combined with Principal Component Analysis (PCA). This dual approach effectively reduced dimensionality while segmenting customers based on their transactional behavior patterns.',
      },
      {
        heading: 'Serialization & Production',
        content:
          'To bridge the gap between experimentation and production, all optimal models derived from the pipelines were successfully serialized using Joblib within an .h5 framework, ensuring they are fully prepared for deployment environments.',
      },
    ],
  },
  {
    id: 'analytics-workflow',
    title: 'Business Insights & Quantitative Analytics',
    shortTitle: 'Quantitative Analytics Workflow',
    context: 'Independent Project',
    category: 'ANALYTICS',
    year: 'WIP',
    description:
      'Currently engineering a comprehensive analytics workflow focusing on financial operational metrics, business simulation logic, and interactive data wrangling pipelines.',
    tags: ['Python', 'Excel', 'Data Wrangling'],
    githubUrl: null,
    status: 'wip',
    meta: [
      { label: 'Context', value: 'Independent Project' },
      { label: 'Status', value: 'Under Active Development' },
      { label: 'Core Focus', value: 'Financial Simulations & Wrangling' },
    ],
    sections: [
      {
        heading: 'Analytics & Financial Modeling',
        content:
          'Currently engineering a comprehensive analytics workflow focusing on financial operational metrics, business simulation logic, and interactive data wrangling pipelines using Python and Excel.',
      },
    ],
  },
];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

const updateSpotlight = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

export default function StickyShowcase() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef([]);

  // Observe visible project cards to sync left rail
  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const idx = Number(visible[0].target.dataset.projectIndex);
          if (!Number.isNaN(idx)) {
            setActiveIndex(idx);
          }
        }
      },
      {
        rootMargin: '-22% 0px -38% 0px',
        threshold: [0.2, 0.45, 0.7],
      }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  // Modal Escape key & body scroll lock
  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const scrollToProject = (index) => {
    const target = cardRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setActiveIndex(index);
    }
  };

  return (
    <section
      id="selected-work"
      style={{
        position: 'relative',
        zIndex: 2,
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-light)',
      }}
    >
      <div className="showcase-grid">
        {/* Left Sticky Column with Interactive Project Rail */}
        <div className="showcase-left-sticky">
          <h2
            style={{
              fontSize: 'clamp(2.4rem, 4.8vw, 4.25rem)',
              lineHeight: 1.04,
              letterSpacing: '-0.035em',
              color: 'var(--text-primary)',
              marginBottom: '20px',
            }}
          >
            From{' '}
            <span style={{ color: 'var(--accent-primary)', fontStyle: 'italic' }}>
              raw data
            </span>{' '}
            to{' '}
            <span style={{ color: 'var(--accent-primary)', fontStyle: 'italic' }}>
              intelligent
            </span>
            , scalable systems.
          </h2>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '16px',
              lineHeight: 1.6,
              maxWidth: '42ch',
              marginBottom: '36px',
            }}
          >
            Selected Technical Works &amp; Deployments
          </p>

          {/* Animated Counter + Interactive Project Index Rail */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '420px' }}>
            <div
              className="mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                color: 'var(--text-secondary)',
                letterSpacing: '0.04em',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  overflow: 'hidden',
                  height: '1.25em',
                  lineHeight: '1.25em',
                  color: 'var(--accent-primary)',
                  fontWeight: 600,
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeIndex}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    style={{ display: 'inline-block' }}
                  >
                    {String(activeIndex + 1).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span aria-hidden="true">/</span>
              <span>{String(PROJECTS.length).padStart(2, '0')}</span>
            </div>

            <div
              role="navigation"
              aria-label="Project index"
              style={{
                display: 'flex',
                flexDirection: 'column',
                borderTop: '1px solid var(--border-light)',
              }}
            >
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => scrollToProject(idx)}
                    style={{
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      width: '100%',
                      padding: '13px 12px 13px 14px',
                      border: 'none',
                      borderBottom: '1px solid var(--border-light)',
                      background: isActive ? 'rgba(226, 109, 90, 0.06)' : 'transparent',
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                      textAlign: 'left',
                      fontSize: '14px',
                      fontWeight: isActive ? 600 : 500,
                      cursor: 'pointer',
                      transition: 'color 0.22s ease, background-color 0.22s ease',
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="showcase-active-bar"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: '8px',
                          bottom: '8px',
                          width: '2.5px',
                          borderRadius: '99px',
                          backgroundColor: 'var(--accent-primary)',
                        }}
                      />
                    )}
                    <span style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                      <span
                        className="mono"
                        style={{
                          fontSize: '11px',
                          color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {project.shortTitle}
                      </span>
                    </span>
                    <span
                      className="mono"
                      style={{
                        fontSize: '11px',
                        color: project.status === 'wip' ? 'var(--text-muted)' : 'var(--text-secondary)',
                        flexShrink: 0,
                      }}
                    >
                      {project.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Scrolling Cards */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '32px',
            paddingBlock: '12px 48px',
          }}
        >
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              data-project-index={idx}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onPointerMove={updateSpotlight}
              initial={{ opacity: 0.95, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
              className="spotlight-card"
              style={{
                backgroundColor: 'var(--bg-tertiary)',
                border: '1px solid var(--border-light)',
                borderRadius: '24px',
                padding: 'clamp(26px, 3.2vw, 40px)',
                boxShadow: '0 24px 48px -28px rgba(0, 0, 0, 0.55)',
              }}
            >
              <div
                className="spotlight-inner"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '28px',
                  minHeight: '320px',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '22px',
                    }}
                  >
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <span
                        className="mono"
                        style={{
                          color: 'var(--text-secondary)',
                          fontSize: '12px',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {project.year} / {project.category}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '11.5px',
                          fontWeight: 500,
                          color: project.status === 'wip' ? '#d4d4da' : '#f5f4f0',
                          backgroundColor:
                            project.status === 'wip'
                              ? 'rgba(255, 255, 255, 0.05)'
                              : 'rgba(226, 109, 90, 0.14)',
                          border:
                            project.status === 'wip'
                              ? '1px solid var(--border-light)'
                              : '1px solid rgba(226, 109, 90, 0.28)',
                          padding: '3px 9px',
                          borderRadius: '999px',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            backgroundColor:
                              project.status === 'wip' ? '#a1a1aa' : 'var(--accent-primary)',
                          }}
                        />
                        {project.status === 'wip' ? 'In Progress' : 'Shipped'}
                      </span>
                    </div>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-icon"
                        aria-label={`View ${project.shortTitle} repository on GitHub`}
                        title="View GitHub Repository"
                      >
                        <Code2 size={17} />
                      </a>
                    )}
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.45rem, 2.2vw, 1.8rem)',
                      color: 'var(--text-primary)',
                      marginBottom: '14px',
                      lineHeight: 1.22,
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '15px',
                      lineHeight: 1.65,
                      maxWidth: '58ch',
                    }}
                  >
                    {project.description}
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    data-project-open={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="btn-outline-accent"
                  >
                    Read Case Study
                    <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <div
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 9999,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 'clamp(14px, 3vw, 24px)',
                }}
              >
                {/* Backdrop Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setSelectedProject(null)}
                  style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(8, 8, 10, 0.78)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                  }}
                />

                {/* Modal Card */}
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="case-study-modal-title"
                  initial={{ opacity: 0, scale: 0.96, y: 22 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 14 }}
                  transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
                  style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '760px',
                    maxHeight: '86svh',
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px solid var(--border-hover)',
                    borderRadius: '24px',
                    padding: 'clamp(22px, 4vw, 40px)',
                    boxShadow: '0 32px 72px -12px rgba(0, 0, 0, 0.7)',
                    overflowY: 'auto',
                    zIndex: 10000,
                  }}
                >
                  <button
                    type="button"
                    aria-label="Close project details"
                    onClick={() => setSelectedProject(null)}
                    className="btn-icon"
                    style={{
                      position: 'absolute',
                      top: 'clamp(16px, 2.5vw, 24px)',
                      right: 'clamp(16px, 2.5vw, 24px)',
                    }}
                  >
                    <X size={18} />
                  </button>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: 0.06, ease: EASE_OUT_EXPO }}
                  >
                    <div
                      className="mono"
                      style={{
                        color: 'var(--accent-primary)',
                        fontSize: '12px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        marginBottom: '12px',
                      }}
                    >
                      {selectedProject.year} / {selectedProject.category}
                    </div>

                    <h2
                      id="case-study-modal-title"
                      style={{
                        fontSize: 'clamp(1.5rem, 3vw, 2.05rem)',
                        color: 'var(--text-primary)',
                        lineHeight: 1.2,
                        marginBottom: '24px',
                        paddingRight: '44px',
                      }}
                    >
                      {selectedProject.title}
                    </h2>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: 0.11, ease: EASE_OUT_EXPO }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                      gap: '16px',
                      padding: '18px 20px',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-light)',
                      borderRadius: '16px',
                      marginBottom: '30px',
                    }}
                  >
                    {selectedProject.meta.map((m) => (
                      <div key={m.label}>
                        <div
                          className="mono"
                          style={{
                            color: 'var(--text-muted)',
                            fontSize: '11px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            marginBottom: '4px',
                          }}
                        >
                          {m.label}
                        </div>
                        <div style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 500 }}>
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.34, delay: 0.16, ease: EASE_OUT_EXPO }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '26px', marginBottom: '32px' }}
                  >
                    {selectedProject.sections.map((sec) => (
                      <div key={sec.heading}>
                        <h3 style={{ fontSize: '19px', color: 'var(--accent-primary)', marginBottom: '10px' }}>
                          {sec.heading}
                        </h3>
                        {sec.content.split('\n\n').map((paragraph, pIdx) => (
                          <p
                            key={pIdx}
                            style={{
                              color: 'var(--text-secondary)',
                              fontSize: '15px',
                              lineHeight: 1.72,
                              marginBottom: pIdx === 0 ? '12px' : '0',
                            }}
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    ))}
                  </motion.div>

                  {selectedProject.githubUrl && (
                    <div
                      style={{
                        borderTop: '1px solid var(--border-light)',
                        paddingTop: '22px',
                        display: 'flex',
                        justifyContent: 'flex-end',
                      }}
                    >
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{
                          background: 'var(--accent-primary)',
                          color: '#141416',
                        }}
                      >
                        <Code2 size={17} aria-hidden="true" />
                        View Repository on GitHub
                        <ArrowUpRight size={16} className="btn-arrow" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
