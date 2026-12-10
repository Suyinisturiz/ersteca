import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS } from '../data/content';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './ui/SocialIcons';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top Executive Telemetry Strip (collapses smoothly on scroll) */}
      <div
        className={`hidden overflow-hidden border-b border-white/10 bg-anthracite-deep/95 transition-all duration-300 lg:block ${
          scrolled ? 'max-h-0 border-transparent opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 font-mono text-[11px] tracking-wider text-anthracite-muted">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white/95">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-petrol-glow" />
              {COMPANY_INFO.fullName}
            </span>
            <span className="text-white/25">|</span>
            <span className="text-white/80">RIF {COMPANY_INFO.rif}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="inline-flex items-center gap-2 text-white/80">
              <Phone className="h-3 w-3 text-petrol-glow" />
              <a
                href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                className="transition-colors hover:text-white"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              <span className="text-white/25">/</span>
              <a
                href={`tel:${COMPANY_INFO.secondaryPhoneDisplay.replace(/\s+/g, '')}`}
                className="transition-colors hover:text-white"
              >
                {COMPANY_INFO.secondaryPhoneDisplay}
              </a>
            </div>
            <span className="text-white/25">|</span>
            <div className="flex items-center gap-3">
              <a
                href={COMPANY_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp ERSTECA"
                className="text-anthracite-muted transition-colors hover:text-petrol-glow"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${COMPANY_INFO.socials.instagramHandle}`}
                title={`Instagram ${COMPANY_INFO.socials.instagramHandle}`}
                className="text-anthracite-muted transition-colors hover:text-white"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={COMPANY_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok ${COMPANY_INFO.socials.tiktokHandle}`}
                title={`TikTok ${COMPANY_INFO.socials.tiktokHandle}`}
                className="text-anthracite-muted transition-colors hover:text-white"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-anthracite/90 py-3 shadow-executive backdrop-blur-xl'
            : 'bg-gradient-to-b from-anthracite-deep/85 to-transparent py-4 lg:py-5'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6">
          {/* Official Brand Logo (Light text version for dark architectural header) */}
          <motion.a
            href="#inicio"
            initial={{ opacity: 0, y: -8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="group relative flex shrink-0 items-center gap-3 focus:outline-none"
            aria-label="ERSTECA Inicio"
          >
            <span className="relative inline-block">
              <img
                src={`${import.meta.env.BASE_URL}images/logo-light.png`}
                alt="ERSTECA Ingeniería e Integración Tecnológica"
                className={`w-auto object-contain drop-shadow-[0_3px_16px_rgba(72,169,166,0.28)] transition-all duration-300 group-hover:scale-[1.03] ${
                  scrolled ? 'h-12 sm:h-14' : 'h-14 sm:h-16 lg:h-20'
                }`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  WebkitMaskImage: `url(${import.meta.env.BASE_URL}images/logo-light.png)`,
                  maskImage: `url(${import.meta.env.BASE_URL}images/logo-light.png)`,
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskPosition: 'center',
                }}
              >
                <span className="animate-logo-sheen-nav logo-sheen-hover block h-full w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
              </span>
            </span>
          </motion.a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 rounded-xl bg-signal px-5 py-2.5 text-sm font-semibold text-white shadow-glow-signal transition-all duration-300 hover:-translate-y-0.5 hover:bg-signal-hover"
            >
              <span>Solicitar Diagnóstico</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2.5 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="border-b border-white/10 bg-anthracite-deep/98 px-5 pb-6 pt-3 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs text-anthracite-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-petrol-glow" />
                RIF {COMPANY_INFO.rif}
              </span>
              <span>Valencia, Carabobo</span>
            </div>

            <ul className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3.5 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4">
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-signal px-5 py-3 text-sm font-semibold text-white shadow-glow-signal"
              >
                Solicitar Diagnóstico en Sitio
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="flex items-center justify-between px-1 pt-1">
                <div className="flex flex-col gap-0.5 font-mono text-xs text-white/80">
                  <a href={`tel:${COMPANY_INFO.phoneDisplay.replace(/\s+/g, '')}`}>
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.secondaryPhoneDisplay.replace(/\s+/g, '')}`}
                    className="text-anthracite-muted"
                  >
                    {COMPANY_INFO.secondaryPhoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-4 text-anthracite-muted">
                  <a
                    href={COMPANY_INFO.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={COMPANY_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram ${COMPANY_INFO.socials.instagramHandle}`}
                    title={`Instagram ${COMPANY_INFO.socials.instagramHandle}`}
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={COMPANY_INFO.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`TikTok ${COMPANY_INFO.socials.tiktokHandle}`}
                    title={`TikTok ${COMPANY_INFO.socials.tiktokHandle}`}
                  >
                    <TikTokIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
