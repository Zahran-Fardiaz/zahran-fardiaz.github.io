import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2 } from 'lucide-react';

export default function StickyShowcase() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const projects = [
    {
      id: 'risk-profiler',
      title: "Automated Credit Risk Assessment & Explainable AI",
      shortTitle: "Risk Profiler for MSMEs",
      context: "Top 800 - PIDI Digdaya x Hackathon 2026",
      category: "ML ENGINEERING",
      year: "2026",
      description: "An end-to-end Machine Learning pipeline designed to automate credit risk profiling for MSMEs. Built using a data leakage-free RandomForestClassifier and integrated with the SHAP framework for explainability.",
      tags: ["FastAPI", "SHAP", "Random Forest", "Pydantic"],
      githubUrl: "https://github.com/Risk-Profiler/risk-profiler-backend",
      status: "completed",
      meta: [
        { label: "Context", value: "Top 800 - PIDI Digdaya x Hackathon 2026" },
        { label: "Core Tech", value: "Python, Scikit-Learn, SHAP" },
        { label: "Deployment", value: "FastAPI, Pydantic REST API" }
      ],
      sections: [
        {
          heading: "System Architecture & Modeling",
          content: "This project was developed to automate credit risk profiling for Micro, Small, and Medium Enterprises (MSMEs). I built a robust Python pipeline that handles data cleaning and custom financial feature engineering, specifically utilizing QRIS volume and utility delay ratios to capture nuanced financial behaviors.\n\nTo ensure high reliability, the core model utilizes a data leakage-free RandomForestClassifier. The training process incorporates SMOTE for class balancing within a StratifiedKFold validation setup, successfully achieving a generalization gap of less than 0.026."
        },
        {
          heading: "Explainability & Deployment",
          content: "A major focus of this project was breaking the 'black box' nature of machine learning. I integrated Explainable AI using the SHAP framework to auto-generate natural language risk explanations, providing loan officers with clear, actionable insights into why a specific risk profile was assigned.\n\nFinally, the entire system was packaged and deployed as a production-ready REST API microservice utilizing FastAPI, with Pydantic handling strict schema validation for incoming data requests."
        }
      ]
    },
    {
      id: 'fraud-detection',
      title: "Financial Fraud Pipeline & Customer Segmentation",
      shortTitle: "Financial Fraud Detection ML",
      context: "Dicoding Academy Capstone",
      category: "ML ENGINEERING",
      year: "2026",
      description: "An end-to-end ML pipeline mitigating financial risk through supervised fraud detection and unsupervised behavioral segmentation utilizing Decision Tree classifiers and K-Means Clustering.",
      tags: ["Random Forest", "PCA", "Clustering", "Joblib"],
      githubUrl: "https://github.com/zahran-fardiaz/fraud-detection-ml-dicoding",
      status: "completed",
      meta: [
        { label: "Context", value: "Dicoding Academy Capstone" },
        { label: "Timeline", value: "May 2026 – Jun 2026" },
        { label: "Techniques", value: "Classification, Clustering, PCA" }
      ],
      sections: [
        {
          heading: "Supervised Fraud Detection",
          content: "This pipeline features a robust supervised learning workflow engineered to detect fraudulent transactions. I utilized Random Forest and Decision Tree classifiers as the core algorithms. To combat the inherent class imbalance typical in fraud datasets, I implemented systematic majority-class downsampling and conducted rigorous hyperparameter tuning to eliminate model bias and ensure reliable predictions."
        },
        {
          heading: "Unsupervised Customer Segmentation",
          content: "Beyond risk mitigation, the pipeline integrates behavioral analytics. I developed an unsupervised learning workflow utilizing K-Means Clustering combined with Principal Component Analysis (PCA). This dual approach effectively reduced dimensionality while segmenting customers based on their transactional behavior patterns."
        },
        {
          heading: "Serialization & Production",
          content: "To bridge the gap between experimentation and production, all optimal models derived from the pipelines were successfully serialized using Joblib within an .h5 framework, ensuring they are fully prepared for deployment environments."
        }
      ]
    },
    {
      id: 'analytics-workflow',
      title: "Business Insights & Quantitative Analytics",
      shortTitle: "Quantitative Analytics Workflow",
      context: "Independent Project",
      category: "ANALYTICS",
      year: "WIP",
      description: "Currently engineering a comprehensive analytics workflow focusing on financial operational metrics, business simulation logic, and interactive data wrangling pipelines.",
      tags: ["Python", "Excel", "Data Wrangling"],
      githubUrl: null,
      status: "wip",
      meta: [
        { label: "Context", value: "Independent Project" },
        { label: "Status", value: "Under Active Development" },
        { label: "Core Focus", value: "Financial Simulations & Wrangling" }
      ],
      sections: [
        {
          heading: "Analytics & Financial Modeling",
          content: "Currently engineering a comprehensive analytics workflow focusing on financial operational metrics, business simulation logic, and interactive data wrangling pipelines using Python and Excel."
        }
      ]
    }
  ];

  return (
    <section id="work" style={{
      position: 'relative',
      zIndex: 2,
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-light)',
    }}>
      <div className="showcase-grid">
        {/* Left Sticky Column */}
        <div className="showcase-left-sticky">
          <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '18px' }}>
            Selected Technical Works & Deployments
          </p>
          <h2 style={{ fontSize: 'min(7vw, 70px)', lineHeight: 1.05, letterSpacing: '-0.03em' }}>
            From <span style={{ color: 'var(--accent-primary)', fontStyle: 'italic' }}>raw data</span> to <span style={{ color: 'var(--accent-primary)', fontStyle: 'italic' }}>intelligent</span>, scalable systems.
          </h2>
        </div>

        {/* Right Scrolling Cards */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '60px',
          paddingTop: '60px',
          paddingBottom: '120px'
        }}>
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              style={{
                backgroundColor: 'var(--bg-tertiary)',
                border: '1px solid var(--border-light)',
                borderRadius: '24px',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '380px',
                opacity: project.status === 'wip' ? 0.65 : 1,
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <span style={{ 
                    fontFamily: 'monospace', 
                    color: 'var(--text-secondary)', 
                    fontSize: '12px',
                    letterSpacing: '1px',
                    textTransform: 'uppercase'
                  }}>
                    {project.year} / {project.category}
                  </span>
                  {project.githubUrl && (
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      style={{ color: 'var(--text-primary)', opacity: 0.7, transition: 'opacity 0.3s' }}
                      title="View GitHub Repository"
                    >
                      <Code2 size={20} />
                    </a>
                  )}
                </div>

                <h3 style={{ fontSize: '28px', color: 'var(--text-primary)', marginBottom: '16px', lineHeight: 1.3 }}>
                  {project.title}
                </h3>
                
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.6, marginBottom: '24px' }}>
                  {project.description}
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                  {project.tags.map(tag => (
                    <span key={tag} style={{
                      padding: '6px 12px',
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--border-light)',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: 'var(--text-secondary)'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  style={{
                    background: 'transparent',
                    color: 'var(--accent-primary)',
                    border: '1px solid var(--accent-primary)',
                    padding: '10px 20px',
                    borderRadius: '99px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'var(--accent-primary)';
                    e.currentTarget.style.color = '#fff';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--accent-primary)';
                  }}
                >
                  Read More &rarr;
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Read More Modal Window */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedProject && (
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)'
              }}
            />

            {/* Modal Window Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '750px',
                maxHeight: '85vh',
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-light)',
                borderRadius: '24px',
                padding: '40px',
                boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
                overflowY: 'auto',
                zIndex: 10000
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute',
                  top: '24px',
                  right: '24px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-light)',
                  color: 'var(--text-primary)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '18px',
                  fontWeight: 300,
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
              >
                &#x2715;
              </button>

              {/* Modal Category & Year */}
              <div style={{
                fontFamily: 'monospace',
                color: 'var(--accent-primary)',
                fontSize: '13px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                marginBottom: '12px'
              }}>
                {selectedProject.year} / {selectedProject.category}
              </div>

              {/* Modal Title */}
              <h2 style={{
                fontSize: '32px',
                color: 'var(--text-primary)',
                lineHeight: 1.25,
                marginBottom: '24px',
                paddingRight: '40px'
              }}>
                {selectedProject.title}
              </h2>

              {/* Meta Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '16px',
                padding: '20px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-light)',
                borderRadius: '16px',
                marginBottom: '32px'
              }}>
                {selectedProject.meta.map((m, idx) => (
                  <div key={idx}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
                      {m.label}
                    </div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 500 }}>
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Detailed Sections */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', marginBottom: '36px' }}>
                {selectedProject.sections.map((sec, idx) => (
                  <div key={idx}>
                    <h3 style={{ fontSize: '20px', color: 'var(--accent-primary)', marginBottom: '12px' }}>
                      {sec.heading}
                    </h3>
                    {sec.content.split('\n\n').map((paragraph, pIdx) => (
                      <p key={pIdx} style={{
                        color: 'var(--text-secondary)',
                        fontSize: '15px',
                        lineHeight: 1.7,
                        marginBottom: pIdx === 0 ? '12px' : '0'
                      }}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {/* Bottom Actions */}
              {selectedProject.githubUrl && (
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: 'var(--accent-primary)',
                      color: '#fff',
                      padding: '12px 24px',
                      borderRadius: '99px',
                      fontWeight: 600,
                      fontSize: '14px',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <Code2 size={18} />
                    View Repository on GitHub &rarr;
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
