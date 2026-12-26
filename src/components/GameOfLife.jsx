import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Shuffle, Info, X, StepForward } from 'lucide-react';

const COLS = 38;
const ROWS = 19;
const CELL_COUNT = COLS * ROWS;
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

const SPEEDS = [
  { label: '1x', intervalMs: 190 },
  { label: '2x', intervalMs: 95 },
  { label: '4x', intervalMs: 48 },
];

// Preset patterns centered relative to grid
const PRESETS = [
  { id: 'random', label: 'Random' },
  { id: 'glider', label: 'Glider' },
  { id: 'pulsar', label: 'Pulsar' },
  { id: 'r-pentomino', label: 'R-Pentomino' },
  { id: 'gosper', label: 'Gosper' },
];

const STAMP_PATTERNS = {
  glider: [
    [0, 1], [1, 2], [2, 0], [2, 1], [2, 2],
  ],
  'r-pentomino': [
    [0, 1], [0, 2], [1, 0], [1, 1], [2, 1],
  ],
  pulsar: [
    [0, 2], [0, 3], [0, 4], [0, 8], [0, 9], [0, 10],
    [2, 0], [2, 5], [2, 7], [2, 12],
    [3, 0], [3, 5], [3, 7], [3, 12],
    [4, 0], [4, 5], [4, 7], [4, 12],
    [5, 2], [5, 3], [5, 4], [5, 8], [5, 9], [5, 10],
    [7, 2], [7, 3], [7, 4], [7, 8], [7, 9], [7, 10],
    [8, 0], [8, 5], [8, 7], [8, 12],
    [9, 0], [9, 5], [9, 7], [9, 12],
    [10, 0], [10, 5], [10, 7], [10, 12],
    [12, 2], [12, 3], [12, 4], [12, 8], [12, 9], [12, 10],
  ],
  gosper: [
    [5, 1], [5, 2], [6, 1], [6, 2],
    [5, 11], [6, 11], [7, 11], [4, 12], [8, 12], [3, 13], [9, 13], [3, 14], [9, 14],
    [6, 15], [4, 16], [8, 16], [5, 17], [6, 17], [7, 17], [6, 18],
    [3, 21], [4, 21], [5, 21], [3, 22], [4, 22], [5, 22], [2, 23], [6, 23],
    [1, 25], [2, 25], [6, 25], [7, 25],
    [3, 35], [4, 35], [3, 36], [4, 36],
  ],
};

function createPatternBuffers(presetId) {
  const alive = new Uint8Array(CELL_COUNT);
  const energy = new Float32Array(CELL_COUNT);

  if (presetId === 'empty') {
    return { alive, energy };
  }

  if (presetId === 'random') {
    for (let i = 0; i < CELL_COUNT; i++) {
      if (Math.random() > 0.72) {
        alive[i] = 1;
        energy[i] = 0.85 + Math.random() * 0.15;
      }
    }
    return { alive, energy };
  }

  const coords = STAMP_PATTERNS[presetId] || [];
  if (coords.length === 0) return { alive, energy };

  let maxR = 0;
  let maxC = 0;
  for (const [r, c] of coords) {
    if (r > maxR) maxR = r;
    if (c > maxC) maxC = c;
  }

  const offsetR = Math.floor((ROWS - (maxR + 1)) / 2);
  const offsetC = Math.floor((COLS - (maxC + 1)) / 2);

  for (const [r, c] of coords) {
    const rr = r + offsetR;
    const cc = c + offsetC;
    if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS) {
      const idx = rr * COLS + cc;
      alive[idx] = 1;
      energy[idx] = 1;
    }
  }

  // Add a second glider trailing for visual richness on the glider preset
  if (presetId === 'glider') {
    for (const [r, c] of STAMP_PATTERNS.glider) {
      const rr = r + 2;
      const cc = c + 4;
      if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS) {
        const idx = rr * COLS + cc;
        alive[idx] = 1;
        energy[idx] = 1;
      }
    }
  }

  return { alive, energy };
}

function countAlive(alive) {
  let total = 0;
  for (let i = 0; i < alive.length; i++) {
    total += alive[i];
  }
  return total;
}

export default function GameOfLife() {
  const [running, setRunning] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [aliveCount, setAliveCount] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [activePreset, setActivePreset] = useState('random');
  const [showInfoModal, setShowInfoModal] = useState(false);

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const aliveRef = useRef(new Uint8Array(CELL_COUNT));
  const nextAliveRef = useRef(new Uint8Array(CELL_COUNT));
  const energyRef = useRef(new Float32Array(CELL_COUNT));
  const runningRef = useRef(false);
  const speedMsRef = useRef(SPEEDS[0].intervalMs);
  const hoverCellRef = useRef(-1);
  const paintingRef = useRef({ active: false, value: 1, lastIdx: -1 });
  const visibleRef = useRef(true);
  const tabVisibleRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const drawRef = useRef(null);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    speedMsRef.current = SPEEDS[speedIndex].intervalMs;
  }, [speedIndex]);

  // Step one generation forward
  const stepGeneration = useCallback(() => {
    const cur = aliveRef.current;
    const nxt = nextAliveRef.current;
    const energy = energyRef.current;
    let changed = false;
    let total = 0;

    for (let r = 0; r < ROWS; r++) {
      const rUp = (r - 1 + ROWS) % ROWS;
      const rDn = (r + 1) % ROWS;
      const rowOffset = r * COLS;
      const upOffset = rUp * COLS;
      const dnOffset = rDn * COLS;

      for (let c = 0; c < COLS; c++) {
        const cLt = (c - 1 + COLS) % COLS;
        const cRt = (c + 1) % COLS;
        const idx = rowOffset + c;

        const neighbors =
          cur[upOffset + cLt] + cur[upOffset + c] + cur[upOffset + cRt] +
          cur[rowOffset + cLt] + cur[rowOffset + cRt] +
          cur[dnOffset + cLt] + cur[dnOffset + c] + cur[dnOffset + cRt];

        const wasAlive = cur[idx];
        let isAlive = wasAlive;
        if (neighbors < 2 || neighbors > 3) {
          isAlive = 0;
        } else if (wasAlive === 0 && neighbors === 3) {
          isAlive = 1;
        }

        nxt[idx] = isAlive;
        if (isAlive !== wasAlive) changed = true;

        if (isAlive) {
          total++;
          energy[idx] = wasAlive ? Math.min(energy[idx], 0.92) : 1.0;
        } else if (reducedMotionRef.current) {
          energy[idx] = 0;
        }
      }
    }

    // Swap buffers cleanly (zero allocations)
    aliveRef.current = nxt;
    nextAliveRef.current = cur;

    setGeneration((g) => g + 1);
    setAliveCount(total);
    drawRef.current?.(0);

    if (!changed) {
      runningRef.current = false;
      setRunning(false);
    }
  }, []);

  // Initialize starting random grid cleanly in an effect and paint frame 1 immediately
  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { alive, energy } = createPatternBuffers('random');
    aliveRef.current = alive;
    energyRef.current = energy;
    setAliveCount(countAlive(alive));
    drawRef.current?.(0);
  }, []);

  // Modal Escape key & scroll lock
  useEffect(() => {
    if (!showInfoModal) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowInfoModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showInfoModal]);

  // 60fps Canvas render + simulation loop with offscreen & tab visibility pause
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let lastFrameTime = performance.now();
    let accumulator = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width === 0 || height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRoundedCell = (x, y, w, h, radius) => {
      const r = Math.min(radius, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
      ctx.fill();
    };

    const drawGrid = (dt) => {
      if (width === 0 || height === 0) resize();
      if (width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      const gap = width < 520 ? 2 : 3;
      const cellW = (width - gap * (COLS + 1)) / COLS;
      const cellH = (height - gap * (ROWS + 1)) / ROWS;
      const radius = Math.max(1.5, Math.min(cellW, cellH) * 0.22);

      const alive = aliveRef.current;
      const energy = energyRef.current;
      const decayRate = reducedMotionRef.current ? 1 : dt * 0.0022;
      const hoverIdx = hoverCellRef.current;

      for (let r = 0; r < ROWS; r++) {
        const y = gap + r * (cellH + gap);
        const rowOffset = r * COLS;

        for (let c = 0; c < COLS; c++) {
          const idx = rowOffset + c;
          const x = gap + c * (cellW + gap);
          const isAlive = alive[idx] === 1;

          let e = energy[idx];
          if (isAlive) {
            if (e < 0.9) e = Math.min(0.92, e + dt * 0.004);
            energy[idx] = e;
            // Fresh newborn cells flash slightly warmer coral
            const isFresh = e > 0.94 && !reducedMotionRef.current;
            ctx.fillStyle = isFresh ? '#ff9985' : '#E26D5A';
            drawRoundedCell(x, y, cellW, cellH, radius);
          } else if (e > 0.015 && !reducedMotionRef.current) {
            e = Math.max(0, e - decayRate);
            energy[idx] = e;
            // Smooth dying ember trail back to dark cell
            const alpha = e * 0.42;
            ctx.fillStyle = `rgba(226, 109, 90, ${alpha.toFixed(3)})`;
            drawRoundedCell(x, y, cellW, cellH, radius);
          } else {
            energy[idx] = 0;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
            drawRoundedCell(x, y, cellW, cellH, radius);
          }

          if (idx === hoverIdx) {
            ctx.strokeStyle = 'rgba(245, 244, 240, 0.52)';
            ctx.lineWidth = 1.25;
            ctx.strokeRect(x + 0.5, y + 0.5, Math.max(0, cellW - 1), Math.max(0, cellH - 1));
          }
        }
      }
    };

    const renderFrame = (now) => {
      if (!visibleRef.current || !tabVisibleRef.current) {
        rafId = null;
        return;
      }

      const dt = Math.min(now - lastFrameTime, 80);
      lastFrameTime = now;

      if (runningRef.current) {
        accumulator += dt;
        const interval = speedMsRef.current;
        if (accumulator >= interval) {
          accumulator -= interval;
          stepGeneration();
        }
      } else {
        accumulator = 0;
      }

      drawGrid(dt);
      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId !== null || !visibleRef.current || !tabVisibleRef.current) return;
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };

    drawRef.current = drawGrid;

    resize();
    // Always paint an immediate initial frame so the grid is never blank
    drawGrid(0);
    startLoop();

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (visibleRef.current) {
          startLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    const handleVisibility = () => {
      tabVisibleRef.current = document.visibilityState === 'visible';
      if (tabVisibleRef.current) startLoop();
    };

    const handleResize = () => {
      resize();
      drawGrid(0);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      drawRef.current = null;
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [stepGeneration]);

  const getCellIndexFromPointer = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return -1;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x < 0 || y < 0 || x >= rect.width || y >= rect.height) return -1;
    const col = Math.min(COLS - 1, Math.max(0, Math.floor((x / rect.width) * COLS)));
    const row = Math.min(ROWS - 1, Math.max(0, Math.floor((y / rect.height) * ROWS)));
    return row * COLS + col;
  };

  const paintCell = (idx, value) => {
    if (idx < 0 || idx >= CELL_COUNT) return;
    if (aliveRef.current[idx] === value) return;
    aliveRef.current[idx] = value;
    energyRef.current[idx] = value ? 1 : 0.25;
    setAliveCount(countAlive(aliveRef.current));
    drawRef.current?.(0);
  };

  const handlePointerDown = (e) => {
    const idx = getCellIndexFromPointer(e);
    if (idx < 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const nextValue = aliveRef.current[idx] ? 0 : 1;
    paintingRef.current = { active: true, value: nextValue, lastIdx: idx };
    paintCell(idx, nextValue);
  };

  const handlePointerMove = (e) => {
    const idx = getCellIndexFromPointer(e);
    hoverCellRef.current = idx;
    if (!paintingRef.current.active || idx < 0 || idx === paintingRef.current.lastIdx) return;
    paintingRef.current.lastIdx = idx;
    paintCell(idx, paintingRef.current.value);
  };

  const handlePointerUp = () => {
    paintingRef.current.active = false;
    paintingRef.current.lastIdx = -1;
  };

  const handlePointerLeave = () => {
    hoverCellRef.current = -1;
    paintingRef.current.active = false;
    paintingRef.current.lastIdx = -1;
  };

  const applyPreset = (presetId) => {
    setRunning(false);
    runningRef.current = false;
    setActivePreset(presetId);
    const { alive, energy } = createPatternBuffers(presetId);
    aliveRef.current = alive;
    energyRef.current = energy;
    setGeneration(0);
    setAliveCount(countAlive(alive));
    drawRef.current?.(0);
  };

  const handleClear = () => {
    setRunning(false);
    runningRef.current = false;
    setActivePreset('');
    const { alive, energy } = createPatternBuffers('empty');
    aliveRef.current = alive;
    energyRef.current = energy;
    setGeneration(0);
    setAliveCount(0);
    drawRef.current?.(0);
  };

  const cycleSpeed = () => {
    setSpeedIndex((prev) => (prev + 1) % SPEEDS.length);
  };

  return (
    <section
      ref={sectionRef}
      id="game"
      style={{
        backgroundColor: 'var(--bg-primary)',
        padding: 'clamp(56px, 8vw, 96px) var(--page-pad-x)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
        <div style={{ marginBottom: '36px', textAlign: 'center' }}>
          <h2
            style={{
              fontSize: 'clamp(1.9rem, 3.6vw, 2.5rem)',
              marginBottom: '14px',
              color: 'var(--text-primary)',
            }}
          >
            Conway&apos;s{' '}
            <span style={{ color: 'var(--accent-primary)', fontStyle: 'italic' }}>
              Game of Life
            </span>
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              maxWidth: '620px',
              margin: '0 auto',
              fontSize: '15px',
              lineHeight: 1.65,
            }}
          >
            Psst, want to play with some data? This simulates complex behavior emerging from super simple rules. Go ahead and click or drag on the grid to draw your own patterns, or use the controls below to see what happens!
          </p>
        </div>

        <div
          className="glass-panel"
          style={{
            padding: 'clamp(18px, 3vw, 32px)',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {/* Top Telemetry HUD + Seed Presets */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div
              className="mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '16px',
                fontSize: '12px',
                color: 'var(--text-secondary)',
              }}
            >
              <span>
                GEN{' '}
                <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                  {String(generation).padStart(4, '0')}
                </strong>
              </span>
              <span>
                ALIVE{' '}
                <strong style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>
                  {String(aliveCount).padStart(3, '0')}
                </strong>
              </span>
            </div>

            <div
              role="group"
              aria-label="Seed initialization presets"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}
            >
              {PRESETS.map((preset) => {
                const isActive = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset.id)}
                    className="mono"
                    style={{
                      padding: '5px 10px',
                      borderRadius: '999px',
                      border: isActive
                        ? '1px solid rgba(226, 109, 90, 0.48)'
                        : '1px solid var(--border-light)',
                      backgroundColor: isActive
                        ? 'rgba(226, 109, 90, 0.14)'
                        : 'rgba(255, 255, 255, 0.03)',
                      color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      fontSize: '11px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      transition: 'background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease',
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 60fps HiDPI Canvas Grid */}
          <div
            style={{
              width: '100%',
              backgroundColor: '#101012',
              border: '1px solid var(--border-light)',
              borderRadius: '14px',
              padding: '6px',
              overflow: 'hidden',
            }}
          >
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerLeave}
              aria-label="Interactive Conway's Game of Life grid. Click or drag to paint cells."
              style={{
                display: 'block',
                width: '100%',
                aspectRatio: `${COLS} / ${ROWS}`,
                cursor: 'crosshair',
                touchAction: 'none',
                borderRadius: '8px',
              }}
            />
          </div>

          {/* Controls */}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <button
              type="button"
              onClick={() => setRunning((prev) => !prev)}
              className="btn-ghost btn-ghost--accent"
            >
              {running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              {running ? 'Pause' : 'Start'}
            </button>

            <button
              type="button"
              onClick={() => {
                setRunning(false);
                stepGeneration();
              }}
              className="btn-ghost"
            >
              <StepForward size={16} aria-hidden="true" />
              Step
            </button>

            <button
              type="button"
              onClick={cycleSpeed}
              className="btn-ghost mono"
              aria-label={`Simulation speed ${SPEEDS[speedIndex].label}`}
              style={{ minWidth: '58px' }}
            >
              {SPEEDS[speedIndex].label}
            </button>

            <button
              type="button"
              onClick={() => applyPreset('random')}
              className="btn-ghost"
            >
              <Shuffle size={15} aria-hidden="true" />
              Randomize
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="btn-ghost"
            >
              <RotateCcw size={15} aria-hidden="true" />
              Clear
            </button>

            <button
              type="button"
              onClick={() => setShowInfoModal(true)}
              className="btn-ghost"
            >
              <Info size={15} aria-hidden="true" />
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Info Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showInfoModal && (
              <div
                style={{
                  position: 'fixed',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '20px',
                  zIndex: 9999,
                }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowInfoModal(false)}
                  style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(8, 8, 10, 0.72)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                  }}
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="gol-info-title"
                  initial={{ opacity: 0, scale: 0.95, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  className="glass-panel"
                  style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '520px',
                    padding: 'clamp(26px, 4vw, 40px)',
                    borderRadius: '24px',
                    zIndex: 10000,
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px solid var(--border-hover)',
                    boxShadow: '0 28px 60px -12px rgba(0, 0, 0, 0.65)',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Close Game of Life explanation"
                    onClick={() => setShowInfoModal(false)}
                    className="btn-icon"
                    style={{
                      position: 'absolute',
                      top: '18px',
                      right: '18px',
                    }}
                  >
                    <X size={17} />
                  </button>

                  <h3
                    id="gol-info-title"
                    style={{ fontSize: '24px', marginBottom: '16px', color: 'var(--accent-primary)', paddingRight: '36px' }}
                  >
                    Emergence &amp; Complexity
                  </h3>

                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '14px', fontSize: '15px' }}>
                    This is Conway&apos;s Game of Life! It&apos;s a classic simulation where cells live, die, or multiply based on a few super simple rules, but they end up creating incredibly complex, unpredictable patterns.
                  </p>

                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, fontSize: '15px' }}>
                    I built this with React as a small nod to my work in ML and data. Just like this grid, complex systems, e.g., deep neural networks, IoT sensor networks, rely on simple local rules to produce rich emergent behavior. And choosing a good starting seed here isn&apos;t so different from weight initialization in ML: the right starting conditions can make or break how well a system evolves.
                  </p>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
