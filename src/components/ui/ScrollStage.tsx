import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

interface ScrollStageProps {
  children: ReactNode;
  direction?: 'left' | 'right';
  isHero?: boolean;
  className?: string;
  depthTint?: 'cyan' | 'emerald' | 'amber' | 'neutral';
}

const TINT_MAP: Record<NonNullable<ScrollStageProps['depthTint']>, string> = {
  cyan: 'from-cyan-500/[0.06] via-transparent to-blue-500/[0.04]',
  emerald: 'from-emerald-500/[0.05] via-transparent to-cyan-500/[0.04]',
  amber: 'from-amber-500/[0.05] via-transparent to-cyan-500/[0.03]',
  neutral: 'from-neutral-500/[0.04] via-transparent to-cyan-500/[0.03]',
};

/**
 * Scroll-linked cinematic section stage:
 * - Outer container stays un-transformed (overflow-x: clip) so scroll math and
 *   anchor navigation remain exact and never introduce horizontal scrollbars.
 * - Inner plane glides in from the side with a subtle zoom-in focus transition,
 *   stays crisp while reading, then drifts softly back out as the next stage arrives.
 */
export const ScrollStage = ({
  children,
  direction = 'right',
  isHero = false,
  className = '',
  depthTint = 'cyan',
}: ScrollStageProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return isHero ? (
    <HeroStage containerRef={ref} className={className}>
      {children}
    </HeroStage>
  ) : (
    <SlideStage
      containerRef={ref}
      direction={direction}
      className={className}
      depthTint={depthTint}
    >
      {children}
    </SlideStage>
  );
};

function HeroStage({
  containerRef,
  children,
  className,
}: {
  containerRef: React.RefObject<HTMLDivElement>;
  children: ReactNode;
  className: string;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
    restDelta: 0.001,
  });

  const scale = useTransform(smooth, [0, 1], [1, 0.93]);
  const x = useTransform(smooth, [0, 1], [0, -44]);
  const y = useTransform(smooth, [0, 1], [0, -28]);
  const opacity = useTransform(smooth, [0, 0.75, 1], [1, 0.72, 0.35]);

  return (
    <div ref={containerRef} className={`relative overflow-x-clip ${className}`}>
      <motion.div
        style={{ scale, x, y, opacity, transformOrigin: 'center top' }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

function SlideStage({
  containerRef,
  direction,
  children,
  className,
  depthTint,
}: {
  containerRef: React.RefObject<HTMLDivElement>;
  direction: 'left' | 'right';
  children: ReactNode;
  className: string;
  depthTint: NonNullable<ScrollStageProps['depthTint']>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 125,
    damping: 25,
    mass: 0.35,
    restDelta: 0.001,
  });

  const enterX = direction === 'right' ? 38 : -38;
  const exitX = direction === 'right' ? -22 : 22;

  // Content stays crystal clear and centered across [0.22, 0.78] while sliding smoothly at edges
  const x = useTransform(smooth, [0, 0.22, 0.78, 1], [enterX, 0, 0, exitX]);
  const y = useTransform(smooth, [0, 0.22, 0.78, 1], [18, 0, 0, -14]);
  const scale = useTransform(smooth, [0, 0.22, 0.78, 1], [0.96, 1, 1, 0.975]);
  const opacity = useTransform(smooth, [0, 0.2, 0.8, 1], [0.35, 1, 1, 0.55]);

  // Counter-moving depth ambient layer for subtle parallax richness
  const glowX = useTransform(smooth, [0, 1], [-enterX * 0.65, -exitX * 0.65]);

  return (
    <div ref={containerRef} className={`relative overflow-x-clip ${className}`}>
      <motion.div
        aria-hidden="true"
        style={{ x: glowX }}
        className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${TINT_MAP[depthTint]} opacity-70 will-change-transform`}
      />
      <motion.div
        style={{ x, y, scale, opacity, transformOrigin: 'center center' }}
        className="relative z-10 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
