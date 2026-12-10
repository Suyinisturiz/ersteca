import React from 'react';
import { COMPANY_INFO, NAV_LINKS, SERVICE_PILLARS } from '../data/content';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './ui/SocialIcons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-anthracite-deep text-white">
      {/* Subtle Top Dual-Color Conduit Line inspired by ERSTECA logo */}
      <div className="h-1 w-full bg-gradient-to-r from-petrol via-petrol-glow to-signal opacity-80" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a href="#inicio" className="inline-block">
              <img
                src={`${import.meta.env.BASE_URL}images/logo-light.png`}
                alt="ERSTECA"
                className="h-16 w-auto object-contain drop-shadow-[0_3px_16px_rgba(72,169,166,0.24)] sm:h-20"
              />
            </a>

            <p className="mt-3 max-w-md font-mono text-xs font-semibold uppercase tracking-wider text-petrol-glow">
              {COMPANY_INFO.fullName}
            </p>

            <p className="mt-3 max-w-md font-display text-base font-medium italic text-white/90">
              “{COMPANY_INFO.slogan}.”
            </p>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-anthracite-muted">
              Firma venezolana de ingeniería e integración tecnológica
              especializada en infraestructura crítica empresarial e industrial
              bajo modalidad llave en mano.
            </p>

            <div className="mt-5 inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-white/85">
              <img
                src={`${import.meta.env.BASE_URL}images/isotipo-light.svg`}
                alt="Isotipo ERSTECA"
                className="h-4 w-auto object-contain"
              />
              <span>{COMPANY_INFO.name}</span>
              <span className="text-petrol-glow">•</span>
              <span>RIF {COMPANY_INFO.rif}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-petrol-glow">
              Navegación
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-anthracite-muted">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contacto"
                  className="font-medium text-signal transition-colors hover:text-signal-hover"
                >
                  Solicitar Diagnóstico →
                </a>
              </li>
            </ul>
          </div>

          {/* Pillars & Socials Column */}
          <div className="lg:col-span-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-petrol-glow">
              Especialidades B2B
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-anthracite-muted">
              {SERVICE_PILLARS.map((p) => (
                <li key={p.id}>
                  <a
                    href="#soluciones"
                    className="transition-colors hover:text-white"
                  >
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={COMPANY_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp ERSTECA"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-anthracite-muted transition-all hover:border-petrol-glow hover:bg-petrol/20 hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${COMPANY_INFO.socials.instagramHandle}`}
                title={`Instagram ${COMPANY_INFO.socials.instagramHandle}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-anthracite-muted transition-all hover:border-signal hover:bg-signal/15 hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok ${COMPANY_INFO.socials.tiktokHandle}`}
                title={`TikTok ${COMPANY_INFO.socials.tiktokHandle}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-anthracite-muted transition-all hover:border-petrol-glow hover:bg-petrol/20 hover:text-white"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-anthracite-muted sm:flex-row">
          <p>
            © {currentYear} {COMPANY_INFO.fullName} ({COMPANY_INFO.name} ·{' '}
            {COMPANY_INFO.rif}). Todos los derechos reservados.
          </p>
          <p className="font-mono text-[11px]">{COMPANY_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
};
