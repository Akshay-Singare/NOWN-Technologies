import { ArrowUpRight } from 'lucide-react';
import { BRAND, FOUNDER, PROJECTS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050811]/90">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <div className="h-12 w-12 overflow-hidden rounded-xl border border-cyan-400/30 bg-[#0b1024]">
              <img
                src={BRAND.logoPath}
                alt="NOWN Technologies"
                className="h-full w-full scale-[1.9] object-cover object-[50%_20%]"
              />
            </div>
            <div>
              <div className="font-display text-base font-bold text-white">
                NOWN <span className="text-gradient-brand">Technologies</span>
              </div>
              <div className="text-xs text-slate-400">
                {BRAND.collective} · {BRAND.tagline}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
            {PROJECTS.map((p) => (
              <a
                key={p.id}
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-cyan-300"
              >
                {p.title}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
            <a
              href={FOUNDER.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-300 transition hover:text-cyan-200"
            >
              {FOUNDER.name} Portfolio
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NOWN Technologies ({BRAND.collective}). All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-500">
            Engineered with React · Spring Boot · Docker · MySQL
          </p>
        </div>
      </div>
    </footer>
  );
}
