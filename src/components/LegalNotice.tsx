import React from 'react';
import { CONTACT_EMAIL } from '@/config';

interface LegalNoticeProps {
  page: 'terms' | 'privacy';
}

const LegalNotice: React.FC<LegalNoticeProps> = ({ page }) => {
  const isTerms = page === 'terms';

  return (
    <section className="pt-28 pb-24 bg-white dark:bg-dark-secondary min-h-[70vh]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <a
          href="/"
          className="inline-block text-sm font-semibold text-red-700 dark:text-orange-400 hover:underline mb-6"
        >
          ← Volver al inicio
        </a>
        <h1 className="text-3xl md:text-4xl font-extrabold font-heading text-dark dark:text-light mb-6">
          {isTerms ? 'Términos y Condiciones de Uso' : 'Política de Privacidad'}
        </h1>
        {isTerms ? (
          <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
            <p>
              Este sitio web (<a href="https://nicolasgrajaleshoyos.com/" className="underline">nicolasgrajaleshoyos.com</a>) es el portafolio profesional personal de Nicolas Grajales Hoyos, Ingeniero en Informática y Desarrollador Full Stack en Pereira, Risaralda, Colombia.
            </p>
            <h2 className="text-xl font-bold font-heading text-dark dark:text-light pt-2">Propiedad intelectual</h2>
            <p>
              Los textos, diseño y material propio del portafolio pertenecen a su autor. Los proyectos listados enlazan a sus respectivos repositorios públicos en GitHub bajo las licencias indicadas en cada uno.
            </p>
            <h2 className="text-xl font-bold font-heading text-dark dark:text-light pt-2">Contacto</h2>
            <p>
              Para consultas profesionales o legales puedes escribir a{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-red-700 dark:text-orange-400 underline">
                {CONTACT_EMAIL}
              </a>.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
            <p>
              En <strong>nicolasgrajaleshoyos.com</strong> se respeta la privacidad de los visitantes. Este sitio no utiliza rastreadores publicitarios ni vende datos personales a terceros.
            </p>
            <h2 className="text-xl font-bold font-heading text-dark dark:text-light pt-2">Datos recopilados</h2>
            <p>
              El sitio únicamente guarda de forma local en tu navegador (<code>localStorage</code>) tu preferencia de tema claro u oscuro. El formulario de contacto abre tu cliente de correo mediante <code>mailto:</code> sin almacenar datos en bases de datos del sitio.
            </p>
            <h2 className="text-xl font-bold font-heading text-dark dark:text-light pt-2">Responsable de contacto</h2>
            <p>
              Si envías un correo a{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-red-700 dark:text-orange-400 underline">
                {CONTACT_EMAIL}
              </a>, tus datos se usarán exclusivamente para responder tu solicitud.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default LegalNotice;
