import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  ExternalLink,
  Maximize2,
  Sparkles,
  Users,
} from 'lucide-react';
import { BRAND, FOUNDER, NAME_IDEAS, TEAM_SQUAD } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';
import { PortfolioPreviewModal } from './PortfolioPreviewModal';

export function TeamSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section id="team" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="The NowOrNever Collective"
        title="4–5 Builders. One Shared"
        highlight="Standard of Quality."
        description="Led by our founder & Java Full Stack + AI developer alongside a close-knit team of friends combining backend engineering, UI craftsmanship, security, and cloud delivery."
      />

      {/* Featured Founder / Lead Developer Spotlight with NOWN Logo & Interactive Preview */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mt-12"
      >
        <SpotlightCard
          spotlightColor="rgba(0, 212, 255, 0.16)"
          className="gradient-border-card rounded-[2rem] p-5 sm:p-7 lg:p-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Founder Profile Details */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                {/* NOWN Brand Logo Mark */}
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/35 bg-[#090e1f] shadow-[0_0_24px_-6px_rgba(0,212,255,0.55)]">
                  <img
                    src={BRAND.logoPath}
                    alt="NOWN Technologies logo"
                    className="h-full w-full scale-[1.9] object-cover object-[50%_20%]"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                    <BrainCircuit className="h-3 w-3" />
                    {FOUNDER.badge}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                    {FOUNDER.name}
                  </h3>
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-gradient-to-r from-cyan-500/15 via-blue-600/15 to-violet-600/20 px-3.5 py-2 font-display text-sm font-bold text-white sm:text-base">
                <Sparkles className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>{FOUNDER.role}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {FOUNDER.summary}
              </p>

              {/* Compact Highlight Strip */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {FOUNDER.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
                  >
                    <div className="font-mono text-[9px] tracking-wider text-slate-400 uppercase">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-white">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Skill Pills */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {FOUNDER.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-[#0b1228] px-2.5 py-1 font-mono text-[11px] text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:-translate-y-0.5 hover:bg-cyan-500/20 sm:flex-initial"
                >
                  <Maximize2 className="h-4 w-4" />
                  Live Preview Here
                </button>
                <a
                  href={FOUNDER.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-glow-brand transition hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-8px_rgba(139,92,246,0.7)] sm:flex-initial"
                >
                  Open Personal Portfolio
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Responsive Embedded Live Portfolio Card */}
            <div className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#080d1e] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
                {/* Browser Frame Header */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#0c1329] px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="max-w-[180px] truncate rounded-md border border-white/10 bg-[#060a16] px-2.5 py-0.5 font-mono text-[10px] text-slate-400 sm:max-w-[260px]">
                    portfolio-inky-eight-d38f5641zv.vercel.app
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Live
                  </span>
                </div>

                {/* Scaled Non-Scroll-Trapping iframe preview with click-to-expand overlay */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070a14]">
                  <iframe
                    src={FOUNDER.portfolioUrl}
                    title="Founder Java Full Stack Developer + AI Portfolio"
                    loading="lazy"
                    tabIndex={-1}
                    className="pointer-events-none h-[200%] w-[200%] origin-top-left scale-50 border-0 bg-[#070a14]"
                  />

                  {/* Subtle interactive overlay so scrolling on mobile stays smooth */}
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    aria-label="Open interactive portfolio preview"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-[#070a14]/85 via-[#070a14]/25 to-transparent p-4 text-center opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <span className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-[#0b1228]/92 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_-4px_rgba(0,212,255,0.6)] backdrop-blur-md">
                      <Maximize2 className="h-4 w-4 text-cyan-300" />
                      Click to Interact With Full Portfolio
                    </span>
                  </button>
                </div>

                {/* Bottom Caption Bar with NOWN Logo */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0a1024] px-3.5 py-2 text-[11px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-5 overflow-hidden rounded border border-cyan-400/30 bg-[#090e1f]">
                      <img
                        src={BRAND.logoPath}
                        alt="NOWN"
                        className="h-full w-full scale-[1.9] object-cover object-[50%_20%]"
                      />
                    </div>
                    <span className="font-mono text-[10px] text-slate-300">
                      Java Full Stack + AI Portfolio
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    className="font-medium text-cyan-300 transition hover:text-cyan-200"
                  >
                    Expand View →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Core 4–5 Friends Squad Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {TEAM_SQUAD.map((member, idx) => (
          <motion.div
            key={member.initials}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.07 }}
          >
            <SpotlightCard
              spotlightColor="rgba(139, 92, 246, 0.16)"
              className="glass-panel glass-panel-hover h-full rounded-3xl p-5"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${member.color} font-display text-base font-bold text-white shadow-lg`}
              >
                {member.initials}
              </div>
              <h3 className="mt-4 font-display text-base font-bold leading-snug text-white">
                {member.role}
              </h3>
              <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-cyan-300">
                {member.focus}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {member.desc}
              </p>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Collective Brand Identity Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="glass-panel mt-8 rounded-3xl p-6 sm:p-7"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-md items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-white">
                Why &ldquo;NOWN — NowOrNever&rdquo;?
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Built around our official logo — representing action over waiting. Picked for a sharp, memorable startup identity that scales from local retail apps to global software.
              </p>
            </div>
          </div>

          <div className="grid flex-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {NAME_IDEAS.map((idea) => (
              <div
                key={idea.name}
                className={`rounded-2xl border p-3 transition ${
                  idea.recommended
                    ? 'border-cyan-400/40 bg-cyan-500/10'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold text-white">
                    {idea.name}
                  </span>
                  {idea.recommended && (
                    <span className="rounded bg-cyan-400/20 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-cyan-200">
                      LIVE
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-slate-400">
                  {idea.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Interactive Full-Size Embedded Portfolio Modal */}
      <PortfolioPreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        url={FOUNDER.portfolioUrl}
        title={`${FOUNDER.name} — ${FOUNDER.role}`}
      />
    </section>
  );
}
