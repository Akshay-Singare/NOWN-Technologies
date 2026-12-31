import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Lock,
  Rocket,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BRAND, HERO_STATS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const FLOATING_CHIPS = [
  { label: 'Spring Boot', pos: '-left-4 top-8 sm:-left-8', delay: 0 },
  { label: 'React.js', pos: '-right-3 top-14 sm:-right-7', delay: 0.7 },
  { label: 'Docker · Render', pos: '-left-3 bottom-16 sm:-left-6', delay: 1.4 },
  { label: 'MySQL · JWT', pos: '-right-3 bottom-8 sm:-right-6', delay: 2.0 },
];

const ROTATING_SOLUTIONS = [
  'Billing Software',
  'Stock & Accounts Apps',
  'Jewellery & Girvi Apps',
  'Smart Business Websites',
];

const LIVE_FEED = [
  { text: 'Private & Secure Login · Every App', tag: 'SAFE' },
  { text: 'Easy Digital Bills · MSK Electric', tag: 'LIVE' },
  { text: 'Live Gold & Silver Rates · Jewellery', tag: 'LIVE' },
  { text: 'Online 24/7 · Phone & Computer', tag: '24/7' },
];

export function Hero() {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [feedIndex, setFeedIndex] = useState(0);

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setWordIndex((i) => (i + 1) % ROTATING_SOLUTIONS.length);
    }, 2800);
    const feedTimer = setInterval(() => {
      setFeedIndex((i) => (i + 1) % LIVE_FEED.length);
    }, 3200);
    return () => {
      clearInterval(wordTimer);
      clearInterval(feedTimer);
    };
  }, []);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [11, -11]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-11, 11]), {
    stiffness: 180,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pt-32 pb-16 sm:px-6 sm:pt-36 sm:pb-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
            </span>
            <span className="font-mono text-xs font-medium text-cyan-200">
              {BRAND.collective} Collective · {BRAND.availability}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Don&apos;t Wait.{' '}
            <span className="block text-gradient-brand">Build the Future.</span>
          </motion.h1>

          {/* Rotating Kinetic Capability Line */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mt-5 flex flex-wrap items-center gap-2.5 font-display text-lg font-medium text-slate-300 sm:text-xl"
          >
            <span>We build simple &amp; smart</span>
            <span className="relative inline-flex h-8 min-w-[235px] items-center overflow-hidden rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_SOLUTIONS[wordIndex]}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="whitespace-nowrap font-semibold text-cyan-300"
                >
                  {ROTATING_SOLUTIONS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Subtitle — clear, high-profile, client-friendly */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            We&apos;re <span className="font-semibold text-white">NOWN Technologies</span> — a dedicated team of 4–5
            developers helping shops and growing businesses move away from messy notebooks and paperwork. We build{' '}
            <span className="text-cyan-300">easy, secure online software</span> for billing, stock tracking, customer
            accounts, and WhatsApp sharing — ready on your phone and computer.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(0,212,255,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_44px_-10px_rgba(139,92,246,0.75)]"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Rocket className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="relative z-10">Explore Live Projects</span>
              <ArrowDownRight className="relative z-10 h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/10"
            >
              Book a Free Demo
              <ArrowUpRight className="h-4 w-4 text-cyan-300" />
            </a>
          </motion.div>

          {/* Trust Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-400 sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              Easy to learn &amp; use
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-violet-400" />
              Private &amp; secure business data
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-blue-400" />
              Works on phone &amp; computer
            </span>
          </motion.div>
        </div>

        {/* Right Interactive 3D Logo Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex justify-center lg:col-span-5"
        >
          {/* Ambient halo behind logo card */}
          <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/25 via-blue-600/15 to-violet-600/30 blur-3xl" />

          {/* Rotating thin orbital accent ring */}
          <div className="pointer-events-none absolute -inset-4 hidden rounded-[2.5rem] border border-cyan-400/15 sm:block">
            <div className="animate-spin-slow absolute -inset-1 rounded-[2.5rem] border border-dashed border-violet-400/20" />
          </div>

          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1100 }}
            className="relative w-full max-w-[445px]"
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="gradient-border-card relative overflow-hidden rounded-3xl p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"
            >
              <div className="relative overflow-hidden rounded-[20px] bg-[#090d1f]">
                <img
                  src={BRAND.logoPath}
                  alt="NOWN Technologies — NoworNever — Don't Wait. Build the Future."
                  className="aspect-[16/10] w-full object-cover"
                />
                {/* Subtle animated glass shimmer */}
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ['-120%', '140%'] }}
                  transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-300/10 to-transparent"
                />
              </div>

              {/* Live Animated Status Feed inside card */}
              <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 text-xs">
                <div className="flex min-w-0 items-center gap-2 font-mono text-slate-300">
                  <Activity className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <div className="relative h-4 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={LIVE_FEED[feedIndex].text}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="block truncate"
                      >
                        {LIVE_FEED[feedIndex].text}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
                <span className="shrink-0 rounded bg-emerald-400/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                  {LIVE_FEED[feedIndex].tag}
                </span>
              </div>
            </motion.div>

            {/* Floating Tech Chips */}
            {FLOATING_CHIPS.map((chip) => (
              <motion.div
                key={chip.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.4 + chip.delay * 0.15 },
                  scale: { duration: 0.5, delay: 0.4 + chip.delay * 0.15 },
                  y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: chip.delay },
                }}
                className={`glass-panel absolute z-10 hidden rounded-xl border-white/15 bg-[#0b1228]/92 px-3 py-1.5 font-mono text-[11px] font-medium text-slate-100 shadow-lg sm:flex ${chip.pos}`}
              >
                <span className="mr-1.5 text-cyan-400">▸</span>
                {chip.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Stats Strip with Spotlight */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.46 }}
        className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-20 lg:grid-cols-4"
      >
        {HERO_STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
          >
            <SpotlightCard className="glass-panel glass-panel-hover h-full rounded-2xl p-4 sm:p-5">
              <div className="font-display text-2xl font-bold text-gradient-brand sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">{stat.label}</div>
              <div className="mt-0.5 text-xs text-slate-400">{stat.detail}</div>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
