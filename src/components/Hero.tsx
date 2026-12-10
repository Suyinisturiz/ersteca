import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  MapPin,
  Network,
  Shield,
  Zap,
} from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_INFO } from '../data/content';

export const Hero: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen overflow-hidden bg-anthracite-deep pt-36 text-white lg:pt-48"
    >
      {/* Blueprint architectural grid + radial ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-blueprint-dark bg-grid-size opacity-80" />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[560px] w-[560px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #2D6A68 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-10 -left-32 h-[420px] w-[420px] rounded-full opacity-15 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #E04F26 0%, transparent 70%)' }}
      />

      {/* Decorative top & bottom circuit conduits inspired by ERSTECA logo */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-24 hidden h-16 w-full opacity-35 lg:block"
        viewBox="0 0 1440 64"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 32 H340 L370 12 H1080 L1110 32 H1440"
          stroke="#2D6A68"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <path
          d="M0 32 H340 L370 12 H1080 L1110 32 H1440"
          stroke="#48A9A6"
          strokeWidth="1.5"
          className="animate-energy-flow"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 sm:px-6 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-petrol/45 bg-petrol/15 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-petrol-glow"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-petrol-glow opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-petrol-glow" />
              </span>
              Ingeniería e Infraestructura Crítica · Llave en Mano
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
            >
              Continuidad operativa{' '}
              <span className="bg-gradient-to-r from-white via-petrol-glow to-petrol-light bg-clip-text text-transparent">
                ininterrumpida
              </span>{' '}
              para la industria moderna.
            </motion.h1>

            {/* Official Corporate Motto Callout */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex items-center gap-3.5 rounded-r-xl border-l-2 border-signal bg-white/[0.03] py-2.5 pl-4 pr-5"
            >
              <p className="font-display text-base font-medium italic text-white/90 sm:text-lg">
                “{COMPANY_INFO.slogan}.”
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-anthracite-muted sm:text-lg"
            >
              Diseñamos, suministramos e instalamos sistemas de{' '}
              <strong className="font-medium text-white">respaldo eléctrico UPS Online</strong>,{' '}
              <strong className="font-medium text-white">conectividad por fibra óptica</strong> y{' '}
              <strong className="font-medium text-white">seguridad electrónica con IA</strong> para
              eliminar microcortes, caídas de red y vulnerabilidades perimetrales en empresas e
              industrias.
            </motion.p>

            {/* Dual High-Conversion CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href="#contacto"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-signal px-7 py-4 text-base font-semibold text-white shadow-glow-signal transition-all duration-300 hover:-translate-y-0.5 hover:bg-signal-hover"
              >
                <span>Solicitar Diagnóstico en Sitio</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#soluciones"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-base font-medium text-white transition-all duration-300 hover:border-petrol/60 hover:bg-petrol/15"
              >
                <span>Explorar Pilares Técnicos</span>
              </a>
            </motion.div>

            {/* Quick Trust Proofs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-anthracite-muted sm:text-sm"
            >
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-petrol-glow" />
                Ejecución certificada Llave en Mano
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-petrol-glow" />
                Atención B2B en Valencia y nivel nacional
              </span>
            </motion.div>
          </div>

          {/* Right Technical Telemetry Console */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-anthracite-border bg-anthracite/90 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
              {/* Top Console Chrome */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={`${import.meta.env.BASE_URL}images/isotipo-light.svg`}
                    alt="Isotipo ERSTECA"
                    className="h-5 w-auto object-contain"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                    MONITOR DE CONTINUIDAD // ERSTECA
                  </span>
                </div>
                <span className="rounded-md border border-petrol/40 bg-petrol/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-petrol-glow">
                  ONLINE · VFI
                </span>
              </div>

              {/* Module 1: Live Double-Conversion Sine Wave Stabilization */}
              <div className="mt-4 rounded-xl border border-white/10 bg-anthracite-deep/90 p-4">
                <div className="mb-2 flex items-center justify-between font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 text-white/90">
                    <Zap className="h-3.5 w-3.5 text-signal" />
                    UPS DOBLE CONVERSIÓN
                  </span>
                  <span className="text-petrol-glow">0.0 ms TRANSFERENCIA</span>
                </div>

                <svg
                  viewBox="0 0 380 86"
                  className="h-20 w-full overflow-visible"
                  fill="none"
                  aria-label="Estabilización de onda eléctrica UPS Online"
                >
                  {/* Grid reference lines */}
                  <line x1="0" y1="43" x2="380" y2="43" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                  <line x1="175" y1="8" x2="175" y2="78" stroke="rgba(45,106,104,0.4)" strokeDasharray="2 2" />

                  {/* Unstable raw input wave (Left) */}
                  <motion.path
                    d="M 4 43 L 22 18 L 36 67 L 52 28 L 66 49 L 82 12 L 98 73 L 114 35 L 130 58 L 146 20 L 165 43"
                    stroke="#E04F26"
                    strokeWidth="2"
                    strokeOpacity="0.85"
                    pathLength={100}
                    strokeDasharray="100"
                    initial={{ strokeDashoffset: 100 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />

                  {/* ERSTECA Filter Core Node */}
                  <rect
                    x="157"
                    y="23"
                    width="36"
                    height="40"
                    rx="8"
                    fill="#22252A"
                    stroke="#2D6A68"
                    strokeWidth="2"
                  />
                  <circle cx="175" cy="43" r="6" fill="#48A9A6">
                    <animate
                      attributeName="r"
                      values="5;7;5"
                      dur="2.2s"
                      repeatCount="indefinite"
                    />
                  </circle>

                  {/* Pure stabilized sine wave output (Right) */}
                  <motion.path
                    d="M 193 43 Q 216 10, 239 43 T 285 43 T 331 43 T 376 43"
                    stroke="#48A9A6"
                    strokeWidth="2.5"
                    pathLength={100}
                    strokeDasharray="100"
                    initial={{ strokeDashoffset: 100 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 1.4, delay: 0.4, ease: 'easeOut' }}
                  />
                </svg>

                <div className="mt-1 flex justify-between font-mono text-[10px] text-anthracite-muted">
                  <span>ENTRADA: FLUCTUACIÓN / CORTE</span>
                  <span className="text-white/85">SALIDA: ONDA SENOIDAL PURA</span>
                </div>
              </div>

              {/* Module 2 & 3: Fiber + AI Security Status Grid */}
              <div className="mt-3.5 grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-white/10 bg-anthracite-deep/75 p-3.5">
                  <div className="flex items-center justify-between">
                    <Network className="h-4 w-4 text-petrol-glow" />
                    <span className="font-mono text-[10px] text-petrol-glow">ACTIVO</span>
                  </div>
                  <p className="mt-2.5 font-mono text-lg font-semibold text-white">99.98%</p>
                  <p className="mt-0.5 text-xs text-anthracite-muted">
                    Fibra Óptica & Radioenlace PtP
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-anthracite-deep/75 p-3.5">
                  <div className="flex items-center justify-between">
                    <Shield className="h-4 w-4 text-signal" />
                    <span className="font-mono text-[10px] text-white/80">IA 24/7</span>
                  </div>
                  <p className="mt-2.5 font-mono text-lg font-semibold text-white">Perímetro</p>
                  <p className="mt-0.5 text-xs text-anthracite-muted">
                    CCTV Analítica + Biometría
                  </p>
                </div>
              </div>

              {/* Module 4: Direct Engineering Channel */}
              <div className="mt-4 flex items-center justify-between rounded-xl border border-petrol/35 bg-petrol/10 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-petrol/25 text-petrol-glow">
                    <Activity className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Evaluación de Cargas y Riesgos
                    </p>
                    <p className="font-mono text-[11px] text-anthracite-muted">
                      Valencia, Carabobo · {COMPANY_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] font-medium text-white transition-colors hover:border-petrol-glow hover:bg-petrol/30"
                >
                  Consultar
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Executive Authority Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.5 }}
          className="mt-14 rounded-2xl border border-white/10 bg-white/[0.025] p-5 backdrop-blur-md sm:px-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2.5">
              <img
                src={`${import.meta.env.BASE_URL}images/isotipo-light.svg`}
                alt="Isotipo ERSTECA"
                className="h-5 w-auto shrink-0 object-contain"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-wide text-white/95 sm:text-sm">
                {COMPANY_INFO.fullName}
              </p>
            </div>
            <span className="font-mono text-[11px] text-petrol-glow">
              RIF {COMPANY_INFO.rif}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            <div className="border-white/10 sm:border-r sm:pr-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                Registro Corporativo
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-white sm:text-base">
                RIF {COMPANY_INFO.rif}
              </p>
            </div>

            <div className="border-white/10 sm:border-r sm:pr-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                Sede Operativa
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-white sm:text-base">
                <MapPin className="h-3.5 w-3.5 text-signal" />
                Valencia, Carabobo
              </p>
            </div>

            <div className="border-white/10 sm:border-r sm:pr-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                Modalidad de Obra
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-white sm:text-base">
                <Cpu className="h-3.5 w-3.5 text-petrol-glow" />
                Proyectos Llave en Mano
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                Enfoque Exclusivo
              </p>
              <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                Sector Industrial y B2B
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
