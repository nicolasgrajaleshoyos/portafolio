import React, { useState, useEffect, useRef } from 'react';
import { GitHubIcon, LinkedInIcon, EmailIcon, CopyIcon, CheckIcon } from '@/components/Icons/SocialIcons.tsx';
import { CONTACT_EMAIL } from '@/config';
import { FaWhatsapp, FaPaperPlane } from 'react-icons/fa6';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const [name, setName] = useState('');
  const [from, setFrom] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0,
      }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedFrom = from.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedFrom || !trimmedMessage) {
      setError('Por favor completa todos los campos.');
      return;
    }
    if (!EMAIL_RE.test(trimmedFrom)) {
      setError('Introduce un correo electrónico válido.');
      return;
    }

    setError('');
    const subject = encodeURIComponent(`Mensaje de portafolio de ${trimmedName}`);
    const body = encodeURIComponent(
      `Nombre: ${trimmedName}\nCorreo: ${trimmedFrom}\n\n${trimmedMessage}`
    );
    // mailto: abre el cliente de correo del visitante
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    'peer w-full rounded-xl border border-slate-300 bg-white px-4 pb-2.5 pt-6 text-dark placeholder-transparent transition-all focus:border-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-light';
  const labelClass =
    'pointer-events-none absolute left-4 top-2 text-xs font-semibold text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-orange-600 dark:text-slate-400';

  const channels = [
    {
      label: 'WhatsApp',
      value: '+57 314 862 7416',
      href: 'https://wa.me/573148627416?text=Hola%20Nicolas%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte.',
      Icon: FaWhatsapp,
      tile: 'bg-emerald-500',
    },
    {
      label: 'LinkedIn',
      value: 'Nicolas Grajales Hoyos',
      href: 'https://www.linkedin.com/in/nicolas-grajales-hoyos-12182a353/',
      Icon: LinkedInIcon,
      tile: 'bg-[#0a66c2]',
    },
    {
      label: 'GitHub',
      value: '@nicolasgrajaleshoyos',
      href: 'https://github.com/nicolasgrajaleshoyos',
      Icon: GitHubIcon,
      tile: 'bg-slate-900 dark:bg-slate-700',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`relative overflow-hidden bg-white py-28 transition-all duration-700 ease-out dark:bg-dark ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.3)_0%,transparent_65%)] dark:bg-[radial-gradient(circle,rgba(249,115,22,0.15)_0%,transparent_65%)] will-change-transform animate-aurora" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.15)_0%,transparent_65%)] dark:bg-[radial-gradient(circle,rgba(239,68,68,0.12)_0%,transparent_65%)] will-change-transform animate-aurora [animation-delay:-9s]" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-14 lg:grid-cols-2">
          {/* Columna izquierda: mensaje + canales */}
          <div className="text-center lg:text-left">
            <span className="section-eyebrow">Hablemos</span>
            <h2 className="font-heading text-4xl font-extrabold leading-tight text-dark dark:text-light md:text-6xl">
              ¿Construimos algo <span className="text-gradient">juntos</span>?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base text-medium dark:text-slate-400 sm:text-lg lg:mx-0">
              Tienes una idea, un proyecto o una vacante en mente. Escríbeme por el canal que prefieras y te respondo pronto.
            </p>

            {/* Tarjeta de correo destacada */}
            <div className="mt-10 rounded-3xl bg-gradient-to-r from-red-600 to-orange-500 p-[2px] text-left shadow-xl shadow-orange-500/20">
              <div className="flex flex-col gap-4 rounded-[calc(1.5rem-2px)] bg-white p-5 dark:bg-slate-900 sm:flex-row sm:items-center lg:flex-col lg:items-stretch xl:flex-row xl:items-center">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-orange-500 text-white">
                  <EmailIcon className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Correo</p>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="block font-semibold [overflow-wrap:anywhere] text-dark hover:text-orange-600 dark:text-light">
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <button
                  onClick={handleCopyEmail}
                  type="button"
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-200 ${
                    copied
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 text-dark hover:bg-slate-200 dark:bg-slate-800 dark:text-light dark:hover:bg-slate-700'
                  }`}
                >
                  {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
                  {copied ? '¡Copiado!' : 'Copiar'}
                </button>
              </div>
            </div>

            {/* Otros canales */}
            <ul className="mt-4 grid gap-3 text-left sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {channels.map(({ label, value, href, Icon, tile }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-card group flex h-full flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <span className="flex items-center justify-between">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${tile}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <span aria-hidden="true" className="text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500">
                        ↗
                      </span>
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-dark dark:text-light">{label}</span>
                      <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Respondo normalmente en menos de 24 horas
            </p>
          </div>

          {/* Columna derecha: formulario tipo ventana de correo */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white/90 text-left shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-950/60">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-sm font-semibold text-slate-600 dark:text-slate-300">Nuevo mensaje</span>
            </div>

            <div className="space-y-5 p-6 sm:p-8">
              <p className="rounded-xl bg-slate-50 px-4 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/60 dark:text-slate-400">
                Para: <span className="font-semibold text-dark dark:text-light">Nicolas Grajales</span>
              </p>
              <div className="relative">
                <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Nombre" className={inputClass} />
                <label htmlFor="name" className={labelClass}>Tu nombre</label>
              </div>
              <div className="relative">
                <input id="from" type="email" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="email" placeholder="Correo" className={inputClass} />
                <label htmlFor="from" className={labelClass}>Tu correo electrónico</label>
              </div>
              <div className="relative">
                <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="Mensaje" className={`${inputClass} resize-none`} />
                <label htmlFor="message" className={labelClass}>¿En qué te puedo ayudar?</label>
              </div>

              {error && (
                <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400" role="alert">{error}</p>
              )}

              <button
                type="submit"
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-6 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                Enviar mensaje
                <FaPaperPlane className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
