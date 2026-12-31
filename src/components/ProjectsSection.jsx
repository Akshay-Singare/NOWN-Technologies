import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lock,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const FILTERS = ['All Projects', 'Billing & ERP', 'Jewellery & Retail'];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const visibleProjects =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          align="left"
          eyebrow="Featured Client Work"
          title="Real Systems Built for"
          highlight="Real Shops"
          description="Both applications are live in production, secured with JWT authentication, containerized with Docker, and running on cloud infrastructure."
        />

        {/* Animated Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#0b1024]/80 p-1.5 backdrop-blur-md">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/80 via-blue-600/80 to-violet-600/80 shadow-[0_4px_18px_-4px_rgba(0,212,255,0.5)]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Cards Grid */}
      <motion.div layout className="mt-12 grid gap-8 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => {
            const isGold = project.tagColor === 'gold';
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group transition-transform duration-300 hover:-translate-y-1.5"
              >
                <SpotlightCard
                  spotlightColor={
                    isGold ? 'rgba(234, 179, 8, 0.16)' : 'rgba(0, 212, 255, 0.16)'
                  }
                  className="gradient-border-card flex h-full flex-col rounded-3xl"
                >
                  {/* Preview Visual */}
                  <div className="relative overflow-hidden p-3 pb-0">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b1128]">
                      <img
                        src={project.image}
                        alt={`${project.title} application showcase`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d1f]/80 via-transparent to-transparent" />

                      {/* Status & Security Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-[#070a14]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-300 backdrop-blur-md">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                          {project.status}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#070a14]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-200 backdrop-blur-md">
                          <Lock className="h-2.5 w-2.5 text-cyan-400" />
                          JWT Secured
                        </span>
                      </div>

                      {/* Subtle preview disclaimer */}
                      <div className="absolute top-3 right-3 hidden sm:block">
                        <span className="rounded-full border border-white/10 bg-[#070a14]/75 px-2 py-0.5 font-mono text-[9px] text-slate-400 backdrop-blur-md">
                          UI Preview
                        </span>
                      </div>

                      {/* Category Chip */}
                      <div className="absolute bottom-3 left-3">
                        <span
                          className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-md ${
                            isGold
                              ? 'border border-amber-400/30 bg-amber-500/15 text-amber-200'
                              : 'border border-cyan-400/30 bg-cyan-500/15 text-cyan-200'
                          }`}
                        >
                          {project.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div>
                      <h3
                        className={`font-display text-2xl font-bold tracking-tight transition-colors ${
                          isGold
                            ? 'text-white group-hover:text-amber-200'
                            : 'text-white group-hover:text-cyan-200'
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-400">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {project.summary}
                    </p>

                    {/* Key Feature Highlights */}
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      {project.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-200"
                        >
                          <CheckCircle2
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isGold ? 'text-amber-400' : 'text-cyan-400'
                            }`}
                          />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-[#0b1228] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 6 && (
                        <span className="rounded-md border border-white/10 bg-[#0b1228] px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                          +{project.techStack.length - 6} more
                        </span>
                      )}
                    </div>

                    {/* Card Actions */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
                      >
                        <Layers className="h-4 w-4" />
                        Case Study
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 ${
                          isGold
                            ? 'bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-600 shadow-[0_8px_24px_-8px_rgba(234,179,8,0.5)]'
                            : 'bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 shadow-[0_8px_24px_-8px_rgba(0,212,255,0.5)]'
                        }`}
                      >
                        Live Demo
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* "Your Business Next" Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="glass-panel mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl border-dashed border-cyan-400/30 bg-gradient-to-r from-cyan-500/[0.06] via-blue-600/[0.04] to-violet-600/[0.07] p-6 sm:flex-row sm:items-center sm:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-300">
            <Plus className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              Have a Shop, Startup, or Paper Workflow to Digitize?
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Hardware stores, wholesalers, jewellery showrooms, pharmacies, or custom SaaS — we build it around your exact workflow.
            </p>
          </div>
        </div>
        <a
          href="#contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#070a14] transition hover:-translate-y-0.5 hover:bg-cyan-100"
        >
          <Sparkles className="h-4 w-4 text-blue-600" />
          Build Yours Next
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </motion.div>

      {/* Deep-Dive Case Study Modal rendered via Portal above Navbar */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#03050c]/90 p-2 backdrop-blur-md sm:p-5"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="case-study-title"
                  initial={{ opacity: 0, scale: 0.94, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="gradient-border-card relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl p-5 sm:rounded-3xl sm:p-8"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close case study modal"
                    className="sticky top-0 float-right z-20 inline-flex h-9 items-center gap-1.5 rounded-xl border border-rose-400/35 bg-rose-500/15 px-3 text-xs font-semibold text-rose-100 backdrop-blur-md transition hover:bg-rose-500/25 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                    <span>Close</span>
                  </button>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                    {selectedProject.category} · {selectedProject.status}
                  </span>

                  <h3
                    id="case-study-title"
                    className="mt-3 pr-20 font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{selectedProject.subtitle}</p>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#090d1f]">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>

                  {/* Metrics Strip */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {selectedProject.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                      >
                        <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                          {m.label}
                        </div>
                        <div className="mt-1 text-xs font-semibold text-white">{m.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Problem & Solution */}
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4">
                      <div className="font-mono text-[11px] font-semibold tracking-wider text-rose-300 uppercase">
                        The Challenge
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {selectedProject.problem}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05] p-4">
                      <div className="font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                        Our Solution
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>

                  {/* Detailed Features */}
                  <div className="mt-6">
                    <h4 className="font-display text-lg font-bold text-white">Key Modules Delivered</h4>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {selectedProject.features.map((feat) => (
                        <div
                          key={feat.title}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                        >
                          <div className="flex items-center gap-2 text-sm font-semibold text-white">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                            {feat.title}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                            {feat.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stack */}
                  <div className="mt-6">
                    <div className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                      Technology Stack
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Modal Footer CTA */}
                  <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                    <a
                      href="#contact"
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      Request Similar System
                    </a>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-glow-brand transition hover:-translate-y-0.5"
                    >
                      Open Live App
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
