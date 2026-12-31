import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function ProcessSection() {
  return (
    <section id="process" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="How We Deliver"
        title="From Idea to Live App in"
        highlight="Four Clear Steps"
        description="Transparent communication, regular live previews, and direct access to the engineers actually building your product."
      />

      <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Animated desktop connecting gradient rail */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute top-11 left-12 right-12 hidden h-[2px] origin-left bg-gradient-to-r from-cyan-400/60 via-blue-500/60 to-violet-500/60 shadow-[0_0_12px_rgba(0,212,255,0.4)] lg:block"
        />

        {PROCESS_STEPS.map((step, idx) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass-panel glass-panel-hover relative rounded-3xl p-6"
          >
            <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-[#0b1228] font-mono text-sm font-bold text-gradient-brand shadow-[0_0_24px_-8px_rgba(0,212,255,0.5)]">
              {step.number}
            </div>

            <h3 className="mt-5 font-display text-lg font-bold text-white">
              {step.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
