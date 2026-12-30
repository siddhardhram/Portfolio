import { motion, useReducedMotion } from 'framer-motion';

interface LetterSwap3DProps {
  text: string;
  className?: string;
}

/**
 * 3D Letter Swap: on hover, each character flips upward along the X-axis in
 * perspective space while a crisp duplicate rotates in from underneath.
 */
export const LetterSwap3D = ({ text, className = '' }: LetterSwap3DProps) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      className={`group/swap inline-flex items-center [perspective:600px] ${className}`}
      aria-label={text}
    >
      {text.split('').map((char, idx) => {
        const display = char === ' ' ? '\u00A0' : char;
        return (
          <span
            key={`${char}-${idx}`}
            aria-hidden="true"
            className="relative inline-block overflow-hidden h-[1.25em] leading-[1.25em]"
          >
            <motion.span
              className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-origin:50%_100%] group-hover/swap:[transform:translateY(-100%)_rotateX(90deg)]"
              style={{ transitionDelay: `${idx * 18}ms` }}
            >
              {display}
            </motion.span>
            <motion.span
              className="inline-block absolute left-0 top-0 text-cyan-600 dark:text-cyan-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-origin:50%_0%] [transform:translateY(100%)_rotateX(-90deg)] group-hover/swap:[transform:translateY(0)_rotateX(0deg)]"
              style={{ transitionDelay: `${idx * 18}ms` }}
            >
              {display}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};
