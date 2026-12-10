import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_INFO } from '../data/content';
import { SectionHeader } from './ui/SectionHeader';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './ui/SocialIcons';

const INTEREST_OPTIONS = [
  'Respaldo UPS Industrial',
  'Conectividad / Fibra / Racks',
  'CCTV con IA / Control de Acceso',
  'Proyecto Integral Llave en Mano',
];

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('Gerencia de Planta / Operaciones');
  const [city, setCity] = useState('Valencia, Carabobo');
  const [interests, setInterests] = useState<string[]>([
    'Proyecto Integral Llave en Mano',
  ]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleInterest = (option: string) => {
    setInterests((prev) =>
      prev.includes(option)
        ? prev.length > 1
          ? prev.filter((item) => item !== option)
          : prev
        : [...prev, option]
    );
  };

  const composeTechnicalSummary = () => {
    const lines = [
      'Hola equipo de *ERSTECA*, solicito coordinar un Diagnóstico Técnico:',
      `• *Contacto:* ${name || 'Por confirmar'}`,
      `• *Empresa:* ${company || 'Por confirmar'}`,
      `• *Área / Cargo:* ${role}`,
      `• *Ubicación:* ${city || 'Venezuela'}`,
      `• *Requerimiento:* ${interests.join(', ')}`,
    ];
    if (notes.trim()) {
      lines.push(`• *Detalle:* ${notes.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = composeTechnicalSummary();
    setSubmitted(true);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const handleEmailFallback = () => {
    const subject = encodeURIComponent(
      `Solicitud de Diagnóstico Técnico — ${company || name || 'Cliente B2B'}`
    );
    const body = encodeURIComponent(
      composeTechnicalSummary().replace(/\*/g, '')
    );
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-anthracite py-24 text-white lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-blueprint-dark bg-grid-size opacity-60" />
      <div
        className="pointer-events-none absolute -bottom-32 right-0 h-[480px] w-[480px] rounded-full opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #2D6A68 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Corporate Credentials & Direct Channels */}
          <div className="lg:col-span-5">
            <SectionHeader
              theme="dark"
              eyebrow="Contacto Ejecutivo"
              title="Agenda un diagnóstico técnico en tus instalaciones."
              subtitle="Evaluamos tus cargas críticas, cuartos de telecomunicaciones y perímetros en Valencia, Estado Carabobo y zonas industriales del país."
            />

            <div className="mt-9 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-anthracite-border bg-anthracite-surface/80 p-4 transition-colors hover:border-petrol/60">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-petrol/20 text-petrol-glow">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                    Teléfonos Directos / WhatsApp B2B
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-base font-semibold text-white">
                    <a
                      href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                      className="transition-colors hover:text-petrol-glow"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <span className="text-white/25">/</span>
                    <a
                      href={`tel:${COMPANY_INFO.secondaryPhoneDisplay.replace(/\s+/g, '')}`}
                      className="transition-colors hover:text-petrol-glow"
                    >
                      {COMPANY_INFO.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="group flex items-start gap-4 rounded-2xl border border-anthracite-border bg-anthracite-surface/80 p-4 transition-colors hover:border-petrol/60"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-petrol/20 text-petrol-glow">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                    Correo Corporativo
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-white group-hover:text-petrol-glow">
                    {COMPANY_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-anthracite-border bg-anthracite-surface/80 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-signal/15 text-signal">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-anthracite-muted">
                    Sede & Alcance
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-white">
                    {COMPANY_INFO.location}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-anthracite-muted">
                    RIF {COMPANY_INFO.rif} · Proyectos a nivel nacional
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Channels */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-xs uppercase tracking-wider text-anthracite-muted">
                Canales Digitales Oficiales
              </p>
              <div className="mt-3.5 flex flex-wrap gap-3">
                <a
                  href={COMPANY_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-petrol-glow hover:bg-petrol/20"
                >
                  <WhatsAppIcon className="h-4 w-4 text-petrol-glow" />
                  WhatsApp
                </a>
                <a
                  href={COMPANY_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-white/30 hover:bg-white/10"
                >
                  <InstagramIcon className="h-4 w-4 text-signal" />
                  <span>Instagram</span>
                  <span className="font-mono text-[11px] font-normal text-anthracite-muted">
                    {COMPANY_INFO.socials.instagramHandle}
                  </span>
                </a>
                <a
                  href={COMPANY_INFO.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-white/30 hover:bg-white/10"
                >
                  <TikTokIcon className="h-4 w-4 text-petrol-glow" />
                  <span>TikTok</span>
                  <span className="font-mono text-[11px] font-normal text-anthracite-muted">
                    {COMPANY_INFO.socials.tiktokHandle}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Smart Technical Qualification Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-anthracite-border bg-anthracite-deep/95 p-6 shadow-2xl sm:p-9"
            >
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Solicitud de Evaluación Técnica
                  </h3>
                  <p className="mt-0.5 text-xs text-anthracite-muted">
                    Respuesta directa por nuestro equipo de ingeniería.
                  </p>
                </div>
                <ShieldCheck className="h-6 w-6 text-petrol-glow" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-xs text-white/80">
                    Nombre y Apellido *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Ing. Carlos Mendoza"
                    className="w-full rounded-xl border border-anthracite-border bg-anthracite px-4 py-3 text-sm text-white placeholder-anthracite-muted/60 transition-colors focus:border-petrol-glow focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-xs text-white/80">
                    Empresa / Organización *
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nombre de la empresa o planta"
                    className="w-full rounded-xl border border-anthracite-border bg-anthracite px-4 py-3 text-sm text-white placeholder-anthracite-muted/60 transition-colors focus:border-petrol-glow focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-xs text-white/80">
                    Gerencia o Área
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-xl border border-anthracite-border bg-anthracite px-4 py-3 text-sm text-white transition-colors focus:border-petrol-glow focus:outline-none"
                  >
                    <option>Gerencia de Planta / Operaciones</option>
                    <option>Dirección / Coordinación de TI</option>
                    <option>Administración de Galpón / Logística</option>
                    <option>Dirección General / Compras</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-xs text-white/80">
                    Ciudad / Zona Industrial
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Valencia, Guacara, San Diego..."
                    className="w-full rounded-xl border border-anthracite-border bg-anthracite px-4 py-3 text-sm text-white placeholder-anthracite-muted/60 transition-colors focus:border-petrol-glow focus:outline-none"
                  />
                </div>
              </div>

              {/* Multi-select Engineering Pillars */}
              <div className="mt-5">
                <label className="mb-2 block font-mono text-xs text-white/80">
                  Áreas Críticas a Evaluar (puedes marcar varias)
                </label>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {INTEREST_OPTIONS.map((option) => {
                    const active = interests.includes(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => toggleInterest(option)}
                        className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                          active
                            ? 'border-petrol-glow bg-petrol/20 text-white'
                            : 'border-anthracite-border bg-anthracite/60 text-anthracite-muted hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            active
                              ? 'border-petrol-glow bg-petrol text-white'
                              : 'border-anthracite-muted/50'
                          }`}
                        >
                          {active && <CheckCircle2 className="h-3 w-3" />}
                        </span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-1.5 block font-mono text-xs text-white/80">
                  Breve contexto del requerimiento (opcional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. Requerimos respaldar línea de control y servidores ante microcortes, o interconectar dos galpones con fibra..."
                  className="w-full resize-none rounded-xl border border-anthracite-border bg-anthracite px-4 py-3 text-sm text-white placeholder-anthracite-muted/60 transition-colors focus:border-petrol-glow focus:outline-none"
                />
              </div>

              {submitted && (
                <div className="mt-4 rounded-xl border border-petrol/40 bg-petrol/15 px-4 py-3 text-xs text-petrol-glow">
                  ¡Solicitud estructurada! Se ha abierto el canal directo de
                  WhatsApp con el resumen técnico para atención inmediata.
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-signal px-6 py-4 text-sm font-semibold text-white shadow-glow-signal transition-all duration-300 hover:-translate-y-0.5 hover:bg-signal-hover"
                >
                  <Send className="h-4 w-4" />
                  <span>Enviar Solicitud Directa a Ingeniería</span>
                </button>

                <button
                  type="button"
                  onClick={handleEmailFallback}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-xs font-semibold text-white transition-colors hover:border-petrol-glow hover:bg-petrol/15"
                >
                  <Mail className="h-4 w-4 text-petrol-glow" />
                  <span>Enviar por Correo</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
