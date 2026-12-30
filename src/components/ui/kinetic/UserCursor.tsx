import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * User Cursor: a live-collaborator style pointer companion with a dynamic
 * contextual name tag that smoothly follows your cursor on desktop pointers.
 * Keeps the native cursor fully active for exact clicking precision.
 */
export const UserCursor = ({ defaultLabel = 'You' }: { defaultLabel?: string }) => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState(defaultLabel);
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX + 14);
      mouseY.set(e.clientY + 14);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const customTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveTarget = target?.closest('a, button, select, input, textarea');

      if (customTarget?.dataset.cursor) {
        setLabel(customTarget.dataset.cursor);
        setIsInteractive(true);
      } else if (interactiveTarget) {
        setLabel('Click');
        setIsInteractive(true);
      } else {
        setLabel(defaultLabel);
        setIsInteractive(false);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [defaultLabel, mouseX, mouseY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? (isInteractive ? 1.04 : 1) : 0.8 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="pointer-events-none fixed top-0 left-0 z-[9990] flex items-start gap-0.5 select-none"
    >
      {/* Collaborator Arrow */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 18 18"
        fill="none"
        className="drop-shadow-md -mt-1 -ml-1"
      >
        <path
          d="M2.5 1.8L15.2 8.2L9.2 9.9L6.8 15.8L2.5 1.8Z"
          className="fill-cyan-500 stroke-white dark:stroke-neutral-950"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>

      {/* Live Name Tag Pill */}
      <span
        className={`mt-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-semibold tracking-wide shadow-lg transition-colors duration-150 ${
          isInteractive
            ? 'bg-neutral-950 text-cyan-300 dark:bg-white dark:text-neutral-950 ring-1 ring-cyan-500/40'
            : 'bg-cyan-500 text-neutral-950'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
        {label}
      </span>
    </motion.div>
  );
};
