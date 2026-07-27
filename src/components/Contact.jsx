import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" style={{
      backgroundColor: 'var(--bg-secondary)',
      padding: '120px 40px',
      position: 'relative',
      zIndex: 2,
      borderTop: '1px solid var(--border-light)'
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: '24px', letterSpacing: '-0.04em' }}>
          Let's create something <span style={{ color: 'var(--accent-primary)', fontStyle: 'italic' }}>insightful.</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '20px', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 60px' }}>
          I'm always open to discussing new ML, Data, and IoT opportunities.
        </p>
        <a href="mailto:zahran24001@mail.unpad.ac.id" style={{
          display: 'inline-block',
          background: 'var(--text-primary)',
          color: 'var(--bg-primary)',
          padding: '20px 40px',
          borderRadius: '99px',
          fontSize: '24px',
          fontWeight: 700,
          textDecoration: 'none',
          transition: 'transform 0.2s ease',
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          zahran24001@mail.unpad.ac.id
        </a>
      </div>
      <footer className="footer-flex" style={{
        marginTop: '120px',
        borderTop: '1px solid var(--border-light)',
        paddingTop: '40px',
        color: 'var(--text-secondary)',
        fontSize: '14px'
      }}>
        <div>&copy; {new Date().getFullYear()} Zahran Fardiaz. All rights reserved.</div>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a href="https://www.linkedin.com/in/zahran-fardiaz/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/Zahran-Fardiaz" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://drive.google.com/file/d/1w0Mj_SWptIk7xSJwuPOAFEaV14Ipm3hf/view?usp=sharing" target="_blank" rel="noopener noreferrer">Resume</a>
        </div>
      </footer>
    </section>
  );
}
