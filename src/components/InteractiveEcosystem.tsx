import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Cpu, Layers, Radio } from 'lucide-react';
import { ECOSYSTEM_NODES } from '../data/content';
import { SectionHeader } from './ui/SectionHeader';

export const InteractiveEcosystem: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(ECOSYSTEM_NODES[0].id);
  const activeNode =
    ECOSYSTEM_NODES.find((n) => n.id === activeId) || ECOSYSTEM_NODES[0];

  return (
    <section
      id="ecosistema"
      className="relative overflow-hidden bg-slatebg py-24 text-anthracite lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-blueprint-light bg-grid-size opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeader
          theme="light"
          eyebrow="Arquitectura Sincronizada"
          title="Un ecosistema donde energía, red y seguridad se respaldan entre sí."
          subtitle="Selecciona cada nodo de la planta industrial para explorar cómo ERSTECA integra tus sistemas críticos bajo una arquitectura unificada."
        />

        {/* Quick Node Selector Pills (great for mobile & executive scanning) */}
        <div className="mt-9 flex flex-wrap gap-2.5">
          {ECOSYSTEM_NODES.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? 'border-anthracite bg-anthracite text-white shadow-md'
                    : 'border-slatebg-line bg-white text-anthracite/75 hover:border-petrol/50 hover:text-anthracite'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isSelected ? 'bg-signal' : 'bg-petrol/60'
                  }`}
                />
                <span className="font-mono text-[11px] opacity-75">{node.code}</span>
                <span>{node.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid items-stretch gap-7 lg:grid-cols-12">
          {/* Left: Interactive Architectural Plant Schematic */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-anthracite-border bg-anthracite-deep p-5 text-white shadow-2xl sm:min-h-[440px] sm:p-6">
              {/* Top Schematic HUD */}
              <div className="relative z-20 flex items-center justify-between font-mono text-[11px] text-anthracite-muted">
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-3.5 w-3.5 text-petrol-glow" />
                  PLANO ESQUEMÁTICO // PLANTA & CENTRO LOGÍSTICO
                </span>
                <span className="hidden rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/80 sm:inline-block">
                  CLIC EN NODOS PARA INSPECCIONAR
                </span>
              </div>

              {/* Blueprint Vector Map + Hotspots Container */}
              <div className="relative my-4 flex-1">
                <svg
                  viewBox="0 0 600 320"
                  className="h-full w-full select-none"
                  fill="none"
                  aria-label="Mapa técnico de infraestructura integrada ERSTECA"
                >
                  {/* Subtle CAD Grid */}
                  <defs>
                    <pattern
                      id="cadGrid"
                      width="30"
                      height="30"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 30 0 L 0 0 0 30"
                        fill="none"
                        stroke="rgba(255,255,255,0.04)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="600" height="320" rx="12" fill="url(#cadGrid)" />

                  {/* Outer Perimeter Fence Frame */}
                  <rect
                    x="28"
                    y="24"
                    width="544"
                    height="272"
                    rx="10"
                    stroke="#343942"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                  <text
                    x="42"
                    y="42"
                    fill="#8E95A2"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                  >
                    LINDERO PERIMETRAL PROTEGIDO
                  </text>

                  {/* Building Structures (Plant Nave, Electrical Room, IT Core, Access Gate) */}
                  {/* Electrical & UPS Room */}
                  <rect
                    x="74"
                    y="138"
                    width="165"
                    height="108"
                    rx="8"
                    fill="rgba(42,46,53,0.65)"
                    stroke={activeId === 'ups-core' ? '#E04F26' : '#3B8986'}
                    strokeWidth={activeId === 'ups-core' ? '2' : '1.2'}
                  />
                  <text
                    x="88"
                    y="160"
                    fill="#FFFFFF"
                    fillOpacity="0.7"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono"
                  >
                    CUARTO ELÉCTRICO / UPS
                  </text>

                  {/* Main Industrial / Server Core Building */}
                  <rect
                    x="220"
                    y="62"
                    width="195"
                    height="112"
                    rx="8"
                    fill="rgba(42,46,53,0.65)"
                    stroke={activeId === 'data-center' ? '#48A9A6' : '#343942'}
                    strokeWidth={activeId === 'data-center' ? '2' : '1.2'}
                  />
                  <text
                    x="234"
                    y="83"
                    fill="#FFFFFF"
                    fillOpacity="0.7"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono"
                  >
                    NAVE CENTRAL & CUARTO TI
                  </text>

                  {/* Perimeter Surveillance Tower Zone */}
                  <rect
                    x="400"
                    y="48"
                    width="148"
                    height="90"
                    rx="8"
                    fill="rgba(42,46,53,0.45)"
                    stroke={activeId === 'ai-perimeter' ? '#E04F26' : '#343942'}
                    strokeWidth={activeId === 'ai-perimeter' ? '2' : '1.2'}
                  />
                  <text
                    x="412"
                    y="68"
                    fill="#FFFFFF"
                    fillOpacity="0.7"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                  >
                    ZONA PERIMETRAL IA
                  </text>

                  {/* Logistics Gate & Biometric Control */}
                  <rect
                    x="348"
                    y="182"
                    width="180"
                    height="84"
                    rx="8"
                    fill="rgba(42,46,53,0.65)"
                    stroke={activeId === 'access-control' ? '#48A9A6' : '#343942'}
                    strokeWidth={activeId === 'access-control' ? '2' : '1.2'}
                  />
                  <text
                    x="362"
                    y="203"
                    fill="#FFFFFF"
                    fillOpacity="0.7"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                  >
                    CONTROL ACCESO & FLOTAS
                  </text>

                  {/* Interconnecting Power (Signal Orange) & Fiber (Petrol Teal) Conduits */}
                  {/* UPS (156,186) -> Data Center (312,109) */}
                  <path
                    d="M 156 186 V 109 H 312"
                    stroke="rgba(224,79,38,0.28)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 156 186 V 109 H 312"
                    stroke="#E04F26"
                    strokeWidth="2.4"
                    className="animate-energy-flow"
                  />

                  {/* Data Center (312,109) -> AI Perimeter (468,90) */}
                  <path
                    d="M 312 109 H 468 V 90"
                    stroke="rgba(72,169,166,0.28)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 312 109 H 468 V 90"
                    stroke="#48A9A6"
                    strokeWidth="2.4"
                    className="animate-energy-flow"
                  />

                  {/* UPS (156,186) -> Access Control (420,218) */}
                  <path
                    d="M 156 186 V 218 H 420"
                    stroke="rgba(72,169,166,0.25)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 156 186 V 218 H 420"
                    stroke="#48A9A6"
                    strokeWidth="2.2"
                    className="animate-energy-flow-reverse"
                  />

                  {/* Data Center (312,109) -> Access Control (420,218) */}
                  <path
                    d="M 312 109 V 165 H 420 V 218"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                </svg>

                {/* Interactive HTML Overlay Node Hotspots */}
                {ECOSYSTEM_NODES.map((node) => {
                  const isActive = node.id === activeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveId(node.id)}
                      style={{
                        left: `${node.coords.x}%`,
                        top: `${node.coords.y}%`,
                      }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                      aria-label={`Inspeccionar ${node.label}`}
                    >
                      {isActive && (
                        <span className="absolute -inset-3 animate-ping rounded-full bg-signal/40" />
                      )}
                      <span
                        className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-[10px] font-bold transition-all duration-300 ${
                          isActive
                            ? 'scale-110 border-white bg-signal text-white shadow-glow-signal'
                            : 'border-petrol-glow bg-anthracite text-petrol-glow hover:scale-105 hover:bg-petrol hover:text-white'
                        }`}
                      >
                        {node.code.split('-')[1]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Schematic Legend */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5 font-mono text-[11px] text-anthracite-muted">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-4 rounded-full bg-signal" />
                    Línea UPS Respaldada
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-4 rounded-full bg-petrol-glow" />
                    Anillo Fibra / Datos
                  </span>
                </div>
                <span className="text-white/80">100% INTEGRACIÓN LLAVE EN MANO</span>
              </div>
            </div>
          </div>

          {/* Right: Animated Node Engineering Detail Panel */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slatebg-line bg-white p-7 shadow-executive sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-anthracite px-2.5 py-1 font-mono text-xs font-semibold text-white">
                      <Cpu className="h-3.5 w-3.5 text-signal" />
                      {activeNode.code} · {activeNode.zone}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-petrol-dark">
                      <Radio className="h-3.5 w-3.5 text-petrol" />
                      {activeNode.status}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-anthracite">
                    {activeNode.headline}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-anthracite/75 sm:text-base">
                    {activeNode.description}
                  </p>

                  {/* Technical Specification Table */}
                  <div className="mt-6 divide-y divide-slatebg-line rounded-xl border border-slatebg-line bg-slatebg/70 px-4">
                    {activeNode.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between py-3 text-xs sm:text-sm"
                      >
                        <span className="font-mono text-xs text-anthracite/60">
                          {spec.label}
                        </span>
                        <span className="font-semibold text-anthracite">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 border-t border-slatebg-line pt-5">
                <a
                  href="#contacto"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-anthracite px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-petrol-dark"
                >
                  <span>Evaluar esta arquitectura en mi empresa</span>
                  <ArrowRight className="h-4 w-4 text-signal transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
