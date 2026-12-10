import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Building2, CheckCircle2, Factory, Server } from 'lucide-react';
import { buildWhatsAppUrl, DECISION_MAKER_ROLES } from '../data/content';
import { SectionHeader } from './ui/SectionHeader';

const ROLE_ICONS: Record<string, React.ReactNode> = {
  planta: <Factory className="h-4 w-4" />,
  ti: <Server className="h-4 w-4" />,
  logistica: <Building2 className="h-4 w-4" />,
};

export const RoleSolutions: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState(DECISION_MAKER_ROLES[0].id);
  const current =
    DECISION_MAKER_ROLES.find((r) => r.id === selectedRole) ||
    DECISION_MAKER_ROLES[0];

  return (
    <section
      id="sectores"
      className="relative overflow-hidden bg-white py-24 text-anthracite lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeader
          theme="light"
          align="center"
          eyebrow="Enfoque Ejecutivo B2B"
          title="Soluciones diseñadas para quienes responden por la continuidad."
          subtitle="Hablamos el idioma técnico y operativo de cada gerencia en industrias, centros de datos, almacenes logísticos y sedes corporativas."
        />

        {/* Animated Sliding Role Tabs */}
        <div className="mx-auto mt-11 flex max-w-3xl flex-col gap-2 rounded-2xl border border-slatebg-line bg-slatebg p-2 sm:flex-row">
          {DECISION_MAKER_ROLES.map((item) => {
            const active = item.id === selectedRole;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedRole(item.id)}
                className={`relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'text-white'
                    : 'text-anthracite/70 hover:text-anthracite'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeRoleTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-anthracite shadow-md"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span className={active ? 'text-signal' : 'text-petrol'}>
                    {ROLE_ICONS[item.id]}
                  </span>
                  <span>{item.role}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Role Content Showcase */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="grid items-center gap-8 rounded-3xl border border-slatebg-line bg-slatebg/75 p-7 shadow-executive sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-petrol-dark">
                  {current.sector}
                </span>

                <h3 className="mt-3 font-display text-2xl font-bold text-anthracite sm:text-3xl">
                  {current.headline}
                </h3>

                <p className="mt-3.5 text-base leading-relaxed text-anthracite/75">
                  {current.painPoint}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-3 text-sm font-medium text-anthracite sm:text-base"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-petrol" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Executive Action Box (showcases dark-text ERSTECA logo cleanly on pure white card!) */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slatebg-line bg-white p-6 shadow-sm sm:p-7">
                  <div className="flex items-center justify-between border-b border-slatebg-line pb-4">
                    <img
                      src={`${import.meta.env.BASE_URL}images/logo-dark.png`}
                      alt="ERSTECA"
                      className="h-12 w-auto object-contain sm:h-14"
                    />
                    <span className="rounded-full bg-petrol-tint px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-petrol-dark">
                      Atención B2B
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-anthracite/55">
                    Alcance Técnico Sugerido
                  </p>
                  <p className="mt-1.5 font-display text-lg font-bold text-anthracite">
                    {current.recommendedFocus}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-anthracite/70 sm:text-sm">
                    Coordinamos una visita técnica en Valencia, Estado Carabobo o
                    zonas industriales del país para levantar requerimientos
                    directamente en tus instalaciones.
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hola ERSTECA, les escribo desde el área de ${current.role}. Nos interesa evaluar: ${current.recommendedFocus}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-signal px-5 py-3.5 text-sm font-semibold text-white shadow-glow-signal transition-all duration-300 hover:-translate-y-0.5 hover:bg-signal-hover"
                    >
                      <span>Hablar con Ingeniería por WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <a
                      href="#contacto"
                      className="inline-flex items-center justify-center rounded-xl border border-slatebg-line bg-slatebg px-5 py-3 text-xs font-semibold text-anthracite transition-colors hover:border-anthracite/30"
                    >
                      O completar solicitud formal por formulario
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
