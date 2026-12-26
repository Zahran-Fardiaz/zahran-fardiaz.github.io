import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowUp, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

const EMAIL = 'zahran24001@mail.unpad.ac.id';
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  // Subtle magnetic pull on the primary email pill (desktop fine pointer only)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 22 });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleMagneticMove = (e) => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion || !isFinePointer) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-8, Math.min(8, dx * 0.14)));
    rawY.set(Math.max(-6, Math.min(6, dy * 0.18)));
  };

  const handleMagneticLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleCopyEmail = async (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2200);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      confetti({
        particleCount: 22,
        spread: 52,
        startVelocity: 22,
        gravity: 0.9,
        scalar: 0.72,
        ticks: 110,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: ['#E26D5A', '#f5f4f0', '#D3D0CB', '#f09585'],
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        padding: 'clamp(80px, 11vw, 128px) var(--page-pad-x) clamp(32px, 5vw, 48px)',
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid var(--border-light)',
      }}
    >
      <div
        style={{
          maxWidth: '980px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <motion.h2
          initial={{ opacity: 0.96, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
          style={{
            fontSize: 'clamp(2.5rem, 7.2vw, 5.5rem)',
            marginBottom: '22px',
            letterSpacing: '-0.04em',
            lineHeight: 1.02,
            color: 'var(--text-primary)',
          }}
        >
          Let&apos;s create something{' '}
          <span style={{ color: 'var(--accent-primary)', fontStyle: 'italic' }}>
            insightful.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0.96, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.46, delay: 0.05, ease: EASE_OUT_EXPO }}
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
            maxWidth: '580px',
            margin: '0 auto 44px',
            lineHeight: 1.6,
          }}
        >
          I&apos;m always open to discussing new ML, Data, and IoT opportunities.
        </motion.p>

        {/* Dual-Action Magnetic Email Bar */}
        <motion.div
          initial={{ opacity: 0.96, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.46, delay: 0.09, ease: EASE_OUT_EXPO }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div
            onPointerMove={handleMagneticMove}
            onPointerLeave={handleMagneticLeave}
            style={{ display: 'inline-block', padding: '4px' }}
          >
            <motion.a
              href={`mailto:${EMAIL}`}
              style={{
                x: springX,
                y: springY,
                padding: 'clamp(14px, 2vw, 18px) clamp(22px, 3vw, 34px)',
                fontSize: 'clamp(0.95rem, 2.2vw, 1.25rem)',
                letterSpacing: '-0.02em',
                wordBreak: 'break-all',
              }}
              className="btn-primary"
            >
              {EMAIL}
              <ArrowUpRight size={19} className="btn-arrow" aria-hidden="true" />
            </motion.a>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`btn-ghost ${copied ? 'btn-ghost--accent' : ''}`}
            style={{
              padding: 'clamp(13px, 2vw, 17px) 22px',
              fontSize: '14px',
              minWidth: '132px',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -6, opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
                >
                  <Check size={16} aria-hidden="true" />
                  Copied!
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -6, opacity: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
                >
                  <Copy size={15} aria-hidden="true" />
                  Copy email
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      </div>

      <footer
        className="footer-flex"
        style={{
          maxWidth: '1400px',
          margin: 'clamp(72px, 10vw, 112px) auto 0',
          borderTop: '1px solid var(--border-light)',
          paddingTop: '28px',
          color: 'var(--text-secondary)',
          fontSize: '13.5px',
        }}
      >
        <div>&copy; {new Date().getFullYear()} Zahran Fardiaz. All rights reserved.</div>

        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
          <a
            href="https://www.linkedin.com/in/zahran-fardiaz/"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline link-underline--subtle"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Zahran-Fardiaz"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline link-underline--subtle"
          >
            GitHub
          </a>
          <a
            href="https://drive.google.com/file/d/1w0Mj_SWptIk7xSJwuPOAFEaV14Ipm3hf/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline link-underline--subtle"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="link-underline link-underline--subtle"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '13.5px',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            Back to top
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </footer>
    </section>
  );
}
