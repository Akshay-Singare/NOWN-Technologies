import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Tech Stack', href: '#architecture', id: 'architecture' },
  { label: 'Process', href: '#process', id: 'process' },
  { label: 'Team', href: '#team', id: 'team' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 180;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      if (window.scrollY < 260) current = '';
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass-panel border-white/15 bg-[#090e1f]/88 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)]'
            : 'border border-transparent bg-transparent'
        }`}
      >
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-cyan-400/30 bg-[#0b1024] shadow-[0_0_20px_-6px_rgba(0,212,255,0.55)]">
            <img
              src={BRAND.logoPath}
              alt="NOWN Technologies logo"
              className="h-full w-full scale-[1.9] object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-[2.05]"
            />
          </div>
          <div className="leading-tight">
            <div className="font-display text-sm font-bold tracking-wide text-white sm:text-base">
              NOWN <span className="text-gradient-brand">Technologies</span>
            </div>
            <div className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
              {BRAND.collective}
            </div>
          </div>
        </a>

        {/* Desktop Nav with smooth scroll-spy pill */}
        <nav className="hidden items-center gap-1 rounded-xl border border-white/[0.06] bg-white/[0.02] p-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-cyan-300'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg border border-cyan-400/30 bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-violet-600/20 shadow-[0_0_16px_-4px_rgba(0,212,255,0.4)]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(0,212,255,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_32px_-4px_rgba(139,92,246,0.7)] sm:inline-flex"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-400/40 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border-white/15 bg-[#090e1f]/95 p-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    activeId === link.id
                      ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-400/25'
                      : 'text-slate-200 hover:bg-white/5 hover:text-cyan-300'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
