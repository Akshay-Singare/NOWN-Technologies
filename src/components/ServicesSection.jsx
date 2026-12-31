import { motion } from 'framer-motion';
import {
  Boxes,
  Check,
  CloudUpload,
  MessageSquareShare,
  ReceiptText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const ICONS = {
  ReceiptText,
  Boxes,
  ShieldCheck,
  MessageSquareShare,
  CloudUpload,
  Sparkles,
};

const ACCENTS = {
  cyan: 'from-cyan-500/20 to-blue-600/10 text-cyan-300 border-cyan-400/25',
  blue: 'from-blue-500/20 to-indigo-600/10 text-blue-300 border-blue-400/25',
  violet: 'from-violet-500/20 to-purple-600/10 text-violet-300 border-violet-400/25',
};

const SPOTLIGHTS = {
  cyan: 'rgba(0, 212, 255, 0.14)',
  blue: 'rgba(59, 130, 246, 0.16)',
  violet: 'rgba(139, 92, 246, 0.16)',
};

export function ServicesSection() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="What We Build"
        title="Software Tailored to"
        highlight="Everyday Business"
        description="No bloated templates. We craft fast, practical systems that replace manual registers, stop billing mistakes, and help businesses look premium online."
      />

      <div className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-3">
        {SERVICES.map((service, idx) => {
          const Icon = ICONS[service.icon] || Sparkles;
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={service.span}
            >
              <SpotlightCard
                spotlightColor={SPOTLIGHTS[service.accent]}
                className="glass-panel glass-panel-hover h-full rounded-3xl p-6 sm:p-7"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br ${ACCENTS[service.accent]}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {service.desc}
                </p>

                <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300"
                    >
                      <Check className="h-3.5 w-3.5 text-cyan-400" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
