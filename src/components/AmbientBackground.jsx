import { motion, useScroll, useSpring } from 'framer-motion';

export function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top neon scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_12px_rgba(0,212,255,0.65)]"
      />

      {/* Fixed ambient backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#070a14]">
        {/* Soft grid mesh */}
        <div className="bg-grid-pattern absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

        {/* Animated cyan orb */}
        <motion.div
          animate={{
            x: [0, 45, -20, 0],
            y: [0, -30, 35, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-cyan-500/15 blur-[130px]"
        />

        {/* Animated violet orb */}
        <motion.div
          animate={{
            x: [0, -50, 25, 0],
            y: [0, 45, -25, 0],
            scale: [1, 0.95, 1.1, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[22%] -right-40 h-[560px] w-[560px] rounded-full bg-violet-600/18 blur-[140px]"
        />

        {/* Deep blue lower glow */}
        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            opacity: [0.12, 0.2, 0.12],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[-180px] left-[28%] h-[480px] w-[640px] rounded-full bg-blue-600/20 blur-[140px]"
        />

        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,transparent_0%,rgba(7,10,20,0.55)_75%,#070a14_100%)]" />
      </div>
    </>
  );
}
