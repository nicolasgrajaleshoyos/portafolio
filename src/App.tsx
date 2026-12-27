
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import Header from '@/components/Header';
import Hero from '@/components/Hero';

const About = lazy(() => import('@/components/About'));
const Projects = lazy(() => import('@/components/Projects'));
const Contact = lazy(() => import('@/components/Contact'));
const Footer = lazy(() => import('@/components/Footer'));



const LegalNotice = lazy(() => import('@/components/LegalNotice'));

type Theme = 'light' | 'dark';

const PATH_SECTION_MAP: Record<string, string> = {
  '/about': 'about',
  '/projects': 'projects',
  '/contact': 'contact',
};



const useTheme = (): [Theme, () => void] => {

  const [theme, setTheme] = useState<Theme>('light');



  useEffect(() => {

    const storedTheme = localStorage.getItem('theme') as Theme | null;

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');

    setTheme(initialTheme);

  }, []);



  useEffect(() => {

    if (theme === 'dark') {

      document.documentElement.classList.add('dark');

      localStorage.setItem('theme', 'dark');

    } else {

      document.documentElement.classList.remove('dark');

      localStorage.setItem('theme', 'light');

    }

  }, [theme]);



  const toggleTheme = () => {

    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));

  };



  return [theme, toggleTheme];

};





const App: React.FC = () => {
  const [theme, toggleTheme] = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const pathname = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') || '/' : '/';
  const legalPage = pathname === '/terms' ? 'terms' : pathname === '/privacy' ? 'privacy' : null;

  useEffect(() => {
    const sectionId = PATH_SECTION_MAP[pathname];
    if (!sectionId) return;
    const timer = setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Spotlight de las tarjetas .glow-card: posición del mouse relativa a la tarjeta.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.('.glow-card') as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-grow">
        {legalPage ? (
          <Suspense fallback={null}>
            <LegalNotice page={legalPage} />
          </Suspense>
        ) : (
          <>
            <Hero />
            <Suspense fallback={null}>
              <About />
              <Projects />
              <Contact />
            </Suspense>
          </>
        )}
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <a
        href="https://wa.me/573148627416?text=Hola%20Nicolas%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className={`group fixed ${isScrolled ? 'bottom-24' : 'bottom-6'} right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/40 ring-2 ring-white/80 transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a] dark:ring-dark/80`}
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50" />
        <FaWhatsapp className="h-8 w-8" />
      </a>
    </div>
  );
};



export default App;
