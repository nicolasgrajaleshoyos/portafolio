import React from 'react';
import { CONTACT_EMAIL } from '@/config';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-dark text-slate-300 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <nav aria-label="Enlaces del pie de página" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-300">
          <a href="/about" className="hover:text-cyan-400 transition-colors">Sobre mí</a>
          <a href="/projects" className="hover:text-cyan-400 transition-colors">Proyectos</a>
          <a href="/contact" className="hover:text-cyan-400 transition-colors">Contacto</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-cyan-400 transition-colors">{CONTACT_EMAIL}</a>
          <a href="/terms" className="hover:text-cyan-400 transition-colors">Términos</a>
          <a href="/privacy" className="hover:text-cyan-400 transition-colors">Privacidad</a>
        </nav>
        <p className="text-sm">&copy; {currentYear} Nicolas Grajales. Todos los derechos reservados.</p>
        <p className="text-xs text-slate-300">si lo puedes soñar lo puedes programar .</p>
      </div>
    </footer>
  );
};

export default Footer;
