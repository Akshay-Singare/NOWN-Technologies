import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500, visible: false });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const handleLeave = () => setPos((p) => ({ ...p, visible: false }));

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!pos.visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      animate={{ x: pos.x - 190, y: pos.y - 190 }}
      transition={{ type: 'spring', stiffness: 140, damping: 24, mass: 0.4 }}
      className="pointer-events-none fixed top-0 left-0 z-[5] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.08)_0%,rgba(139,92,246,0.05)_40%,transparent_72%)]"
    />
  );
}
