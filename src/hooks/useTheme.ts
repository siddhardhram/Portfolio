import { useEffect, useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';

type Theme = 'dark' | 'light';

const THEME_EVENT = 'portfolio-theme-change';
const TRANSITION_DURATION_MS = 680;

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('theme');
  return stored === 'light' ? 'light' : 'dark';
}

function applyRootTheme(next: Theme) {
  const root = document.documentElement;
  if (next === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  window.localStorage.setItem('theme', next);
}

/**
 * Triggers a silky circular View Transition wave expanding from the clicked
 * toggle button, with a soft CSS cross-fade fallback for unsupported browsers.
 */
function runSilkThemeTransition(
  next: Theme,
  setTheme: (value: Theme) => void,
  event?: MouseEvent<HTMLElement>
) {
  const doc = document as ViewTransitionDocument;
  const root = document.documentElement;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const commit = () => {
    flushSync(() => {
      setTheme(next);
    });
    applyRootTheme(next);
    window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: next }));
  };

  if (prefersReducedMotion) {
    commit();
    return;
  }

  // Origin coordinates from the clicked toggle button center (or viewport center)
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;

  if (event?.currentTarget) {
    const rect = event.currentTarget.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  } else if (event) {
    x = event.clientX;
    y = event.clientY;
  }

  // Fallback for browsers without native View Transitions API
  if (typeof doc.startViewTransition !== 'function') {
    const sheen = document.createElement('div');
    sheen.className = 'theme-silk-sheen';
    sheen.style.setProperty('--silk-x', `${x}px`);
    sheen.style.setProperty('--silk-y', `${y}px`);
    sheen.dataset.targetTheme = next;
    document.body.appendChild(sheen);

    root.classList.add('theme-transitioning');
    commit();
    window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
      sheen.remove();
    }, TRANSITION_DURATION_MS);
    return;
  }

  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  root.classList.add('theme-vt-active');

  const transition = doc.startViewTransition(() => {
    commit();
  });

  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
          opacity: [0.92, 1],
        },
        {
          duration: TRANSITION_DURATION_MS,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );

      // Subtle receding scale on the outgoing theme snapshot for silky depth
      root.animate(
        {
          transform: ['scale(1)', 'scale(0.992)'],
          filter: ['brightness(1)', next === 'dark' ? 'brightness(0.85)' : 'brightness(1.06)'],
        },
        {
          duration: TRANSITION_DURATION_MS,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-old(root)',
        }
      );
    })
    .catch(() => {
      // Ignore aborted transitions (e.g. rapid repeated toggles)
    });

  transition.finished
    .finally(() => {
      root.classList.remove('theme-vt-active');
    })
    .catch(() => {
      root.classList.remove('theme-vt-active');
    });
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    applyRootTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onThemeChange = (e: Event) => {
      const custom = e as CustomEvent<Theme>;
      if (custom.detail === 'dark' || custom.detail === 'light') {
        setTheme(custom.detail);
      }
    };
    window.addEventListener(THEME_EVENT, onThemeChange);
    return () => window.removeEventListener(THEME_EVENT, onThemeChange);
  }, []);

  const toggleTheme = (event?: MouseEvent<HTMLElement>) => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    runSilkThemeTransition(next, setTheme, event);
  };

  return { theme, toggleTheme };
}
