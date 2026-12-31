import { motion } from 'framer-motion';
import { Cloud, Database, MonitorSmartphone, Server } from 'lucide-react';
import { ARCHITECTURE_LAYERS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const LAYER_ICONS = [MonitorSmartphone, Server, Database];

const LAYER_STYLES = {
  cyan: {
    badge: 'text-cyan-300 border-cyan-400/25 bg-cyan-500/10',
    icon: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    spot: 'rgba(0, 212, 255, 0.14)',
  },
  blue: {
    badge: 'text-blue-300 border-blue-400/25 bg-blue-500/10',
    icon: 'bg-blue-500/15 text-blue-300 border-blue-400/30',
    spot: 'rgba(59, 130, 246, 0.15)',
  },
  violet: {
    badge: 'text-violet-300 border-violet-400/25 bg-violet-500/10',
    icon: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
    spot: 'rgba(139, 92, 246, 0.15)',
  },
};

export function ArchitectureSection() {
  return (
    <section id="architecture" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Engineering Architecture"
        title="Built on a Battle-Tested"
        highlight="Full-Stack Foundation"
        description="Every NOWN project follows clean production architecture: responsive React on the edge, containerized Java Spring Boot APIs with JWT security, and structured MySQL storage."
      />

      <div className="mt-12 space-y-2">
        {ARCHITECTURE_LAYERS.map((tier, idx) => {
          const Icon = LAYER_ICONS[idx] || Cloud;
          const style = LAYER_STYLES[tier.accent];
          return (
            <div key={tier.layer}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <SpotlightCard
                  spotlightColor={style.spot}
                  className="gradient-border-card rounded-3xl p-5 sm:p-7"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start gap-4 lg:w-[36%]">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${style.icon}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${style.badge}`}>
                          {tier.layer}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-bold text-white">
                          {tier.title}
                        </h3>
                      </div>
                    </div>

                    <div className="grid flex-1 gap-3 sm:grid-cols-3">
                      {tier.items.map((item) => (
                        <div
                          key={item.name}
                          className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-cyan-400/35 hover:bg-white/[0.06]"
                        >
                          <div className="font-display text-sm font-bold text-white">
                            {item.name}
                          </div>
                          <div className="mt-1 text-xs leading-relaxed text-slate-400">
                            {item.role}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>

              {/* Animated Data Packet Connector */}
              {idx < ARCHITECTURE_LAYERS.length - 1 && (
                <div className="flex justify-center py-1">
                  <div className="relative h-10 w-[2px] overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{ y: ['-100%', '220%'] }}
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        ease: 'linear',
                        delay: idx * 0.4,
                      }}
                      className="h-4 w-full rounded-full bg-gradient-to-b from-transparent via-cyan-400 to-violet-500 shadow-[0_0_8px_#00d4ff]"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
