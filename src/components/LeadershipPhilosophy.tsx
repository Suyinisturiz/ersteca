import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Compass,
  Cpu,
  Quote,
  Scale,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { COMPANY_INFO, LEADERSHIP_PHILOSOPHY } from '../data/content';
import { SectionHeader } from './ui/SectionHeader';

const VALUE_ICONS = [Award, Cpu, ShieldCheck, Scale];

export const LeadershipPhilosophy: React.FC = () => {
  return (
    <section
      id="nosotros"
      className="relative overflow-hidden bg-slatebg py-24 text-anthracite lg:py-28"
    >
      {/* Subtle architectural line pattern */}
      <div className="pointer-events-none absolute inset-0 bg-blueprint-light bg-grid-size opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeader
          theme="light"
          eyebrow={LEADERSHIP_PHILOSOPHY.eyebrow}
          title={LEADERSHIP_PHILOSOPHY.title}
          subtitle={`Respaldo directivo, rigor normativo y visión de largo plazo desde ${COMPANY_INFO.fullName}.`}
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Executive Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slatebg-line bg-anthracite-deep shadow-executive">
              {/* Dual-color ERSTECA top conduit bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-petrol via-petrol-glow to-signal" />

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-anthracite">
                <img
                  src={`${import.meta.env.BASE_URL}${LEADERSHIP_PHILOSOPHY.portraitImage}`}
                  alt={LEADERSHIP_PHILOSOPHY.portraitAlt}
                  className="h-full w-full object-cover object-top"
                />
                {/* Bottom executive gradient scrim */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-anthracite-deep via-anthracite-deep/75 to-transparent" />

                {/* Executive Credentials Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={`${import.meta.env.BASE_URL}images/isotipo-light.svg`}
                      alt="Isotipo ERSTECA"
                      className="h-5 w-auto object-contain"
                    />
                    <span className="rounded-full border border-petrol-glow/40 bg-petrol/25 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-petrol-glow backdrop-blur-md">
                      {LEADERSHIP_PHILOSOPHY.leaderRole}
                    </span>
                  </div>

                  <p className="mt-2.5 font-display text-lg font-bold tracking-tight text-white">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-white/75">
                    {LEADERSHIP_PHILOSOPHY.leaderOrg}
                  </p>
                </div>
              </div>

              {/* Trust Proof Metrics Strip */}
              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-anthracite-deep px-3 py-4 text-center text-white">
                {LEADERSHIP_PHILOSOPHY.guarantees.map((item) => (
                  <div key={item.label} className="px-2">
                    <p className="font-mono text-base font-bold text-petrol-glow sm:text-lg">
                      {item.metric}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-tight text-anthracite-muted sm:text-[11px]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Philosophy, Mission, Vision & Corporate Values */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Executive Quote Block */}
            <div className="relative rounded-3xl border border-slatebg-line bg-white p-6 shadow-sm sm:p-8">
              <Quote className="h-8 w-8 text-petrol/25" />
              <blockquote className="mt-3 font-display text-xl font-semibold leading-snug text-anthracite sm:text-2xl">
                “{LEADERSHIP_PHILOSOPHY.quote}”
              </blockquote>
              <p className="mt-4 text-sm leading-relaxed text-anthracite/75 sm:text-base">
                {LEADERSHIP_PHILOSOPHY.manifesto}
              </p>
            </div>

            {/* Mission & Vision Cards */}
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slatebg-line bg-white p-6 shadow-sm">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-petrol">
                  <Target className="h-4 w-4" />
                  <span>Misión</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-anthracite/75">
                  {LEADERSHIP_PHILOSOPHY.mission}
                </p>
              </div>

              <div className="rounded-2xl border border-slatebg-line bg-white p-6 shadow-sm">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-signal">
                  <Compass className="h-4 w-4" />
                  <span>Visión</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-anthracite/75">
                  {LEADERSHIP_PHILOSOPHY.vision}
                </p>
              </div>
            </div>

            {/* 4 Corporate Values Grid */}
            <div className="mt-6">
              <p className="mb-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-anthracite/60">
                Valores que rigen cada proyecto
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {LEADERSHIP_PHILOSOPHY.values.map((val, idx) => {
                  const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                  return (
                    <div
                      key={val.title}
                      className="rounded-2xl border border-slatebg-line bg-white/90 p-5 transition-all duration-300 hover:border-petrol/40 hover:shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-petrol-tint text-petrol-dark">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h3 className="font-display text-base font-bold text-anthracite">
                          {val.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-anthracite/70 sm:text-sm">
                        {val.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
