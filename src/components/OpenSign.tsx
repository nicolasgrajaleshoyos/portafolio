import React from 'react';

// Tablero del letrero "ABIERTO" (las cuerdas las dibuja quien lo cuelga).
const OpenSign: React.FC = () => (
  <div
    role="status"
    aria-label="Estado: abierto a nuevos proyectos y empleo"
    className="relative w-[12.5rem] rounded-xl border-[3px] border-slate-700 bg-slate-900 px-4 pb-3 pt-4 text-center shadow-2xl shadow-emerald-500/20 dark:border-slate-600"
  >
    <span className="absolute left-[18px] top-1.5 h-2 w-2 rounded-full bg-slate-600 ring-2 ring-slate-800" />
    <span className="absolute right-[18px] top-1.5 h-2 w-2 rounded-full bg-slate-600 ring-2 ring-slate-800" />
    <p className="animate-neon font-heading text-3xl font-extrabold uppercase tracking-[0.2em] text-emerald-400 motion-reduce:animate-none">
      Abierto
    </p>
    <p className="mt-1 text-[0.6875rem] font-semibold uppercase tracking-wider text-slate-300">
      a proyectos &amp; empleo
    </p>
  </div>
);

export default OpenSign;
