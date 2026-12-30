import { useEffect, useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';
import { LetterSwap3D } from './ui/kinetic';

const SECTION_LINKS = [
  { name: 'Projects', hash: 'projects' },
  { name: 'Achievements', hash: 'achievements' },
  { name: 'Experience', hash: 'experience' },
  { name: 'Skills', hash: 'skills' },
  { name: 'About', hash: 'about' },
];

const Navigation = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const ids = ['hero', ...SECTION_LINKS.map((l) => l.hash)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'hero' ? '' : id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleSectionClick = (e: React.MouseEvent, hash: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      return;
    }
    setActiveSection(hash);
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-[#050505]/85 backdrop-blur-xl border-b border-neutral-200/70 dark:border-white/[0.08]'
          : 'bg-white/50 dark:bg-[#050505]/50 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-2xl mx-auto px-5 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => {
            setActiveSection('');
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md shrink-0"
          aria-label="Siddhardha Home"
          data-cursor="Home"
        >
          <span className="w-6 h-6 rounded-md bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 font-mono text-[10px] font-bold flex items-center justify-center group-hover:scale-105 transition-transform">
            SP
          </span>
          <span className="font-display font-bold text-xs tracking-tight text-neutral-900 dark:text-white">
            <LetterSwap3D text="siddhardha." />
          </span>
        </Link>

        {/* Compact Primary Navigation */}
        <nav aria-label="Primary" className="hidden sm:flex items-center gap-0.5">
          {SECTION_LINKS.map((item) => {
            const isActive = activeSection === item.hash;
            return (
              <a
                key={item.hash}
                href={`/#${item.hash}`}
                onClick={(e) => handleSectionClick(e, item.hash)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative px-2.5 py-1 rounded-full text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  isActive
                    ? 'text-neutral-950 dark:text-white'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTopNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-neutral-100 dark:bg-white/10"
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            data-cursor={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            className="w-8 h-8 rounded-full border border-neutral-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] flex items-center justify-center text-neutral-600 dark:text-neutral-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -80, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 80, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center"
              >
                {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <Link
            to="/contact"
            data-cursor="Say Hello"
            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-medium hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="sm:hidden w-8 h-8 rounded-full border border-neutral-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] flex items-center justify-center text-neutral-700 dark:text-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            {mobileOpen ? <X size={14} /> : <Menu size={14} />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Indicator */}
      {location.pathname === '/' && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400 pointer-events-none"
        />
      )}

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="sm:hidden overflow-hidden bg-white/95 dark:bg-[#050505]/95 backdrop-blur-xl border-b border-neutral-200 dark:border-white/10"
          >
            <div className="max-w-2xl mx-auto px-5 py-3 flex flex-col gap-0.5">
              {SECTION_LINKS.map((item) => {
                const isActive = activeSection === item.hash;
                return (
                  <a
                    key={item.hash}
                    href={`/#${item.hash}`}
                    onClick={(e) => handleSectionClick(e, item.hash)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400'
                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/5'
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
              <Link
                to="/contact"
                className="mt-1.5 px-3 py-2 rounded-lg bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-sm font-medium text-center"
              >
                Contact
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;
