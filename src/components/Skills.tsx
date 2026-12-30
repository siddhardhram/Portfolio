import { useEffect, useRef, type ReactNode } from 'react';
import {
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { SkillIcon } from './ui/SkillIcon';

const SKILLS = [
  'Python',
  'Multi-Agent Workflows',
  'XGBoost',
  'Random Forest',
  'SHAP (XAI)',
  'React',
  'Next.js',
  'JavaScript',
  'Tailwind CSS',
  'WebSockets',
  'FastAPI',
  'Node.js',
  'Express.js',
  'Flask',
  'REST APIs',
  'Redis',
  'MongoDB',
  'MySQL',
  'Docker',
  'Git',
  'GitHub',
  'Postman',
  'AWS ML Foundations',
];

interface DropSpringProps {
  children: ReactNode;
  active: boolean;
  delay?: number;
  dropDistance?: number;
  className?: string;
}

const DropSpring = ({
  children,
  active,
  delay = 0,
  dropDistance = 11,
  className = '',
}: DropSpringProps) => {
  const controls = useAnimationControls();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || prefersReducedMotion) return;

    let cancelled = false;

    const run = async () => {
      await controls.start({
        y: dropDistance,
        opacity: 0.72,
        transition: {
          delay,
          duration: 0.2,
          ease: [0.4, 0, 0.75, 1],
        },
      });

      if (cancelled) return;

      await controls.start({
        y: 0,
        opacity: 1,
        transition: {
          type: 'spring',
          stiffness: 195,
          damping: 18,
          mass: 0.85,
        },
      });
    };

    run();

    return () => {
      cancelled = true;
      controls.stop();
    };
  }, [active, controls, delay, dropDistance, prefersReducedMotion]);

  return (
    <motion.span
      initial={{ y: 0, opacity: 1 }}
      animate={controls}
      className={`inline-flex items-center gap-1.5 will-change-transform ${className}`}
    >
      {children}
    </motion.span>
  );
};

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  return (
    <section ref={sectionRef} id="skills" className="py-10">
      <div className="max-w-2xl mx-auto px-5 sm:px-6 border-t border-neutral-200/70 dark:border-white/[0.06] pt-10">
        <div className="mb-5">
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
            <DropSpring active={isInView} delay={0.04} dropDistance={14}>
              Skills &amp; Tools
            </DropSpring>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {SKILLS.map((skill, idx) => (
            <motion.span
              key={skill}
              whileHover={{ y: 2 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-neutral-50/80 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors cursor-default"
            >
              <DropSpring
                active={isInView}
                delay={0.08 + idx * 0.022}
                dropDistance={10}
              >
                <SkillIcon name={skill} />
                <span>{skill}</span>
              </DropSpring>
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
