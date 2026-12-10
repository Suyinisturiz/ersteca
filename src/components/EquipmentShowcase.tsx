import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { buildWhatsAppUrl, EQUIPMENT_CATALOG } from '../data/content';
import { SectionHeader } from './ui/SectionHeader';

export const EquipmentShowcase: React.FC = () => {
  return (
    <section
      id="equipamiento"
      className="relative overflow-hidden bg-anthracite-deep py-24 text-white lg:py-28"
    >
      {/* Subtle architectural blueprint backdrop & ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-blueprint-dark bg-grid-size opacity-55" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-15 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(72,169,166,0.75) 0%, rgba(224,79,38,0.22) 60%, transparent 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            theme="dark"
            eyebrow="Equipamiento & Suministro Industrial"
            title="Tecnología de potencia, redes y seguridad que integramos."
            subtitle="Suministramos, configuramos y ponemos en marcha equipamiento de grado empresarial e industrial bajo nuestras dos divisiones operativas."
          />

          <div className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-xl border border-petrol/35 bg-petrol/10 px-4 py-2.5 font-mono text-xs text-petrol-glow lg:self-end">
            <Layers className="h-4 w-4" />
            <span>Suministro + Ingeniería + Puesta en Marcha</span>
          </div>
        </div>

        {/* 2x2 Architectural Photo Showcase Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {EQUIPMENT_CATALOG.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-anthracite-border bg-anthracite/90 shadow-executive transition-all duration-300 hover:border-petrol/60"
            >
              {/* Photographic Header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-anthracite-deep">
                <img
                  src={`${import.meta.env.BASE_URL}${item.image}`}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Subtle dark vignette for legibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-anthracite via-anthracite/25 to-transparent" />

                {/* Top Technical Division Tag */}
                <div className="absolute left-4 top-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-lg border border-white/15 bg-anthracite-deep/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-petrol-glow backdrop-blur-md">
                    {item.division}
                  </span>
                  <span className="rounded-lg border border-signal/35 bg-anthracite-deep/85 px-2.5 py-1 font-mono text-[10px] font-medium text-white/90 backdrop-blur-md">
                    {item.specsTag}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-petrol-glow sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-anthracite-muted">
                  {item.subtitle}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs text-white/85 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-petrol-glow" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                    Disponibilidad B2B · Nacional
                  </span>
                  <a
                    href={buildWhatsAppUrl(item.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-signal hover:text-white"
                  >
                    <span>Cotizar Suministro</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
