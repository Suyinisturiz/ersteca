import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { buildWhatsAppUrl, SERVICE_PILLARS, ServicePillar } from '../data/content';
import { SectionHeader } from './ui/SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

const PillarMicroVisual: React.FC<{ type: ServicePillar['visualType'] }> = ({ type }) => {
  switch (type) {
    case 'ups':
      return (
        <div className="rounded-xl border border-white/10 bg-anthracite-deep/90 p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-anthracite-muted">
            <span>DOBLE CONVERSIÓN ONLINE</span>
            <span className="text-petrol-glow">BATERÍAS EN FLOTACIÓN · 100%</span>
          </div>
          <svg viewBox="0 0 340 58" className="h-14 w-full" fill="none">
            <line x1="0" y1="29" x2="340" y2="29" stroke="rgba(255,255,255,0.07)" />
            <path
              d="M4 29 L18 10 L30 48 L44 16 L58 41 L72 8 L88 29 H126"
              stroke="#E04F26"
              strokeWidth="1.8"
              strokeOpacity="0.85"
            />
            <rect x="126" y="13" width="66" height="32" rx="6" fill="#22252A" stroke="#2D6A68" strokeWidth="1.6" />
            <text x="159" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono">
              UPS VFI
            </text>
            <path
              d="M192 29 Q 210 7, 228 29 T 264 29 T 300 29 T 336 29"
              stroke="#48A9A6"
              strokeWidth="2.2"
            />
          </svg>
        </div>
      );

    case 'connectivity':
      return (
        <div className="rounded-xl border border-white/10 bg-anthracite-deep/90 p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-anthracite-muted">
            <span>FIBRA ÓPTICA & RADIOENLACE PtP</span>
            <span className="text-petrol-glow">BAJA LATENCIA</span>
          </div>
          <svg viewBox="0 0 300 58" className="h-14 w-full" fill="none">
            <path d="M32 29 C 95 10, 205 10, 268 29" stroke="#2D6A68" strokeWidth="1.4" strokeDasharray="4 4" />
            <path d="M32 29 H268" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
            <path d="M32 29 H268" stroke="#48A9A6" strokeWidth="2" className="animate-energy-flow" />
            <circle cx="32" cy="29" r="9" fill="#22252A" stroke="#48A9A6" strokeWidth="2" />
            <circle cx="150" cy="29" r="7" fill="#22252A" stroke="#E04F26" strokeWidth="2" />
            <circle cx="268" cy="29" r="9" fill="#22252A" stroke="#48A9A6" strokeWidth="2" />
            <text x="32" y="52" textAnchor="middle" fill="#8E95A2" fontSize="8" fontFamily="JetBrains Mono">
              SEDE A
            </text>
            <text x="150" y="52" textAnchor="middle" fill="#8E95A2" fontSize="8" fontFamily="JetBrains Mono">
              RACK CORE
            </text>
            <text x="268" y="52" textAnchor="middle" fill="#8E95A2" fontSize="8" fontFamily="JetBrains Mono">
              GALPÓN B
            </text>
          </svg>
        </div>
      );

    case 'security':
      return (
        <div className="rounded-xl border border-white/10 bg-anthracite-deep/90 p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-anthracite-muted">
            <span>ANALÍTICA IA PERIMETRAL</span>
            <span className="text-signal">DETECCIÓN ACTIVA</span>
          </div>
          <svg viewBox="0 0 300 58" className="h-14 w-full" fill="none">
            {/* Viewfinder corners */}
            <path d="M16 18 V10 H26" stroke="#48A9A6" strokeWidth="1.8" />
            <path d="M134 18 V10 H124" stroke="#48A9A6" strokeWidth="1.8" />
            <path d="M16 42 V50 H26" stroke="#48A9A6" strokeWidth="1.8" />
            <path d="M134 42 V50 H124" stroke="#48A9A6" strokeWidth="1.8" />
            <rect x="34" y="16" width="82" height="28" rx="4" fill="rgba(224,79,38,0.12)" stroke="#E04F26" strokeDasharray="3 2" />
            <text x="75" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono">
              IA · TRAZABILIDAD
            </text>
            {/* Biometric & Autonomy indicator */}
            <rect x="154" y="13" width="132" height="34" rx="6" fill="#22252A" stroke="#343942" />
            <circle cx="170" cy="30" r="4" fill="#48A9A6" />
            <text x="182" y="27" fill="#FFFFFF" fontSize="8.5" fontFamily="JetBrains Mono">
              ACCESO + UPS
            </text>
            <text x="182" y="39" fill="#8E95A2" fontSize="7.5" fontFamily="JetBrains Mono">
              AUTONOMÍA PROPIA
            </text>
          </svg>
        </div>
      );

    case 'turnkey':
      return (
        <div className="rounded-xl border border-white/10 bg-anthracite-deep/90 p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-anthracite-muted">
            <span>EJECUCIÓN CERTIFICADA 360°</span>
            <span className="text-petrol-glow">UN SOLO RESPONSABLE</span>
          </div>
          <div className="grid grid-cols-4 gap-2 pt-1">
            {['DIAGNÓSTICO', 'DISEÑO', 'OBRA', 'SOPORTE'].map((stage, i) => (
              <div
                key={stage}
                className="rounded-lg border border-petrol/30 bg-petrol/10 px-2 py-2 text-center"
              >
                <span className="block font-mono text-[9px] text-petrol-glow">0{i + 1}</span>
                <span className="mt-0.5 block font-mono text-[9px] font-semibold text-white">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
  }
};

export const BentoServices: React.FC = () => {
  return (
    <section
      id="soluciones"
      className="relative overflow-hidden bg-anthracite py-24 text-white lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-blueprint-dark bg-grid-size opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeader
          theme="dark"
          eyebrow="Pilares de Ingeniería"
          title="Cuatro disciplinas integradas bajo un mismo estándar industrial."
          subtitle="Evita la fragmentación de proveedores. Diseñamos e integramos energía, telecomunicaciones y seguridad electrónica para que funcionen como un solo organismo confiable."
        />

        {/* Asymmetric Architectural Bento Grid */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const isWide = idx === 0 || idx === 3;
            const colSpan = isWide ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={colSpan}
              >
                <SpotlightCard
                  accentColor={idx === 0 || idx === 2 ? 'signal' : 'petrol'}
                  className="h-full p-7 sm:p-8"
                >
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      {/* Card Top Metadata */}
                      <div className="flex items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-petrol-glow">
                          <span className="rounded bg-petrol/20 px-2 py-0.5 text-white">
                            {pillar.number}
                          </span>
                          {pillar.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-[1.65rem]">
                        {pillar.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-anthracite-muted sm:text-base">
                        {pillar.summary}
                      </p>

                      {/* Technical Micro-Visualization */}
                      <div className="mt-6">
                        <PillarMicroVisual type={pillar.visualType} />
                      </div>

                      {/* Engineering Deliverables List */}
                      <ul className="mt-6 space-y-2.5">
                        {pillar.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm text-white/85"
                          >
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-petrol/25 text-petrol-glow">
                              <Check className="h-2.5 w-2.5" />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Footer */}
                    <div className="flex items-center justify-between border-t border-white/10 pt-5">
                      <a
                        href={buildWhatsAppUrl(pillar.whatsappPrompt)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-signal"
                      >
                        <span>Consultar ingeniería para este pilar</span>
                        <ArrowUpRight className="h-4 w-4 text-signal transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
