import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const GLYPH_POOL = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ#';

interface GlyphLotteryProps {
  text: string;
  className?: string;
  duration?: number;
  replayOnHover?: boolean;
}

/**
 * Glyph Lottery: each character spins through randomized slot glyphs on its
 * own staggered timing before locking onto the final character.
 */
export const GlyphLottery = ({
  text,
  className = '',
  duration = 950,
  replayOnHover = true,
}: GlyphLotteryProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [output, setOutput] = useState(text);
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || (!isInView && trigger === 0)) {
      setOutput(text);
      return;
    }

    const start = performance.now();
    const chars = text.split('');
    // Each character locks in at a staggered fraction of the total duration
    const lockTimes = chars.map((_, idx) =>
      duration * (0.42 + (idx / Math.max(chars.length, 1)) * 0.58)
    );

    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;

      const next = chars
        .map((char, idx) => {
          if (char === ' ' || char === '.' || char === '/') return char;
          if (elapsed >= lockTimes[idx]) return char;
          // Keep numeric targets spinning primarily through digits for crisp feel
          if (/\d/.test(char)) {
            return String(Math.floor(Math.random() * 10));
          }
          return GLYPH_POOL[Math.floor(Math.random() * GLYPH_POOL.length)];
        })
        .join('');

      setOutput(next);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setOutput(text);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [duration, isInView, prefersReducedMotion, text, trigger]);

  return (
    <span
      ref={ref}
      onMouseEnter={replayOnHover ? () => setTrigger((t) => t + 1) : undefined}
      className={`inline-block tabular-nums ${className}`}
    >
      {output}
    </span>
  );
};
