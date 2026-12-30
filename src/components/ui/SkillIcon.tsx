import {
  Bot,
  Network,
  Sparkles,
  Trees,
  Zap,
  Cable,
  Cloud,
} from 'lucide-react';

/**
 * Crisp 16x16 brand/concept symbols for the Skills & Tools section.
 * Zero external icon-pack bloat, sharp in both light and dark modes.
 */
export const SkillIcon = ({ name }: { name: string }) => {
  const cls = 'w-4 h-4 shrink-0';

  switch (name) {
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.4 2 7.7 4 7.7 4v2.1h4.3v.6H6s-3-.3-3 4.3c0 4.6 2.6 4.4 2.6 4.4h1.6v-2.1s-.1-2.6 2.6-2.6h4.3s2.5 0 2.5-2.4V4.4S17 2 11.9 2zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.5 0 4.2-2 4.2-2v-2.1H12v-.6h6s3 .3 3-4.3c0-4.6-2.6-4.4-2.6-4.4h-1.6v2.1s.1 2.6-2.6 2.6H9.9s-2.5 0-2.5 2.4v3.9S7 22 12.1 22zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
          />
        </svg>
      );

    case 'React':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#61DAFB"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#61DAFB"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-neutral-950 dark:text-white`} fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 6.5 17.6l-7.2-9.6v6.5H9.6V7.5h1.8l7.9 10.6A10 10 0 0 0 12 2zm3.2 11.4-1.6-2.1V7.5h1.6v5.9z" />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect width="24" height="24" rx="3" fill="#F7DF1E" />
          <path
            fill="#111111"
            d="M13.5 17.6c.4.7.9 1.2 1.8 1.2.8 0 1.2-.4 1.2-.9 0-.6-.5-.8-1.3-1.2l-.4-.2c-1.3-.5-2.1-1.2-2.1-2.6 0-1.3 1-2.3 2.5-2.3 1.1 0 1.9.4 2.4 1.4l-1.3.9c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 1l.4.2c1.5.6 2.3 1.3 2.3 2.7 0 1.6-1.2 2.4-2.9 2.4-1.6 0-2.6-.8-3.1-1.8l1.4-.8zm-5.2.2c.3.5.6.9 1.2.9.6 0 .9-.2.9-1.1v-5.9h1.8v6c0 1.8-1 2.6-2.5 2.6-1.4 0-2.2-.7-2.6-1.6l1.2-.9z"
          />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#06B6D4" aria-hidden="true">
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z" />
        </svg>
      );

    case 'FastAPI':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path fill="#fff" d="M12.9 6 7.8 13h3.9l-.6 5 5.1-7h-3.9l.6-5z" />
        </svg>
      );

    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#339933" aria-hidden="true">
          <path d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2zm0 2.3L18.7 8v8L12 19.7 5.3 16V8L12 4.3zm-.9 4v5.3c0 1-.5 1.4-1.3 1.4-.5 0-.8-.2-1-.6l-1.3.8c.4.8 1.2 1.3 2.3 1.3 1.7 0 2.9-.9 2.9-2.8V8.3h-1.6zm3.3 0v1.4h1.6v5.2h1.6V9.7h1.4V8.3h-4.6z" />
        </svg>
      );

    case 'Express.js':
      return (
        <span className="font-mono text-[10px] font-extrabold leading-none tracking-tighter text-neutral-800 dark:text-neutral-200 px-0.5">
          ex
        </span>
      );

    case 'Flask':
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-neutral-800 dark:text-neutral-200`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 3h6" />
          <path d="M10 3v5.5L5.2 17a2.5 2.5 0 0 0 2.2 3.7h9.2a2.5 2.5 0 0 0 2.2-3.7L14 8.5V3" />
          <path d="M7.5 14.5h9" />
        </svg>
      );

    case 'Redis':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path fill="#DC382D" d="m12 3 9 4.2-9 4.2-9-4.2L12 3z" />
          <path fill="#A41E11" d="m3 11.4 9 4.2 9-4.2V14l-9 4.2L3 14v-2.6z" />
          <path fill="#DC382D" d="m3 15.8 9 4.2 9-4.2V18l-9 4-9-4v-2.2z" opacity="0.85" />
        </svg>
      );

    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#47A248"
            d="M12.3 2.3s-5 4.3-5 9.7c0 4.2 2.8 6.8 4.4 7.8l.3 1.9h.7l.3-1.9c1.6-1 4.4-3.6 4.4-7.8 0-5.4-5.1-9.7-5.1-9.7z"
          />
          <path fill="#C1E5C0" d="M12 6.8v12.8c.2-.1.5-.3.7-.4V6.8H12z" opacity="0.7" />
        </svg>
      );

    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#4479A1" />
          <path
            fill="#4479A1"
            d="M4.5 9.5v3c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-3c-1.5 1.3-4.3 2-7.5 2s-6-.7-7.5-2z"
          />
          <path
            fill="#F29111"
            d="M4.5 14.5v3c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-3c-1.5 1.3-4.3 2-7.5 2s-6-.7-7.5-2z"
          />
        </svg>
      );

    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#2496ED" aria-hidden="true">
          <path d="M13 6h2.2v2.2H13V6zm-2.6 0h2.2v2.2h-2.2V6zm0 2.6h2.2v2.2h-2.2V8.6zm-2.6 0H10v2.2H7.8V8.6zm-2.6 0h2.2v2.2H5.2V8.6zm7.8 0h2.2v2.2H13V8.6zm2.6 0h2.2v2.2h-2.2V8.6zm6 2.8c-.5-.3-1.4-.4-2.1-.2-.2-1-.9-1.6-1.5-2-.4.5-.6 1.5-.3 2.4-.5.3-1.2.4-1.8.4H2.7c-.2 2 .2 4.2 1.6 5.8 1.5 1.7 3.8 2.4 6.7 2.4 5.3 0 8.9-2.5 10.6-7 .8.1 2.1.1 2.8-1.1-.4-.3-1.2-.5-2.8-.7z" />
        </svg>
      );

    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.6 11.2 12.8 2.4a1.2 1.2 0 0 0-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 0 1 1.8 1.8l2.2 2.2a1.4 1.4 0 1 1-.8.8L12.6 9.3v5.8a1.4 1.4 0 1 1-1.2 0V9.2a1.4 1.4 0 0 1-.8-1.8L8.3 5.1 2.4 11a1.2 1.2 0 0 0 0 1.7l8.8 8.8a1.2 1.2 0 0 0 1.7 0l8.7-8.7a1.2 1.2 0 0 0 0-1.6z"
          />
        </svg>
      );

    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-neutral-900 dark:text-white`} fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.7-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7 1 .7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
        </svg>
      );

    case 'Postman':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path fill="#fff" d="m15.7 7.6-5.2 5.2 2.7 2.7 4-4a2.1 2.1 0 0 0-1.5-3.9zM8.5 14.8l1.7 1.7-2.6.9.9-2.6z" />
        </svg>
      );

    case 'AWS ML Foundations':
      return <Cloud size={15} className="text-[#FF9900] shrink-0" />;

    case 'Multi-Agent Workflows':
      return <Bot size={15} className="text-cyan-500 shrink-0" />;

    case 'XGBoost':
      return <Zap size={15} className="text-amber-500 shrink-0" />;

    case 'Random Forest':
      return <Trees size={15} className="text-emerald-500 shrink-0" />;

    case 'SHAP (XAI)':
      return <Sparkles size={15} className="text-purple-500 shrink-0" />;

    case 'WebSockets':
      return <Cable size={15} className="text-sky-500 shrink-0" />;

    case 'REST APIs':
      return <Network size={15} className="text-cyan-500 shrink-0" />;

    default:
      return <span className="w-2 h-2 rounded-full bg-cyan-500 shrink-0" />;
  }
};
