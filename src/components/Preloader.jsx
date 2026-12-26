import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LOGO_VIEWBOX, LOGO_PATH_MAIN, LOGO_PATH_CREST } from '../constants/logoPaths';

const EASE_IN_OUT = [0.65, 0, 0.35, 1];
const COMPLETE_MS = 1780;

export default function Preloader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsVisible(false);
    if (onComplete) onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!isVisible) {
      if (!finishedRef.current) {
        finishedRef.current = true;
        if (onComplete) onComplete();
      }
      return;
    }

    const completeTimer = setTimeout(finish, COMPLETE_MS);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finish();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(completeTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVisible, finish, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="presentation"
          onClick={finish}
          initial={{ opacity: 1, y: '0%' }}
          exit={{
            opacity: 0,
            y: '-6%',
            transition: { duration: 0.62, ease: EASE_IN_OUT },
          }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#111113',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            cursor: 'pointer',
          }}
        >
          {/* Phase 2: Atmospheric vertical gradient sweep into warm stone */}
          <motion.div
            aria-hidden="true"
            initial={{ y: '44%' }}
            animate={{ y: '-48%' }}
            transition={{ duration: 1.05, delay: 0.72, ease: EASE_IN_OUT }}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              height: '260%',
              pointerEvents: 'none',
              background: [
                'radial-gradient(ellipse 76% 42% at 50% 42%, rgba(242, 240, 236, 0.48) 0%, rgba(211, 208, 203, 0.14) 58%, transparent 100%)',
                'linear-gradient(180deg, rgba(17, 17, 19, 0) 0%, rgba(160, 157, 152, 0.24) 22%, rgba(211, 208, 203, 0.68) 42%, rgba(211, 208, 203, 0.96) 62%, #D3D0CB 78%, #D3D0CB 100%)',
              ].join(', '),
              zIndex: 1,
            }}
          />

          {/* Phase 1: ZF monogram draws line-by-line, floods solid, then softens into sweep */}
          <motion.div
            initial={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            animate={{ opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
            transition={{ duration: 0.55, delay: 1.15, ease: EASE_IN_OUT }}
            style={{
              position: 'relative',
              zIndex: 2,
              width: 'clamp(112px, 13.5vw, 168px)',
              aspectRatio: '1193 / 635',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              viewBox={LOGO_VIEWBOX}
              width="100%"
              height="100%"
              fill="none"
              aria-hidden="true"
              style={{ display: 'block', overflow: 'visible' }}
            >
              <defs>
                <clipPath id="preloaderLogoFillClip">
                  <motion.rect
                    x="-20"
                    width="1233"
                    height="675"
                    initial={{ y: 655 }}
                    animate={{ y: -20 }}
                    transition={{ duration: 0.56, delay: 0.46, ease: EASE_IN_OUT }}
                  />
                </clipPath>
              </defs>

              {/* Line-by-line vector stroke trace */}
              <motion.path
                d={LOGO_PATH_MAIN}
                stroke="#ECEAE4"
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.04, ease: EASE_IN_OUT }}
              />
              <motion.path
                d={LOGO_PATH_CREST}
                stroke="#ECEAE4"
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 1 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.56, delay: 0.24, ease: EASE_IN_OUT }}
              />

              {/* Smooth upward solid fill sweeping cleanly inside both paths */}
              <g clipPath="url(#preloaderLogoFillClip)">
                <path d={LOGO_PATH_MAIN} fill="#ECEAE4" />
                <path d={LOGO_PATH_CREST} fill="#ECEAE4" />
              </g>
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
