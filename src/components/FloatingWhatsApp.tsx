import React from 'react';
import { buildWhatsAppUrl } from '../data/content';
import { WhatsAppIcon } from './ui/SocialIcons';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a Asesoría Técnica ERSTECA por WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full border border-petrol/60 bg-anthracite-deep/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-petrol-glow hover:shadow-glow-petrol"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-petrol-glow opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-petrol-glow" />
      </span>
      <WhatsAppIcon className="h-5 w-5 text-petrol-glow transition-transform duration-300 group-hover:scale-110" />
      <span className="hidden pr-1 text-xs font-semibold tracking-wide text-white sm:inline-block">
        Asesoría Técnica
      </span>
    </a>
  );
};
