import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  theme = 'dark',
  align = 'left',
}) => {
  const isDark = theme === 'dark';
  const alignClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`flex max-w-3xl flex-col ${alignClasses}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-widest ${
          isDark
            ? 'border-petrol/40 bg-petrol/15 text-petrol-glow'
            : 'border-petrol/25 bg-petrol-tint text-petrol-dark'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
        {eyebrow}
      </div>

      <h2
        className={`font-display text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[2.65rem] ${
          isDark ? 'text-white' : 'text-anthracite'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-anthracite-muted' : 'text-anthracite/75'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
