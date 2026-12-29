import { useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from 'lucide-react';
import { ENGINEERING_PROJECTS, getEngineeringProject } from '../data/engineeringProjects';
import { EngineeringProjectVisual } from './EngineeringVisuals';

const VISUAL_MODES = {
  rurallink: [
    { id: 'preview', label: 'Live Dashboard' },
    { id: '900', label: '900 MHz NLOS' },
    { id: '1800', label: '1800 MHz NLOS' },
  ],
  'vex-u': [
    { id: 'cad', label: 'Fusion 360 CAD' },
    { id: 'pid', label: 'PID & HIL Telemetry' },
  ],
  max3232: [
    { id: 'all', label: 'Full Schematic' },
    { id: 'signal', label: 'TX / RX Signal Path' },
    { id: 'power', label: 'Charge Pump (±V)' },
  ],
};

function SweepWord({ word, index, total, progress, shouldReduceMotion }) {
  const start = (index / total) * 0.78;
  const end = Math.min(1, start + 0.16);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  if (shouldReduceMotion) {
    return <span className="detail-sweep-word">{word} </span>;
  }

  return (
    <motion.span className="detail-sweep-word" style={{ opacity }}>
      {word}{' '}
    </motion.span>
  );
}

function ColorSweepThesis({ text, shouldReduceMotion }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 86%', 'end 52%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });

  const words = text.split(' ');

  return (
    <div ref={containerRef} className="detail-sweep-block">
      <p className="detail-sweep-text">
        {words.map((word, idx) => (
          <SweepWord
            key={`${word}-${idx}`}
            word={word}
            index={idx}
            total={words.length}
            progress={smoothProgress}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </p>
    </div>
  );
}

export default function ProjectDetailPage({ slug, onNavigate }) {
  const shouldReduceMotion = useReducedMotion();
  const project = getEngineeringProject(slug) || ENGINEERING_PROJECTS[0];
  const modes = VISUAL_MODES[project.visualType] || [];
  const [visualMode, setVisualMode] = useState(() => modes[0]?.id || 'all');

  const stageRef = useRef(null);
  const { scrollYProgress: stageProgress } = useScroll({
    target: stageRef,
    offset: ['start 92%', 'start 24%'],
  });
  const smoothStage = useSpring(stageProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.5,
  });

  // Edge-to-Edge reveal from IMAGE reference video
  const stageScale = useTransform(smoothStage, [0, 1], [0.95, 1]);
  const stageRadius = useTransform(smoothStage, [0, 1], [24, 14]);

  const currentIdx = ENGINEERING_PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = ENGINEERING_PROJECTS[(currentIdx + 1) % ENGINEERING_PROJECTS.length];

  return (
    <article className="detail-page" aria-labelledby="detail-project-title">
      {/* Top Editorial Header */}
      <div className="detail-shell">
        <div className="detail-nav-row">
          <button
            type="button"
            className="proj-back-btn"
            onClick={() => onNavigate('/projects/engineering')}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Engineering Projects</span>
          </button>

          <span className="detail-status-pill mono">{project.status}</span>
        </div>

        <header className="detail-hero">
          <h1 id="detail-project-title" className="detail-title">
            {project.title}
          </h1>

          <div className="detail-meta-strip mono">
            <span>{project.domain}</span>
            <span className="detail-meta-sep" aria-hidden="true">/</span>
            <span>{project.period}</span>
            <span className="detail-meta-sep" aria-hidden="true">/</span>
            <span>{project.role}</span>
          </div>

          <p className="detail-tagline">{project.tagline}</p>

          {(project.liveUrl || project.githubUrl) && (
            <div className="detail-hero-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary detail-cta-primary"
                >
                  <span>Launch Live Simulator</span>
                  <ArrowUpRight size={15} className="btn-arrow" aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost detail-cta-secondary"
                >
                  <Code2 size={15} aria-hidden="true" />
                  <span>View on GitHub</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </header>
      </div>

      {/* Edge-to-Edge Interactive Technical Blueprint Stage */}
      <section ref={stageRef} className="detail-stage-band" aria-label="Interactive technical diagram">
        <motion.div
          className="detail-stage-frame"
          style={
            shouldReduceMotion
              ? undefined
              : {
                  scale: stageScale,
                  borderRadius: stageRadius,
                }
          }
        >
          <div className="detail-stage-toolbar">
            <span className="detail-stage-readout mono">
              <span className="proj-overlay-dot" aria-hidden="true" />
              {project.telemetryTag}
            </span>

            {modes.length > 0 && (
              <div className="detail-mode-tabs" role="tablist" aria-label="Diagram inspection mode">
                {modes.map((m) => {
                  const isActive = visualMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`detail-mode-btn mono ${isActive ? 'detail-mode-btn--active' : ''}`}
                      onClick={() => setVisualMode(m.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={`detail-mode-${project.slug}`}
                          transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                          className="detail-mode-bg"
                          aria-hidden="true"
                        />
                      )}
                      <span className="detail-mode-label">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div
            className={`detail-stage-canvas ${
              visualMode === 'preview' && project.thumbnail ? 'detail-stage-canvas--media' : ''
            }`}
          >
            {visualMode === 'preview' && project.thumbnail ? (
              <figure className="detail-stage-figure">
                <img
                  src={project.thumbnail}
                  alt={project.thumbnailAlt || project.title}
                  className="detail-stage-img"
                />
              </figure>
            ) : (
              <EngineeringProjectVisual
                visualType={project.visualType}
                mode={visualMode}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
                className="detail-stage-svg"
              />
            )}
          </div>
        </motion.div>
      </section>

      {/* Main Content Shell */}
      <div className="detail-shell">
        {/* Scroll-Driven Color Sweep Thesis (TEXT reference video) */}
        <ColorSweepThesis
          text={project.thesis}
          shouldReduceMotion={Boolean(shouldReduceMotion)}
        />

        {/* Hairline-Divided Key Outcomes Strip */}
        <div className="detail-outcomes-grid" aria-label="Key project metrics">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="detail-outcome-cell">
              <span className="detail-outcome-val">{metric.value}</span>
              <span className="detail-outcome-lbl">{metric.label}</span>
              <span className="detail-outcome-note">{metric.note}</span>
            </div>
          ))}
        </div>

        {/* Sticky Spec Ledger + Scrolling Deep-Dive Writeup */}
        <div className="detail-body-grid">
          <aside className="detail-spec-rail" aria-label="Technical specifications">
            <h2 className="detail-spec-heading">Specifications</h2>
            <dl className="detail-spec-list">
              {project.specs.map((spec) => (
                <div key={spec.label} className="detail-spec-row">
                  <dt className="detail-spec-term mono">{spec.label}</dt>
                  <dd className="detail-spec-val">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="detail-stack-wrap">
              <span className="detail-spec-term mono">Tools &amp; Stack</span>
              <div className="detail-stack-chips">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <div className="detail-prose-col">
            {project.sections.map((sec) => (
              <section key={sec.heading} className="detail-prose-section">
                <h2 className="detail-prose-heading">{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="detail-prose-p">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* Inverted Warm-Stone Next Project Footer Band */}
      <section className="detail-next-band" aria-label="Next engineering project">
        <div className="detail-next-inner">
          <div className="detail-next-meta mono">
            <span>Next Engineering Project</span>
            <span>{nextProject.period}</span>
          </div>

          <a
            href={`#/projects/engineering/${nextProject.slug}`}
            className="detail-next-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/projects/engineering/${nextProject.slug}`);
            }}
          >
            <span className="detail-next-title">{nextProject.title}</span>
            <span className="detail-next-arrow-btn" aria-hidden="true">
              <ArrowRight size={22} />
            </span>
          </a>

          <div className="detail-next-foot">
            <p className="detail-next-tagline">{nextProject.tagline}</p>
            <button
              type="button"
              className="detail-all-btn"
              onClick={() => onNavigate('/projects/engineering')}
            >
              All Engineering Projects
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
