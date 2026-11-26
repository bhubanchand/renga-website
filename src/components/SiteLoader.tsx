import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface SiteLoaderProps {
  onComplete: () => void;
}

export function SiteLoader({ onComplete }: SiteLoaderProps) {
  const [phase, setPhase] = useState<'loading' | 'gliding' | 'done'>('loading');
  const [glide, setGlide] = useState({ x: 0, y: 0, scale: 1 });
  const logoRef = useRef<HTMLImageElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const triggerGlide = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      if (reduceMotion) {
        setPhase('done');
        onComplete();
        return;
      }

      const targetLogo = document.querySelector('.site-header .brand-logo img') as HTMLElement | null;
      const loaderLogo = logoRef.current;

      if (loaderLogo && targetLogo) {
        const from = loaderLogo.getBoundingClientRect();
        const to = targetLogo.getBoundingClientRect();

        if (from.width > 0 && to.width > 0) {
          const dx = to.left + to.width / 2 - (from.left + from.width / 2);
          const dy = to.top + to.height / 2 - (from.top + from.height / 2);
          const scale = to.height / from.height;

          setGlide({ x: dx, y: dy, scale });
          setPhase('gliding');

          window.setTimeout(() => {
            setPhase('done');
            onComplete();
          }, 740);
          return;
        }
      }

      setPhase('done');
      onComplete();
    };

    const loadTimer = window.setTimeout(triggerGlide, 480);
    const safetyTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 1800);

    return () => {
      window.clearTimeout(loadTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <motion.div
      className="site-loader"
      aria-hidden="true"
      animate={{
        backgroundColor: phase === 'gliding' ? 'rgba(253, 253, 253, 0)' : 'rgba(253, 253, 253, 1)',
      }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      style={{ pointerEvents: phase === 'gliding' ? 'none' : 'auto' }}
    >
      <motion.img
        ref={logoRef}
        src="/renga-logo.png"
        alt="Renga Technologies"
        className="site-loader__logo"
        animate={{
          x: glide.x,
          y: glide.y,
          scale: glide.scale,
        }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        className="site-loader__bar"
        animate={{ opacity: phase === 'gliding' ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      >
        <motion.div
          className="site-loader__fill"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>
    </motion.div>
  );
}
