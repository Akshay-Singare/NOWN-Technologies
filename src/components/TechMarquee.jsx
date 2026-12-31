import { TECH_MARQUEE } from '../data/portfolioData';

export function TechMarquee() {
  const repeated = [...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#090e1f]/60 py-5 backdrop-blur-md">
      {/* Left/Right edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#070a14] to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#070a14] to-transparent sm:w-32" />

      <div className="flex w-max animate-marquee items-center gap-8 hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-sm font-semibold tracking-wider text-slate-300 uppercase sm:text-base">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
          </div>
        ))}
      </div>
    </div>
  );
}
