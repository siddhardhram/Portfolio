import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface GhostWord {
  text: string;
  className?: string;
}

interface GhostTypeProps {
  words: GhostWord[];
  className?: string;
  cursorClassName?: string;
  typeSpeed?: number;
  holdDuration?: number;
}

/**
 * Ghost Type: previews the full phrase as faint translucent ghost glyphs
 * ahead of the cursor, solidifying each character cleanly as it types through.
 */
export const GhostType = ({
  words,
  className = '',
  cursorClassName = 'bg-cyan-500',
  typeSpeed = 58,
  holdDuration = 1900,
}: GhostTypeProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'holding' | 'fading'>('typing');

  const current = words[wordIndex] ?? words[0];
  const fullText = current.text;

  useEffect(() => {
    if (prefersReducedMotion) return;

    let timer: ReturnType<typeof setTimeout>;

    if (phase === 'typing') {
      if (charIndex < fullText.length) {
        timer = setTimeout(() => setCharIndex((c) => c + 1), typeSpeed);
      } else {
        setPhase('holding');
      }
    } else if (phase === 'holding') {
      timer = setTimeout(() => setPhase('fading'), holdDuration);
    } else {
      timer = setTimeout(() => {
        setWordIndex((i) => (i + 1) % words.length);
        setCharIndex(0);
        setPhase('typing');
      }, 360);
    }

    return () => clearTimeout(timer);
  }, [charIndex, fullText.length, holdDuration, phase, prefersReducedMotion, typeSpeed, words.length]);

  if (prefersReducedMotion) {
    return (
      <span className={`${className} ${current.className ?? ''}`}>
        {fullText}
      </span>
    );
  }

  const typed = fullText.slice(0, charIndex);
  const ghost = fullText.slice(charIndex);

  return (
    <span
      className={`relative inline-flex items-center transition-opacity duration-300 ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      } ${className}`}
    >
      <span className={current.className}>{typed}</span>
      {phase === 'typing' && (
        <span
          aria-hidden="true"
          className={`inline-block w-[2px] h-[1.05em] mx-[1px] rounded-full animate-pulse ${cursorClassName}`}
        />
      )}
      <span
        aria-hidden="true"
        className="text-neutral-400/25 dark:text-neutral-500/25 select-none"
      >
        {ghost}
      </span>
    </span>
  );
};
