import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FileCheck2 } from 'lucide-react';
import { METHODOLOGY_STEPS } from '../data/content';
import { SectionHeader } from './ui/SectionHeader';

export const TurnkeyTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="metodologia"
      className="relative overflow-hidden bg-anthracite-deep py-24 text-white lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-blueprint-dark bg-grid-size opacity-55" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Executive Context */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeader
                theme="dark"
                eyebrow="Metodología Llave en Mano"
                title="Rigor técnico desde la primera medición hasta el soporte continuo."
                subtitle="Asumimos la responsabilidad integral de tu proyecto para que tu gerencia mantenga el foco en producir y crecer, sin lidiar con múltiples contratistas desconectados."
              />

              <div className="mt-8 rounded-2xl border border-petrol/35 bg-petrol/10 p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-petrol-glow">
                  Garantía de Orden Industrial
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Cada circuito, fibra, rack y nodo instalado por{' '}
                  <strong className="text-white">ERSTECA</strong> se entrega
                  identificado, probado bajo escenarios reales de contingencia y
                  respaldado con protocolos claros de mantenimiento preventivo.
                </p>
              </div>
            </div>
          </div>

          {/* Right Scroll-Energized Timeline */}
          <div ref={containerRef} className="relative lg:col-span-7">
            {/* Background Static Conduit */}
            <div className="absolute bottom-6 left-5 top-6 w-[2px] bg-anthracite-border sm:left-7" />

            {/* Scroll-Energized Glowing Conduit */}
            <motion.div
              style={{ height: lineHeight }}
              className="absolute left-5 top-6 w-[2px] bg-gradient-to-b from-petrol-glow via-petrol to-signal shadow-glow-petrol sm:left-7"
            />

            <div className="space-y-8">
              {METHODOLOGY_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Step Node Marker */}
                  <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-xl border border-petrol/60 bg-anthracite font-mono text-xs font-bold text-petrol-glow shadow-lg sm:left-2 sm:h-11 sm:w-11 sm:text-sm">
                    {item.step}
                  </div>

                  {/* Phase Card */}
                  <div className="rounded-2xl border border-anthracite-border bg-anthracite-surface/85 p-6 transition-colors duration-300 hover:border-petrol/60 sm:p-7">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-signal">
                      {item.phase}
                    </span>

                    <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-anthracite-muted sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-anthracite-deep/80 px-3.5 py-2 font-mono text-xs text-white/90">
                      <FileCheck2 className="h-3.5 w-3.5 text-petrol-glow" />
                      <span>Entregable: {item.deliverable}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
