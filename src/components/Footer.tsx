import React from 'react';
import { CONTACT_EMAIL } from '@/config';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative bg-[#050b1a] text-slate-300 pt-10 pb-40 sm:pb-10 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-red-500 before:to-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <nav aria-label="Enlaces del pie de página" className="flex flex-wrap justify-center gap-x-5 text-xs text-slate-300">
          <a href="/about" className="py-2 hover:text-orange-400 transition-colors">Sobre mí</a>
          <a href="/projects" className="py-2 hover:text-orange-400 transition-colors">Proyectos</a>
          <a href="/contact" className="py-2 hover:text-orange-400 transition-colors">Contacto</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="py-2 hover:text-orange-400 transition-colors">{CONTACT_EMAIL}</a>
          <a href="/terms" className="py-2 hover:text-orange-400 transition-colors">Términos</a>
          <a href="/privacy" className="py-2 hover:text-orange-400 transition-colors">Privacidad</a>
        </nav>
        <p className="text-sm">&copy; {currentYear} Nicolas Grajales. Todos los derechos reservados.</p>
        <p className="text-sm font-heading font-semibold text-gradient">Si lo puedes soñar, lo puedes programar.</p>
      </div>
    </footer>
  );
};

export default Footer;
