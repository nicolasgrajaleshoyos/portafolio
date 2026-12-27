import React, { useState, useEffect, useRef } from 'react';
import { type Skill } from '@/types';
import Reveal from '@/components/Reveal';
import {
  ReactIcon, 
  TypeScriptIcon, 
  NodeJsIcon, 
  TailwindIcon, 
  FigmaIcon, 
  JavaScriptIcon, 
  NextJsIcon, 
  HTMLIcon, 
  CSSIcon, 
  GitIcon 
} from '@/components/Icons/SkillIcons';
import { GraduationCapIcon, AwardIcon } from '@/components/Icons/SocialIcons.tsx';
import { FaPython, FaDocker, FaVuejs, FaAngular, FaGraduationCap, FaBriefcase, FaRocket, FaChartColumn, FaBuilding } from 'react-icons/fa6';
import { SiMongodb, SiPostgresql } from 'react-icons/si';
import { BiLogoVisualStudio } from 'react-icons/bi';
import { PiNotionLogoBold } from 'react-icons/pi';

const skills: Skill[] = [
  { name: 'React', icon: ReactIcon, className: 'text-sky-500' },
  { name: 'TypeScript', icon: TypeScriptIcon, className: 'text-blue-600' },
  { name: 'JavaScript', icon: JavaScriptIcon, className: 'text-yellow-400' },
  { name: 'Next.js', icon: NextJsIcon, className: 'text-slate-800 dark:text-white' },
  { name: 'Node.js', icon: NodeJsIcon, className: 'text-green-500' },
  { name: 'Tailwind CSS', icon: TailwindIcon, className: 'text-teal-500' },
  { name: 'HTML5', icon: HTMLIcon, className: 'text-orange-600' },
  { name: 'CSS3', icon: CSSIcon, className: 'text-blue-500' },
  { name: 'PostgreSQL', icon: SiPostgresql, className: 'text-blue-700' },
  { name: 'MongoDB', icon: SiMongodb, className: 'text-green-500' },
  { name: 'Python', icon: FaPython, className: 'text-sky-600' },
  { name: 'Angular', icon: FaAngular, className: 'text-red-600' },
  { name: 'Vue.js', icon: FaVuejs, className: 'text-emerald-500' },
  { name: 'Docker', icon: FaDocker, className: 'text-sky-500' },
  { name: 'Git', icon: GitIcon, className: 'text-red-600' },
  { name: 'Figma', icon: FigmaIcon, className: 'text-pink-500' },
  { name: 'VS Code', icon: BiLogoVisualStudio, className: 'text-blue-500' },
  { name: 'Notion', icon: PiNotionLogoBold, className: 'text-black dark:text-white' },
];

const stats = [
  { value: '+3', label: 'Años de Experiencia & Código' },
  { value: '10+', label: 'Proyectos & Soluciones Creadas' },
  { value: '18+', label: 'Tecnologías & Herramientas' },
  { value: '100%', label: 'Enfoque en Calidad & Buenas Prácticas' },
];

const education = [
  {
    kind: 'degree',
    title: 'Ingeniería en Informática',
    institution: 'Universidad de Caldas · Manizales, Colombia',
    period: 'Graduado · Dic. 2026',
    description: 'Enfoque en arquitectura de software, bases de datos, algoritmos y desarrollo de aplicaciones web full stack.',
  },
  {
    kind: 'school',
    title: 'Bachiller Técnico Comercial',
    institution: 'Institución Educativa "María Reina" · Guática, Risaralda',
    period: 'Graduado · Dic. 2021',
    description: 'Educación media técnica con énfasis comercial.',
  },
  {
    kind: 'course',
    title: 'Uso de Herramientas de IA en la Gestión Estratégica y Operativa',
    institution: 'SENA & Universidad ECCI · 40 horas',
    period: 'Dic. 2025',
    description: 'Formación continua especializada en aplicación de herramientas de Inteligencia Artificial.',
  },
  {
    kind: 'course',
    title: 'Programación Orientada a Objetos y Principios SOLID',
    institution: 'Udemy · Eduardo Patiño',
    period: 'Feb. 2026',
    description: 'Certificado de finalización en diseño orientado a objetos y principios SOLID.',
  },
  {
    kind: 'course',
    title: 'Fundamentos de Programación: Aprende a programar desde cero',
    institution: 'Udemy · DataBoosters Academy',
    period: 'Feb. 2025',
    description: 'Certificado de finalización en lógica y fundamentos de programación.',
  },
];

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        // Sin porcentaje: la sección es más alta que 10 pantallas en móviles horizontales.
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative py-24 bg-white dark:bg-dark transition-opacity duration-1000 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-16">
          <span className="section-eyebrow">Conóceme</span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-dark dark:text-light">Sobre <span className="text-gradient">Mí</span></h2>
          <p className="text-base sm:text-lg text-medium dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            Ingeniero en Informática y Desarrollador Full Stack enfocado en construir experiencias digitales intuitivas, escalables y con alto impacto.
          </p>
        </Reveal>

        {/* 👤 Bio + Foto */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center mb-16">
          <Reveal className="lg:col-span-2 flex justify-center group" delay={100}>
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 animate-float motion-reduce:animate-none group-hover:[animation-play-state:paused]">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-orange-400 to-amber-500 opacity-60 rounded-2xl transform -rotate-6 transition-transform duration-500 group-hover:rotate-0"></div>
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-100 dark:border-slate-700">
                <img
                  src="/icons/foto_sobre_mi_640.webp"
                  srcSet="/icons/foto_sobre_mi_640.webp 640w, /icons/foto_sobre_mi_900.webp 900w"
                  sizes="(min-width: 1920px) 17vw, 320px"
                  alt="Nicolas Grajales"
                  width={320}
                  height={320}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={200}>
            <h3 className="text-2xl font-bold font-heading text-dark dark:text-light mb-4">
              Impulsando soluciones digitales con pasión y dedicación
            </h3>
            <p className="text-medium dark:text-slate-300 mb-4 leading-relaxed text-base">
              Soy Ingeniero en Informática graduado de la Universidad de Caldas, comprometido con el aprendizaje continuo y la innovación. Me apasiona el desarrollo full stack y la resolución de problemas mediante tecnologías modernas como React, TypeScript, Node.js, Spring Boot y Laravel.
            </p>
            <p className="text-medium dark:text-slate-300 leading-relaxed text-base">
              Disfruto el trabajo en equipo, la optimización de procesos de negocio y el diseño de código limpio y mantenible. Fuera del código, me gusta el fútbol, el constante aprendizaje y explorar oportunidades en negocios y ciberseguridad.
            </p>
          </Reveal>
        </div>

        {/* 📊 Métricas de Impacto */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 my-16">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 100}
              className="glow-card p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 text-center shadow-sm hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-600 dark:to-orange-300 mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>

        {/* 🎓 Formación & Certificaciones */}
        <div className="my-24">
          <Reveal className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-extrabold font-heading text-dark dark:text-light flex flex-wrap items-center justify-center gap-x-3">
              <GraduationCapIcon className="w-8 h-8 text-primary" />
              Educación & <span className="text-gradient">Formación</span>
            </h3>
          </Reveal>

          <div className="mx-auto max-w-5xl space-y-6">
            {/* Título principal destacado */}
            {education.filter((e) => e.kind === 'degree').map((item) => (
              <Reveal key={item.title}>
                <div className="rounded-3xl bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 p-[2px] shadow-2xl shadow-orange-500/20">
                  <div className="glow-card relative overflow-hidden rounded-[calc(1.5rem-2px)] bg-white p-8 dark:bg-slate-900 sm:p-10">
                    <GraduationCapIcon aria-hidden="true" className="pointer-events-none absolute -right-6 -bottom-8 h-48 w-48 text-orange-500/10" />
                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                      <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-amber-500 shadow-lg shadow-orange-500/30">
                        <GraduationCapIcon className="h-10 w-10 text-white" />
                      </div>
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                            {item.period}
                          </span>
                          <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700 dark:text-orange-300">
                            Título profesional
                          </span>
                        </div>
                        <h4 className="font-heading text-2xl font-extrabold text-dark dark:text-light sm:text-3xl">{item.title}</h4>
                        <p className="mt-1 font-semibold text-slate-600 dark:text-slate-300">{item.institution}</p>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-medium dark:text-slate-400 sm:text-base">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            {/* Bachillerato y certificaciones */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {education.filter((e) => e.kind !== 'degree').map((item, index) => {
                const isSchool = item.kind === 'school';
                return (
                  <Reveal
                    key={item.title}
                    delay={index * 100}
                    className="glow-card group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className={`h-1.5 w-full bg-gradient-to-r ${isSchool ? 'from-orange-500 to-orange-400' : 'from-amber-400 to-orange-500'}`} />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-4 flex items-center justify-between">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${isSchool ? 'bg-orange-500/10 text-orange-500' : 'bg-amber-500/10 text-amber-500'} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
                          {isSchool ? <GraduationCapIcon className="h-6 w-6" /> : <AwardIcon className="h-6 w-6" />}
                        </span>
                        <span className="text-[0.625rem] font-bold uppercase tracking-widest text-slate-400">
                          {isSchool ? 'Bachiller' : 'Certificado'}
                        </span>
                      </div>
                      <h4 className="font-heading text-base font-bold leading-snug text-dark dark:text-light">{item.title}</h4>
                      <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">{item.institution}</p>
                      <p className="mt-auto pt-4 text-xs font-bold text-primary">{item.period}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* 🛠 Habilidades */}
        <div className="mt-20">
          <Reveal>
            <h3 className="text-2xl font-bold font-heading text-dark dark:text-light mb-12 text-center">
              Stack Tecnológico & Habilidades
            </h3>
          </Reveal>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <Reveal
                key={skill.name}
                delay={index * 50}
                className="glow-card group flex flex-col items-center justify-center gap-3 p-4 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 hover:-translate-y-1.5"
              >
                <skill.icon aria-hidden="true" className={`h-9 w-9 sm:h-10 sm:w-10 ${skill.className} transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6`} />
                <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 text-center">{skill.name}</span>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ⏳ Trayectoria: línea de tiempo alternada */}
        <div className="mt-28">
          <Reveal className="text-center mb-16">
            <h3 className="text-2xl md:text-3xl font-extrabold font-heading text-dark dark:text-light">
              Mi <span className="text-gradient">Trayectoria</span>
            </h3>
          </Reveal>
          <ol className="relative mx-auto max-w-5xl">
            <span aria-hidden="true" className="absolute left-5 top-0 h-full w-0.5 rounded-full bg-gradient-to-b from-orange-400 via-orange-500 to-amber-500 md:left-1/2 md:-translate-x-1/2" />
            {[
              { year: '2026', icon: FaGraduationCap, title: 'Ingeniero en Informática', desc: 'Graduado de la Universidad de Caldas (Manizales, Colombia), consolidando formación en arquitectura de software, bases de datos y desarrollo full stack.' },
              { year: 'Ago - Dic 2026', icon: FaBriefcase, title: 'Práctica Profesional · Fondo de Empleados FONCALDAS', desc: 'Administración, análisis técnico, optimización de rendimiento, accesibilidad y mejora continua del sitio web institucional en Manizales, Caldas.' },
              { year: '2024', icon: FaRocket, title: 'Desarrollador Full Stack', desc: 'Construcción de aplicaciones web interactivas y escalables con React, TypeScript y Node.js, integrando APIs RESTful y bases de datos.' },
              { year: '2023', icon: FaChartColumn, title: 'Proyectos Académicos & Sistemas DSS', desc: 'Desarrollo de sistemas de soporte a decisiones y comparadores de métricas internacionales con Spring Boot, Java y PostgreSQL.' },
              { year: '2022', icon: FaBuilding, title: 'Emprendimiento & Software de Gestión', desc: 'Diseño e implementación de sistema de gestión a medida para empresa familiar (Laravel), optimizando tiempos de inventario y pedidos.' },
            ].map((item, i) => {
              const right = i % 2 === 1;
              return (
                <Reveal as="li" key={item.year} delay={i * 100} className="relative mb-12 pl-16 last:mb-0 md:grid md:grid-cols-2 md:gap-20 md:pl-0">
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-3 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-orange-400 bg-white shadow-[0_0_20px_rgba(249,115,22,0.5)] dark:bg-slate-900 md:left-1/2"
                  >
                    <item.icon className="h-5 w-5 text-red-500" />
                  </span>
                  <div className={right ? 'md:col-start-2' : 'md:text-right'}>
                    <div className="glow-card rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/10 dark:border-slate-800 dark:bg-slate-900/70">
                      <time className="inline-block rounded-full bg-gradient-to-r from-red-500 to-amber-500 px-3 py-1 text-xs font-bold text-white shadow-md">
                        {item.year}
                      </time>
                      <h4 className="mt-3 font-heading text-lg font-bold text-dark dark:text-light">{item.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-medium dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>

      </div>
    </section>
  );
};

export default About;