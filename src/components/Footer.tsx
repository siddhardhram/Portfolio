import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import VisitorCounter from './VisitorCounter';
import { CipherReveal, LetterSwap3D, LuminousType } from './ui/kinetic';

const EMAIL = 'ponnamandaram711@gmail.com';
// Replace with your own Cal.com / Calendly booking URL when ready (e.g. 'https://cal.com/your-handle/15min')
const BOOKING_URL: string | null = null;

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer className="pt-8 pb-10">
      <div className="max-w-2xl mx-auto px-5 sm:px-6 border-t border-neutral-200/70 dark:border-white/[0.06] pt-10">
        {/* Compact Contact CTA */}
        <div className="rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50/80 dark:bg-neutral-950/85 p-5 sm:p-6 relative overflow-hidden mb-8">
          <div className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative z-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400 mb-1.5">
              <CipherReveal text="Contact" />
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-neutral-950 dark:text-white mb-1.5">
              <LuminousType>Let&apos;s build something together.</LuminousType>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mb-4">
              I&apos;m always open to new projects, creative ideas, or opportunities. Feel free to reach out.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {BOOKING_URL ? (
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Book Call"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <Calendar size={13} />
                  <LetterSwap3D text="Schedule a 15-min Call" />
                </a>
              ) : (
                <Link
                  to="/contact"
                  data-cursor="Book Call"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <Calendar size={13} />
                  <LetterSwap3D text="Schedule a 15-min Call" />
                </Link>
              )}

              <button
                type="button"
                onClick={handleCopy}
                data-cursor="Copy Email"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-neutral-300 dark:border-white/15 bg-white dark:bg-white/[0.03] text-neutral-900 dark:text-white text-xs font-medium hover:border-cyan-500/60 transition-colors"
              >
                {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                {copied ? 'Copied!' : EMAIL}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-neutral-200/70 dark:border-white/[0.08]">
          <div className="flex items-center gap-2.5 text-[11px] text-neutral-500 dark:text-neutral-400">
            <span className="font-mono">
              © {new Date().getFullYear()} P.S.R.L. Siddhardha. All rights reserved.
            </span>
            <span className="hidden sm:inline text-neutral-300 dark:text-neutral-700">•</span>
            <VisitorCounter inline />
          </div>

          <div className="flex items-center gap-3.5">
            <a
              href="https://github.com/siddhardhram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <Github size={14} />
            </a>
            <a
              href="https://linkedin.com/in/ponnamandasiddhardha"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <Linkedin size={14} />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
              className="text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <Mail size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
