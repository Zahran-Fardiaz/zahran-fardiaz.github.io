import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { DISCIPLINES, ENGINEERING_PROJECTS } from '../data/engineeringProjects';
import { EngineeringProjectVisual } from './EngineeringVisuals';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export default function ProjectsPage({ discipline = 'engineering', onNavigate, onBackHome }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const currentDisc = DISCIPLINES.find((d) => d.id === discipline) || DISCIPLINES[0];
  const isEngineering = currentDisc.id === 'engineering';
  const activeProject = ENGINEERING_PROJECTS[activeIdx] || ENGINEERING_PROJECTS[0];

  return (
    <section className="proj-page" aria-labelledby="projects-page-heading">
      <div className="proj-page-inner">
        {/* Top Wayfinding Row */}
        <div className="proj-topbar">
          <button
            type="button"
            className="proj-back-btn"
            onClick={onBackHome}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>

          {/* Discipline Switcher Pill */}
          <div className="proj-disc-pill" role="tablist" aria-label="Project disciplines">
            {DISCIPLINES.map((disc) => {
              const isSelected = disc.id === currentDisc.id;
              return (
                <button
                  key={disc.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`proj-disc-btn ${isSelected ? 'proj-disc-btn--active' : ''}`}
                  onClick={() => onNavigate(`/projects/${disc.id}`)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="proj-disc-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="proj-disc-bg"
                      aria-hidden="true"
                    />
                  )}
                  <span className="proj-disc-label">
                    {disc.label}
                    {disc.count > 0 && (
                      <span className="proj-disc-count mono">
                        {String(disc.count).padStart(2, '0')}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Display Header (no eyebrow above heading) */}
        <header className="proj-header">
          <h1 id="projects-page-heading" className="proj-display-title">
            {currentDisc.label}
          </h1>
          <p className="proj-header-summary">{currentDisc.summary}</p>
        </header>

        {isEngineering ? (
          <div className="proj-archive-grid">
            {/* Left Column: Interactive Project Rows (Shape Change + Micro-Interaction) */}
            <div className="proj-index-list" role="list" aria-label="Engineering projects">
              {ENGINEERING_PROJECTS.map((project, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <motion.article
                    key={project.slug}
                    role="listitem"
                    className={`proj-index-row ${isSelected ? 'proj-index-row--active' : ''}`}
                    initial={{ opacity: 0.94, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.06,
                      ease: EASE_OUT_EXPO,
                    }}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                  >
                    <a
                      href={`#/projects/engineering/${project.slug}`}
                      className="proj-index-link"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/projects/engineering/${project.slug}`);
                      }}
                    >
                      {/* Inline mobile visual (hidden on desktop where sticky linked preview owns it) */}
                      <div className="proj-row-mobile-visual">
                        {project.thumbnail ? (
                          <div className="proj-thumb-bezel">
                            <img
                              src={project.thumbnail}
                              alt={project.thumbnailAlt || project.title}
                              className="proj-thumb-img"
                              loading="lazy"
                            />
                          </div>
                        ) : (
                          <EngineeringProjectVisual
                            visualType={project.visualType}
                            shouldReduceMotion={Boolean(shouldReduceMotion)}
                          />
                        )}
                      </div>

                      <div className="proj-row-head">
                        <span className="proj-row-domain mono">{project.domain}</span>
                        <span className="proj-row-period mono">{project.period}</span>
                      </div>

                      <div className="proj-row-title-wrap">
                        <h2 className="proj-row-title">{project.title}</h2>
                        <span className="proj-row-enter" aria-hidden="true">
                          <ArrowUpRight size={18} />
                        </span>
                      </div>

                      <p className="proj-row-tagline">{project.tagline}</p>

                      <div className="proj-row-foot">
                        <div className="proj-row-tags">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span key={tag} className="proj-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="proj-row-cta">
                          <span>Inspect</span>
                          <ArrowRight size={14} className="proj-row-cta-arrow" aria-hidden="true" />
                        </span>
                      </div>

                      {/* Signature corner chamfer accent on active/hover */}
                      <svg
                        className="proj-row-chamfer-accent"
                        viewBox="0 0 36 36"
                        fill="none"
                        aria-hidden="true"
                      >
                        <line x1="2" y1="34" x2="34" y2="2" stroke="#E26D5A" strokeWidth="2.2" />
                      </svg>
                    </a>
                  </motion.article>
                );
              })}
            </div>

            {/* Right Column: Sticky Linked Preview Stage + UI Overlay on Hover */}
            <aside className="proj-preview-sticky" aria-label="Selected project preview">
              <div className="proj-preview-frame">
                <a
                  href={`#/projects/engineering/${activeProject.slug}`}
                  className="proj-preview-canvas-link"
                  aria-label={`Open ${activeProject.shortTitle} details`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/projects/engineering/${activeProject.slug}`);
                  }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeProject.slug}
                      className="proj-preview-plate"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                    >
                      {activeProject.thumbnail ? (
                        <div className="proj-thumb-bezel">
                          <img
                            src={activeProject.thumbnail}
                            alt={activeProject.thumbnailAlt || activeProject.title}
                            className="proj-thumb-img"
                          />
                        </div>
                      ) : (
                        <EngineeringProjectVisual
                          visualType={activeProject.visualType}
                          shouldReduceMotion={Boolean(shouldReduceMotion)}
                          className="proj-preview-svg"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* UI Overlay revealed smoothly on hover */}
                  <div className="proj-preview-overlay">
                    <span className="proj-overlay-telemetry mono">
                      <span className="proj-overlay-dot" aria-hidden="true" />
                      {activeProject.telemetryTag}
                    </span>
                    <span className="proj-overlay-action">
                      Open Case Study
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </a>

                {/* Live Key Metrics Strip */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${activeProject.slug}-metrics`}
                    className="proj-preview-meta"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                  >
                    <div className="proj-preview-status-row mono">
                      <span>{activeProject.context}</span>
                      <span className="proj-status-badge">{activeProject.status}</span>
                    </div>

                    <div className="proj-preview-metrics">
                      {activeProject.metrics.map((m) => (
                        <div key={m.label} className="proj-preview-metric">
                          <span className="proj-metric-val">{m.value}</span>
                          <span className="proj-metric-lbl">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </aside>
          </div>
        ) : (
          /* Clean empty state for disciplines queued after Engineering */
          <div className="proj-upcoming-panel">
            <h2 className="proj-upcoming-title">
              {currentDisc.label} archive is queued next.
            </h2>
            <p className="proj-upcoming-desc">
              The dedicated Engineering project archive is live now with full technical breakdowns
              and interactive schematics. {currentDisc.label} case studies are being curated next.
            </p>
            <div className="proj-upcoming-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate('/projects/engineering')}
              >
                Explore Engineering Projects
                <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={onBackHome}
              >
                Back to Portfolio
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
