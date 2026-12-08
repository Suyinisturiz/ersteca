import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowDown, ShieldCheck } from 'lucide-react';
import { SILENT_RISKS } from '../data/content';
import { SectionHeader } from './ui/SectionHeader';

export const SilentRisks: React.FC = () => {
  return (
    <section
      id="riesgos"
      className="relative overflow-hidden bg-slatebg py-24 text-anthracite lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-blueprint-light bg-grid-size opacity-75" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            theme="light"
            eyebrow="Prevención Operativa B2B"
            title="Eliminamos los riesgos silenciosos que detienen tu operación."
            subtitle="Las mayores pérdidas financieras en plantas industriales y centros corporativos rara vez avisan: comienzan con un microcorte de milisegundos, un enlace saturado o un perímetro sin analítica."
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="shrink-0 rounded-xl border border-slatebg-line bg-white px-5 py-3.5 shadow-sm"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-anthracite/60">
              Criterio de Ingeniería
            </p>
            <p className="mt-0.5 font-display text-sm font-semibold text-anthracite">
              Vulnerabilidad Detectada → Blindaje Certificado
            </p>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {SILENT_RISKS.map((item, idx) => (
            <motion.article
              key={item.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-slatebg-line bg-white p-7 shadow-executive transition-all duration-300 hover:-translate-y-1 hover:border-petrol/50"
            >
              {/* Top: Silent Vulnerability */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-wider text-signal">
                    {item.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-signal-tint px-2.5 py-1 font-mono text-[11px] font-medium text-signal-dark">
                    <AlertTriangle className="h-3 w-3" />
                    Vulnerabilidad
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-anthracite">
                  {item.riskTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-anthracite/70">
                  {item.riskImpact}
                </p>
              </div>

              {/* Conduit Transition Divider */}
              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-signal/40 via-slatebg-line to-petrol/50" />
                <div className="flex h-7 w-7 items-center justify-center rounded-full border border-petrol/30 bg-petrol-tint text-petrol transition-transform duration-300 group-hover:scale-110">
                  <ArrowDown className="h-3.5 w-3.5" />
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-petrol/50 to-petrol/20" />
              </div>

              {/* Bottom: ERSTECA Engineered Shield */}
              <div className="rounded-xl border border-petrol/20 bg-petrol-tint/60 p-5 transition-colors duration-300 group-hover:bg-petrol-tint">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-petrol-dark">
                  <ShieldCheck className="h-4 w-4 text-petrol" />
                  Respuesta ERSTECA
                </div>

                <h4 className="mt-2 font-display text-base font-bold text-anthracite">
                  {item.shieldTitle}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-anthracite/75 sm:text-sm">
                  {item.shieldSolution}
                </p>

                <div className="mt-4 flex items-baseline justify-between border-t border-petrol/15 pt-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-anthracite/60">
                    {item.metricLabel}
                  </span>
                  <span className="font-mono text-xl font-bold text-petrol-dark">
                    {item.metric}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
