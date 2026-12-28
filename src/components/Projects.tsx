import React, { useState } from 'react';
import { type Project } from '@/types';
import { GitHubIcon, ExternalLinkIcon } from '@/components/Icons/SocialIcons.tsx';
import Reveal from '@/components/Reveal';
import { FaLock } from 'react-icons/fa6';

const projects: Project[] = [
  {
    id: 7,
    title: 'Cancheros: Torneos de Fútbol de Barrio',
    description: 'Plataforma web y de escritorio para organizar torneos de fútbol amateur, con un diseño inspirado en los barrios de Colombia. Reúne torneos, equipos, jugadores, partidos, canchas y árbitros en un panel con permisos según el rol, y tiene un sitio público con calendario, tabla de posiciones, estadísticas, noticias y galería. Proyecto actualmente en construcción.',
    imageUrl: '/icons/cancheros.webp',
    tags: ['Next.js', 'React 19', 'JavaScript', 'Tailwind CSS', 'SQLite', 'Tauri'],
    category: 'fullstack',
    badge: '🚧 En Construcción',
    codeUrl: 'https://github.com/nicolasgrajaleshoyos/soccer',
  },
  {
    id: 6,
    title: 'Inventrak: ERP para Pequeños Negocios',
    description: 'ERP que reúne en un solo lugar la operación de un negocio: ventas, créditos, devoluciones, inventario, materia prima, proveedores, gastos y recursos humanos. Cada movimiento se registra en su módulo y el panel de inicio muestra la utilidad del mes, lo que entró y salió, y los pendientes por revisar. También genera comprobantes de nómina, primas y liquidaciones, y copias de seguridad. Proyecto actualmente en construcción.',
    imageUrl: '/icons/inventrak.webp',
    tags: ['Laravel', 'PHP', 'JavaScript', 'Tailwind CSS', 'SQLite', 'NativePHP'],
    category: 'fullstack',
    badge: '🚧 En Construcción',
  },
  {
    id: 5,
    title: 'Portal Web Institucional FONCALDAS',
    description: 'Administración, optimización y mejora continua del sitio web institucional del Fondo de Empleados FONCALDAS (Práctica Profesional, Manizales). Mejoras en rendimiento, accesibilidad, navegación y gestión de contenidos.',
    imageUrl: '/icons/foncaldas.webp',
    tags: ['Web', 'UI/UX', 'Optimización', 'Práctica Profesional'],
    category: 'fullstack',
    badge: 'Práctica Profesional',
    codeUrl: 'https://github.com/nicolasgrajaleshoyos/FonCaldas',
  },
  {
    id: 1,
    title: 'DSS Comparador de Países Backend',
    description: 'Backend del sistema de soporte a decisiones (DSS) para comparar países, proporcionando una API RESTful para gestionar y servir datos estadísticos e indicadores globales.',
    imageUrl: '/icons/backend.webp',
    tags: ['Spring Boot', 'Java', 'PostgreSQL', 'REST API'],
    category: 'backend',
    badge: 'Académico & DSS',
    codeUrl: 'https://github.com/nicolasgrajaleshoyos/DSS-Comparador-de-Pa-ses-Backend',
  },
  {
    id: 2,
    title: 'DSS Comparador de Países Frontend',
    description: 'Un sistema de soporte a decisiones (DSS) que permite comparar países utilizando análisis de datos, filtros avanzados y visualizaciones interactivas.',
    imageUrl: '/icons/frontend.webp',
    tags: ['TypeScript', 'Tailwind CSS', 'JavaScript', 'Chart.js'],
    category: 'frontend',
    badge: 'Académico & DSS',
    codeUrl: 'https://github.com/nicolasgrajaleshoyos/DSS-Comparador-de-Pa-ses-Frontend',
  },
  {
    id: 3,
    title: 'Sitio Web de Portafolio',
    description: 'Portafolio web personal, moderno y responsive diseñado con modo oscuro, animaciones fluidas y mejores prácticas de SEO.',
    imageUrl: '/icons/portafolio.webp',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite'],
    category: 'fullstack',
    badge: 'En Producción',
    codeUrl: 'https://github.com/nicolasgrajaleshoyos/portafolio',
  },
  {
    id: 4,
    title: 'Sistema para Empresa de Arepas',
    description: 'Sistema de software desarrollado a medida para una empresa familiar productora de arepas en Popayán, optimizando la gestión de inventario, ventas y clientes.',
    imageUrl: '/icons/arepas.webp',
    tags: ['Laravel', 'Laravel Native', 'PHP', 'MySQL'],
    category: 'fullstack',
    badge: 'Impacto Real en Negocio',
    codeUrl: 'https://github.com/nicolasgrajaleshoyos/arpas_el_buen_sabor',
  },
];

type CategoryFilter = 'all' | 'fullstack' | 'backend' | 'frontend';

const categories: { label: string; value: CategoryFilter }[] = [
  { label: 'Todos', value: 'all' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'Backend', value: 'backend' },
  { label: 'Frontend', value: 'frontend' },
];

const ACCENTS: Record<NonNullable<Project['category']>, { grad: string; text: string; glow: string }> = {
  fullstack: { grad: 'from-emerald-500 to-green-600', text: 'text-emerald-600 dark:text-emerald-300', glow: 'shadow-emerald-500/30' },
  backend: { grad: 'from-amber-500 to-orange-600', text: 'text-amber-600 dark:text-amber-300', glow: 'shadow-amber-500/30' },
  frontend: { grad: 'from-sky-500 to-blue-600', text: 'text-blue-600 dark:text-sky-300', glow: 'shadow-blue-500/30' },
};

const CATEGORY_LABEL: Record<NonNullable<Project['category']>, string> = {
  fullstack: 'Full Stack',
  backend: 'Backend',
  frontend: 'Frontend',
};

const ProjectRow: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const [loaded, setLoaded] = useState(false);
  const category = project.category ?? 'fullstack';
  const accent = ACCENTS[category];
  const reversed = index % 2 === 1;
  const repoPath = project.codeUrl?.replace(/^https?:\/\//, '') ?? 'Proyecto privado';

  return (
    <article className={`group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14`}>
      {/* 🖥 Captura en ventana de navegador con inclinación 3D */}
      <div className={`relative lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
        <div className={`absolute -inset-4 rounded-[2rem] bg-gradient-to-br ${accent.grad} opacity-25 blur-2xl transition-opacity duration-500 group-hover:opacity-50`} />
        <div className={`absolute inset-0 ${reversed ? '-translate-x-4' : 'translate-x-4'} translate-y-4 rounded-2xl bg-gradient-to-br ${accent.grad} opacity-70`} />
        <div
          className={`relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl ${accent.glow} transition-transform duration-500 ease-out group-hover:-translate-y-2 dark:border-slate-700 dark:bg-slate-900 motion-reduce:transition-none`}
        >
          <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2.5 dark:border-slate-700 dark:bg-slate-800">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 font-mono text-[0.6875rem] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <FaLock className="mr-1.5 inline h-2.5 w-2.5 -translate-y-px text-emerald-500" aria-hidden="true" />{repoPath}
            </span>
          </div>
          <div className="relative min-h-[12rem] overflow-hidden bg-slate-100 dark:bg-slate-800">
            {!loaded && <div className="absolute inset-0 animate-pulse bg-slate-200 dark:bg-slate-700" />}
            <img
              src={project.imageUrl}
              alt={`Captura de ${project.title}`}
              width={1600}
              height={800}
              loading="lazy"
              decoding="async"
              onLoad={() => setLoaded(true)}
              className={`block h-auto max-h-[30rem] w-full object-cover object-top transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>
        </div>
      </div>

      {/* 📝 Información */}
      <div className={`relative lg:col-span-5 ${reversed ? 'lg:order-1 lg:text-right' : ''}`}>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-14 ${reversed ? 'right-0' : 'left-0'} select-none font-heading text-[7rem] font-extrabold leading-none text-transparent opacity-30 [-webkit-text-stroke:2px_currentColor] ${accent.text}`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className={`relative flex flex-wrap items-center gap-2 ${reversed ? 'lg:justify-end' : ''}`}>
          <span className={`rounded-full bg-gradient-to-r ${accent.grad} px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md`}>
            {CATEGORY_LABEL[category]}
          </span>
          {project.badge && (
            <span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300">
              {project.badge}
            </span>
          )}
        </div>

        <h3 className="relative mt-4 font-heading text-2xl font-extrabold leading-tight text-dark dark:text-light sm:text-3xl">
          {project.title}
        </h3>
        <p className="relative mt-4 text-base leading-relaxed text-medium dark:text-slate-400">{project.description}</p>

        <ul className={`relative mt-5 flex flex-wrap gap-2 ${reversed ? 'lg:justify-end' : ''}`} aria-label="Tecnologías">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {tag}
            </li>
          ))}
        </ul>

        <div className={`relative mt-7 flex flex-wrap gap-3 ${reversed ? 'lg:justify-end' : ''}`}>
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-dark px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:bg-white dark:text-dark"
            >
              <GitHubIcon className="h-4 w-4" />
              Ver código
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${accent.grad} px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`}
            >
              <ExternalLinkIcon className="h-4 w-4" />
              Ver demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

// 🧱 Componente principal de proyectos
const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 bg-slate-50 dark:bg-[#0a1122] transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-eyebrow">Portafolio</span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark dark:text-light">Proyectos <span className="text-gradient">Destacados</span></h2>
          <p className="text-base sm:text-lg text-medium dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            Soluciones reales, aplicaciones web y arquitecturas diseñadas con código limpio y buenas prácticas.
          </p>

          {/* 🏷 Pestañas de Filtro */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map(cat => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-5 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-red-600 to-amber-600 text-white shadow-lg shadow-orange-600/30 scale-105'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-24 flex max-w-6xl flex-col gap-28">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id}>
              <ProjectRow project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
