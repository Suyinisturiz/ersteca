import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { COMPANY_INFO } from '../data/content';

interface BrandIntroProps {
  onComplete?: () => void;
}

export const BrandIntro: React.FC<BrandIntroProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1250);

    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  const logoSrc = `${import.meta.env.BASE_URL}images/logo-light.png`;

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="brand-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => setVisible(false)}
          aria-label="Cargando ERSTECA"
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-anthracite-deep px-6"
        >
          {/* Architectural grid + ambient brand glows */}
          <div className="pointer-events-none absolute inset-0 bg-blueprint-dark bg-grid-size opacity-75" />
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.32, scale: 1.05 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(72,169,166,0.65) 0%, rgba(224,79,38,0.25) 55%, transparent 75%)',
            }}
          />

          {/* Centered Brand Logo with Masked Energy Sweep */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative inline-block">
              <img
                src={logoSrc}
                alt="ERSTECA Ingeniería e Integración Tecnológica"
                className="h-24 w-auto object-contain drop-shadow-[0_6px_28px_rgba(72,169,166,0.35)] sm:h-32 lg:h-36"
              />
              {/* Masked diagonal light sweep strictly inside logo silhouette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  WebkitMaskImage: `url(${logoSrc})`,
                  maskImage: `url(${logoSrc})`,
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              >
                <div className="animate-logo-sheen-intro h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
              </div>
            </div>

            {/* Dual-color energization conduit bar */}
            <div className="mt-7 h-[3px] w-56 overflow-hidden rounded-full bg-white/10 sm:w-72">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-petrol via-petrol-glow to-signal"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="mt-4 max-w-md text-center font-display text-xs font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-sm"
            >
              {COMPANY_INFO.fullName}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="mt-1.5 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-petrol-glow"
            >
              Ingeniería e Infraestructura Crítica
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
