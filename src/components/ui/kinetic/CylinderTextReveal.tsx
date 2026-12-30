import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

interface CylinderTextRevealProps {
  lines: string[];
  label?: string;
  className?: string;
}

/**
 * 3D Text Reveal: compact 3D CSS cylinder mounted inside the centered max-w-2xl
 * column, smoothly rotating lines of text as you scroll.
 */
export const CylinderTextReveal = ({
  lines,
  label = 'What I Engineer',
  className = '',
}: CylinderTextRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
    restDelta: 0.001,
  });

  const count = Math.max(lines.length, 1);
  const angleStep = 360 / Math.max(count, 6);
  const totalSweep = angleStep * (count - 1);
  const rotateX = useTransform(smooth, [0.15, 0.85], [-totalSweep * 0.15, totalSweep * 1.05]);
  const radius = 105;

  if (prefersReducedMotion) {
    return (
      <section className={`py-10 ${className}`}>
        <div className="max-w-2xl mx-auto px-5 sm:px-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400 mb-4">
            {label}
          </p>
          <div className="space-y-2">
            {lines.map((line) => (
              <p
                key={line}
                className="font-display text-lg sm:text-xl font-bold text-neutral-900 dark:text-white"
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      className={`relative h-[80vh] ${className}`}
    >
      <div className="sticky top-0 h-[65vh] flex flex-col items-center justify-center overflow-hidden">
        <div className="max-w-2xl w-full mx-auto px-5 sm:px-6 flex flex-col items-center relative">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-400 mb-6">
            {label}
          </p>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 sm:inset-x-6 top-1/2 -translate-y-1/2 h-14 border-y border-cyan-500/15 bg-gradient-to-r from-transparent via-cyan-500/[0.04] to-transparent"
          />

          <div
            className="relative w-full h-[230px] flex items-center justify-center [perspective:900px]"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)',
            }}
          >
            <motion.div
              style={{ rotateX, transformStyle: 'preserve-3d' }}
              className="relative w-full h-12 flex items-center justify-center will-change-transform"
            >
              {lines.map((line, idx) => {
                const angle = -idx * angleStep;
                return (
                  <div
                    key={line}
                    style={{
                      transform: `rotateX(${angle}deg) translateZ(${radius}px)`,
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                    }}
                    className="absolute inset-0 flex items-center justify-center text-center px-2"
                  >
                    <span className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white whitespace-nowrap">
                      {line}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-600 mt-5">
            Scroll to rotate
          </p>
        </div>
      </div>
    </section>
  );
};
