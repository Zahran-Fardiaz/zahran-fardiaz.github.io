import { useState, useCallback, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Shuffle, Info, X } from 'lucide-react';

const numRows = 15;
const numCols = 30;

const operations = [
  [0, 1], [0, -1], [1, -1], [-1, 1],
  [1, 1], [-1, -1], [1, 0], [-1, 0]
];

const generateEmptyGrid = () => {
  return Array.from({ length: numRows }).map(() => Array.from({ length: numCols }).fill(0));
};

const generateRandomGrid = () => {
  return Array.from({ length: numRows }).map(() =>
    Array.from({ length: numCols }).map(() => Math.random() > 0.7 ? 1 : 0)
  );
};

export default function GameOfLife() {
  const [grid, setGrid] = useState(generateRandomGrid);
  const [running, setRunning] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);

  const runningRef = useRef(running);
  runningRef.current = running;

  const runSimulation = useCallback(() => {
    if (!runningRef.current) {
      return;
    }

    setGrid((g) => {
      let nextGrid = generateEmptyGrid();
      let hasChanges = false;
      for (let i = 0; i < numRows; i++) {
        for (let k = 0; k < numCols; k++) {
          let neighbors = 0;
          operations.forEach(([x, y]) => {
            const newI = i + x;
            const newK = k + y;
            if (newI >= 0 && newI < numRows && newK >= 0 && newK < numCols) {
              neighbors += g[newI][newK];
            }
          });

          if (neighbors < 2 || neighbors > 3) {
            nextGrid[i][k] = 0;
          } else if (g[i][k] === 0 && neighbors === 3) {
            nextGrid[i][k] = 1;
          } else {
            nextGrid[i][k] = g[i][k];
          }

          if (nextGrid[i][k] !== g[i][k]) {
            hasChanges = true;
          }
        }
      }

      // Stop auto-running if it settles
      if (!hasChanges) {
        setRunning(false);
      }

      return nextGrid;
    });

    setTimeout(runSimulation, 200); // 5 generations per second
  }, []);

  return (
    <section id="game" style={{
      backgroundColor: 'var(--bg-primary)',
      padding: '80px 40px',
      position: 'relative',
      zIndex: 2,
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
      }}>

        <div style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Conway's <span className="text-gradient">Game of Life</span></h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Psst, want to play with some data? This simulates complex behavior emerging from super simple rules. Go ahead and click the grid to draw your own patterns, or use the controls below to see what happens!
          </p>
        </div>

        <div className="glass-panel" style={{
          padding: '40px',
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px'
        }}>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${numCols}, minmax(0, 1fr))`,
            gap: '2px',
            width: '100%',
            maxWidth: '800px',
            backgroundColor: 'var(--border-light)',
            border: '1px solid var(--border-light)',
            padding: '2px',
            borderRadius: '8px'
          }}>
            {grid.map((rows, i) =>
              rows.map((col, k) => (
                <div
                  key={`${i}-${k}`}
                  onClick={() => {
                    const newGrid = JSON.parse(JSON.stringify(grid));
                    newGrid[i][k] = grid[i][k] ? 0 : 1;
                    setGrid(newGrid);
                  }}
                  style={{
                    aspectRatio: '1/1',
                    backgroundColor: grid[i][k] ? 'var(--accent-primary)' : 'rgba(0,0,0,0.4)',
                    borderRadius: '2px',
                    cursor: 'pointer',
                    transition: 'background-color 0.15s ease',
                    boxShadow: grid[i][k] ? '0 0 8px var(--accent-primary)' : 'none'
                  }}
                />
              ))
            )}
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setRunning(!running);
                if (!running) {
                  runningRef.current = true;
                  runSimulation();
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: running ? 'rgba(226, 109, 90, 0.2)' : 'rgba(226, 109, 90, 0.1)',
                color: 'var(--accent-primary)',
                border: `1px solid ${running ? 'rgba(226, 109, 90, 0.5)' : 'rgba(226, 109, 90, 0.3)'}`,
                padding: '10px 20px',
                borderRadius: '99px',
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
            >
              {running ? <Pause size={18} /> : <Play size={18} />}
              {running ? 'Pause' : 'Start'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setRunning(false);
                setGrid(generateRandomGrid());
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-light)',
                padding: '10px 20px',
                borderRadius: '99px',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              <Shuffle size={18} /> Randomize
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setRunning(false);
                setGrid(generateEmptyGrid());
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-light)',
                padding: '10px 20px',
                borderRadius: '99px',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              <RotateCcw size={18} /> Clear
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowInfoModal(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-light)',
                padding: '10px 20px',
                borderRadius: '99px',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              <Info size={18} /> Learn More
            </motion.button>
          </div>

        </div>
      </div>

      {/* Floating Info Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {showInfoModal && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
          }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowInfoModal(false)}
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(4px)',
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-panel"
              style={{
                position: 'relative',
                width: '90%',
                maxWidth: '500px',
                padding: '40px',
                borderRadius: '24px',
                zIndex: 101,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
              }}
            >
              <button
                onClick={() => setShowInfoModal(false)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
              >
                <X size={24} />
              </button>

              <h3 style={{ fontSize: '24px', marginBottom: '16px', color: 'var(--accent-primary)' }}>
                Emergence & Complexity
              </h3>

              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
                This is Conway's Game of Life! It's a classic simulation where cells live, die, or multiply based on a few super simple rules, but they end up creating incredibly complex, unpredictable patterns.
              </p>

              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                I built this with React as a small nod to my work in ML and data. Just like this grid, complex systems, e.g., deep neural networks, IoT sensor networks, rely on simple local rules to produce rich emergent behavior. And choosing a good starting seed here isn't so different from weight initialization in ML: the right starting conditions can make or break how well a system evolves.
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
