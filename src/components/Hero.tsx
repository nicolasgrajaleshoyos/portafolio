import React, { useState, useEffect } from 'react';
import { GitHubIcon, LinkedInIcon, EmailIcon, DownloadIcon } from '@/components/Icons/SocialIcons.tsx';
import { CONTACT_EMAIL } from '@/config';
import OpenSign from '@/components/OpenSign';
import { SiReact, SiTypescript, SiSpringboot, SiNodedotjs } from 'react-icons/si';
import { FaLocationDot } from 'react-icons/fa6';

const useTypingEffect = (words: string[], typeSpeed = 150, deleteSpeed = 100, delay = 1000) => {
  const [text, setText] = useState(words[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStarted(true);
      setIsDeleting(true);
    }, delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    const handleTyping = () => {
      const currentWord = words[wordIndex];
      const updatedText = isDeleting
        ? currentWord.substring(0, text.length - 1)
        : currentWord.substring(0, text.length + 1);

      setText(updatedText);

      if (!isDeleting && updatedText === currentWord) {
        setTimeout(() => setIsDeleting(true), delay);
      } else if (isDeleting && updatedText === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    };

    const speed = isDeleting ? deleteSpeed : typeSpeed;
    const timeout = setTimeout(handleTyping, speed);
    return () => clearTimeout(timeout);
  }, [started, text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, delay]);

  return text;
};


const MARQUEE = ['React', 'TypeScript', 'Node.js', 'Spring Boot', 'Laravel', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'Python', 'Next.js', 'MongoDB', 'Git'];

const FLOATING = [
  // Posicionadas fuera de la tarjeta: solo rozan el borde, nunca la cara.
  { icon: SiReact, label: 'React', color: 'text-sky-500', pos: '-left-24 top-8', delay: '0s' },
  { icon: SiTypescript, label: 'TypeScript', color: 'text-blue-600', pos: '-right-28 top-20', delay: '1.5s' },
  { icon: SiSpringboot, label: 'Spring Boot', color: 'text-green-500', pos: '-left-28 bottom-28', delay: '3s' },
  { icon: SiNodedotjs, label: 'Node.js', color: 'text-emerald-500', pos: '-right-24 bottom-16', delay: '4.5s' },
];

const STATS = [
  { value: '+3', label: 'Años programando' },
  { value: '10+', label: 'Proyectos' },
  { value: '18+', label: 'Tecnologías' },
];

const ROLES = ['Desarrollador Full Stack', 'Creador de experiencias digitales', 'Entusiasta del hacking ético'];

const TypedRole: React.FC = () => {
  const typedText = useTypingEffect(ROLES, 100, 50, 2000);
  return <span className="text-emerald-600 dark:text-emerald-400">"{typedText}</span>;
};

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative flex min-h-screen flex-col overflow-hidden pt-28 md:pt-24">
      {/* Fondo: aurora + rejilla */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-orange-50 via-white to-white dark:from-[#050b1a] dark:via-dark dark:to-dark" />
      <div className="absolute inset-0 -z-10 bg-grid" />
      <div className="pointer-events-none absolute -z-10 -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.4)_0%,transparent_65%)] dark:bg-[radial-gradient(circle,rgba(249,115,22,0.2)_0%,transparent_65%)] will-change-transform animate-aurora" />
      <div className="pointer-events-none absolute -z-10 top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.4)_0%,transparent_65%)] dark:bg-[radial-gradient(circle,rgba(217,119,6,0.2)_0%,transparent_65%)] will-change-transform animate-aurora [animation-delay:-6s]" />
      <div className="pointer-events-none absolute -z-10 -bottom-40 left-1/3 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.3)_0%,transparent_65%)] dark:bg-[radial-gradient(circle,rgba(234,88,12,0.2)_0%,transparent_65%)] will-change-transform animate-aurora [animation-delay:-12s]" />

      <div className="container relative z-10 mx-auto flex flex-1 items-center px-4 sm:px-6 lg:px-8">
        <div className="flex w-full flex-col-reverse items-center justify-between gap-14 md:flex-row">
          <div className="w-full min-w-0 text-center md:w-[55%] md:pt-28 md:text-left">
            {/* Letrero "ABIERTO": en escritorio cuelga del logo (Header); en móvil, aquí. */}
            <div className="mb-6 inline-flex origin-top animate-swing flex-col items-center motion-reduce:animate-none md:hidden">
              <svg viewBox="0 0 200 34" aria-hidden="true" className="h-auto w-[12.5rem] text-slate-400 dark:text-slate-500">
                <line x1="100" y1="5" x2="24" y2="34" stroke="currentColor" strokeWidth="1.5" />
                <line x1="100" y1="5" x2="176" y2="34" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="100" cy="5" r="4.5" className="fill-slate-500 dark:fill-slate-400" />
              </svg>
              <OpenSign />
            </div>

            {/* Rol como comentario de código */}
            <p className="mb-4 flex items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] sm:gap-3 sm:text-sm sm:tracking-[0.25em] text-slate-500 dark:text-slate-400 md:justify-start">
              <span className="h-px w-6 bg-gradient-to-r sm:w-10 from-red-500 to-orange-500" />
              Ingeniero en Informática
            </p>

            {/* Nombre en una sola línea con trazo dibujado */}
            <h1 className="mb-8 whitespace-nowrap font-heading text-[clamp(1.6rem,10vw,2.25rem)] md:text-[clamp(2.1rem,5vw,4.5rem)] font-extrabold leading-none tracking-tight text-dark dark:text-light">
              Nicolas{' '}
              <span className="relative inline-block">
                <span className="text-gradient">Grajales</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-3 left-0 h-[0.3em] w-full overflow-visible"
                >
                  <path
                    d="M4 16 C 60 4, 120 4, 170 12 S 260 20, 296 8"
                    fill="none"
                    stroke="url(#hero-stroke)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength={1}
                    className="animate-draw motion-reduce:animate-none"
                  />
                  <defs>
                    <linearGradient id="hero-stroke" x1="0" x2="1">
                      <stop offset="0" stopColor="#ef4444" />
                      <stop offset="1" stopColor="#f97316" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <span className="text-red-500">.</span>
            </h1>

            {/* Rol animado en una mini ventana de código */}
            <div className="mx-auto mb-6 flex min-h-[4.75rem] w-full max-w-[30rem] items-center lg:min-h-0 lg:max-w-[33rem] gap-3 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-left font-mono text-xs shadow-lg sm:text-sm shadow-orange-500/5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 md:mx-0">
              <span className="flex flex-shrink-0 gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="min-w-0">
                <span className="text-orange-600 dark:text-amber-400">const</span>{' '}
                <span className="text-dark dark:text-light">rol</span>{' '}
                <span className="text-slate-400">=</span>{' '}
                <TypedRole />
                <span className="ml-px inline-block h-5 w-2 translate-y-1 animate-blink bg-red-500" />
                <span className="text-emerald-600 dark:text-emerald-400">"</span>
              </span>
            </div>

            <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-medium dark:text-slate-400 md:mx-0 md:text-lg">
              Convierto ideas en productos web{' '}
              <mark className="rounded bg-transparent bg-gradient-to-t from-orange-500/25 to-transparent bg-[length:100%_45%] bg-bottom bg-no-repeat px-0.5 font-semibold text-dark dark:text-light">
                rápidos y escalables
              </mark>
              , con un diseño que{' '}
              <mark className="rounded bg-transparent bg-gradient-to-t from-orange-500/25 to-transparent bg-[length:100%_45%] bg-bottom bg-no-repeat px-0.5 font-semibold text-dark dark:text-light">
                se siente
              </mark>
              .
            </p>

            <div className="mb-10 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-orange-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-amber-600/30"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                Ver Proyectos
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
              <a
                href="/cv.pdf"
                download="CV_Nicolas_Grajales.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-7 py-3.5 text-base font-bold text-dark backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900/60 dark:text-light dark:hover:border-primary"
              >
                <DownloadIcon className="h-5 w-5 text-primary" />
                Descargar CV
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 md:justify-start">
              <dl className="flex flex-wrap justify-center gap-x-5 gap-y-4 sm:gap-8 md:justify-start md:gap-x-5 lg:gap-x-8">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-heading text-3xl font-extrabold text-dark dark:text-light">{s.value}</dd>
                    <dd className="text-xs font-medium uppercase tracking-wider text-slate-500">{s.label}</dd>
                  </div>
                ))}
              </dl>
              <div className="hidden h-12 w-px bg-slate-300 dark:bg-slate-700 xl:block" />
              <div className="flex items-center gap-2">
                {[
                  { href: 'https://github.com/nicolasgrajaleshoyos', label: 'GitHub', Icon: GitHubIcon },
                  { href: 'https://www.linkedin.com/in/nicolas-grajales-hoyos-12182a353/', label: 'LinkedIn', Icon: LinkedInIcon },
                  { href: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`, label: 'Email', Icon: EmailIcon },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="rounded-xl border border-slate-200 bg-white/80 p-2.5 text-slate-600 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:text-primary dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Foto: tarjeta limpia a su resolución real, cara despejada */}
          <div className="flex justify-center md:w-[45%]">
            <div className="group relative w-[min(16rem,60vw)] sm:w-72 lg:w-80">
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 opacity-40 blur-3xl" />
              <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[2rem] bg-gradient-to-br from-orange-400 to-amber-500 opacity-80 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5 group-hover:rotate-6" />
              <div className="relative rounded-[2rem] bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 p-[3px] shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
                <div className="aspect-[3/4] overflow-hidden rounded-[calc(2rem-3px)] bg-white">
                  <img
                    src="/icons/foto_hero.webp"
                    alt="Nicolas Grajales"
                    width={640}
                    height={853}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/60 bg-white/90 px-4 py-2 text-sm font-semibold text-dark shadow-xl dark:border-slate-700 dark:bg-slate-900/90 dark:text-light">
                <FaLocationDot className="h-4 w-4 text-red-500" aria-hidden="true" /> Pereira, Colombia
              </div>

              {FLOATING.map(({ icon: Icon, label, color, pos, delay }) => (
                <div
                  key={label}
                  className={`absolute ${pos} hidden items-center gap-2 rounded-2xl border border-white/60 bg-white/90 px-3 py-2 text-sm font-semibold text-dark shadow-xl animate-float motion-reduce:animate-none dark:border-slate-700/60 dark:bg-slate-900/90 dark:text-light xl:flex`}
                  style={{ animationDelay: delay }}
                >
                  <Icon className={`h-5 w-5 ${color}`} aria-hidden="true" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cinta de tecnologías */}
      <div className="relative z-10 mt-12 -rotate-1 border-y border-slate-200 bg-white/90 py-4 dark:border-slate-800 dark:bg-slate-950/90">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} aria-hidden={i >= MARQUEE.length} className="flex items-center gap-10 font-heading text-lg font-bold text-slate-400 dark:text-slate-500">
              {t}
              <span className="text-gradient">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
