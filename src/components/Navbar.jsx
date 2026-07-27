import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        padding: '12px 24px',
        borderRadius: '99px',
        fontSize: '14px',
        fontWeight: 600,
      }}
      className="glass-panel"
    >
      <div style={{ display: 'flex', gap: '24px', color: 'var(--text-primary)' }}>
        <a href="#hero">Story</a>
        <a href="#work">In use</a>
        <a href="#services">Weights</a>
        <a href="#contact">Contact</a>
      </div>
      <button style={{
        background: 'var(--text-primary)',
        color: 'var(--bg-primary)',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '99px',
        fontWeight: 700,
        cursor: 'pointer'
      }}>
        Get in touch
      </button>
    </motion.header>
  );
}
