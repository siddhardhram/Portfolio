import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/?+-=';

interface CipherRevealProps {
  text: string;
  className?: string;
  speed?: number;
  revealOnHover?: boolean;
}

/**
 * Scrambles characters through random cipher glyphs and locks them in
 * left-to-right when entering the viewport (or on hover).
 */
export const CipherReveal = ({
  text,
  className = '',
  speed = 28,
  revealOnHover = true,
}: CipherRevealProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || (!isInView && runId === 0)) {
      setDisplay(text);
      return;
    }

    let iteration = 0;
    const total = text.length;

    const interval = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '/' || char === '·') return char;
            if (idx < iteration) return text[idx];
            return CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
          })
          .join('')
      );

      iteration += 0.55;
      if (iteration >= total) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [isInView, runId, speed, text, prefersReducedMotion]);

  return (
    <span
      ref={ref}
      onMouseEnter={revealOnHover ? () => setRunId((n) => n + 1) : undefined}
      className={className}
    >
      {display}
    </span>
  );
};
