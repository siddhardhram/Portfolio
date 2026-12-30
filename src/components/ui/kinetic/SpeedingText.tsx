import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

interface SpeedingTextProps {
  items: string[];
  baseVelocity?: number;
  className?: string;
}

function wrapPercent(min: number, max: number, v: number): number {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

/**
 * Speeding Text: continuous horizontal ticker constrained cleanly to the
 * centered max-w-2xl column with soft edge fades, accelerating with scroll.
 */
export const SpeedingText = ({
  items,
  baseVelocity = -1.6,
  className = '',
}: SpeedingTextProps) => {
  const prefersReducedMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 380,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1400], [0, 5.5], {
    clamp: false,
  });

  const skewX = useTransform(smoothVelocity, [-1600, 0, 1600], [-6, 0, 6], {
    clamp: true,
  });

  const directionRef = useRef<number>(1);
  const x = useTransform(baseX, (v) => `${wrapPercent(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;

    const clampedDelta = Math.min(delta, 40) / 1000;
    let moveBy = directionRef.current * baseVelocity * clampedDelta;

    const factor = velocityFactor.get();
    if (factor < 0) directionRef.current = -1;
    else if (factor > 0) directionRef.current = 1;

    moveBy += directionRef.current * moveBy * Math.min(Math.abs(factor), 4);
    baseX.set(baseX.get() + moveBy);
  });

  const track = [...items, ...items];

  return (
    <div className={`max-w-2xl mx-auto px-5 sm:px-6 ${className}`} aria-hidden="true">
      <div
        className="relative overflow-hidden py-3 border-y border-neutral-200/70 dark:border-white/[0.07] select-none"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <motion.div
          style={{ x, skewX: prefersReducedMotion ? 0 : skewX }}
          className="flex items-center whitespace-nowrap will-change-transform w-max"
        >
          {track.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-4 px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400"
            >
              <span className="font-medium text-neutral-800 dark:text-neutral-300">
                {item}
              </span>
              <span className="w-1 h-1 rounded-full bg-cyan-500/70" />
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
