import { useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

interface LuminousTypeProps {
  children: ReactNode;
  className?: string;
}

/**
 * Luminous Type: renders crisp headline typography illuminated by a soft
 * ambient shimmer and a cursor-reactive spotlight gradient across the glyphs.
 */
export const LuminousType = ({ children, className = '' }: LuminousTypeProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`relative inline-block ${className}`}
    >
      {/* Base animated shimmer text */}
      <span
        className={`bg-clip-text text-transparent ${
          prefersReducedMotion ? 'bg-gradient-to-r from-neutral-950 to-cyan-600 dark:from-white dark:to-cyan-400' : 'luminous-sweep'
        }`}
      >
        {children}
      </span>

      {/* Cursor-reactive luminous spotlight overlay */}
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-clip-text text-transparent transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            backgroundImage: `radial-gradient(120px circle at ${spot.x}% ${spot.y}%, #67e8f9 0%, #06b6d4 40%, transparent 78%)`,
          }}
        >
          {children}
        </span>
      )}
    </span>
  );
};
