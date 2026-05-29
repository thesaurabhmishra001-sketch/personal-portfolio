import { ArrowUp } from 'lucide-react';
import { navLinks, socialLinks } from '../lib/data';
import { smoothScroll } from '../lib/utils';

export const Footer = () => (
  <footer className="relative overflow-hidden px-6 py-12 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-7xl border-t border-surface pt-10 text-muted">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_0.55fr_0.55fr] lg:items-start">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Saurabh Mishra</p>
          <p className="max-w-sm leading-7 text-slate-400">
            A modern portfolio designed for recruiters and small teams seeking a dependable beginner full-stack developer.
          </p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Quick links</p>
          <div className="mt-5 flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => smoothScroll(link.id)}
                className="text-left text-sm text-slate-300 transition hover:text-sky-300"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Social</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target={item.url.startsWith('#') ? undefined : '_blank'}
                rel={item.url.startsWith('#') ? undefined : 'noreferrer'}
                className="rounded-3xl border border-surface bg-[color:var(--surface-strong)]/70 px-4 py-3 text-sm text-[color:var(--text)] transition hover:border-sky-300/50 hover:text-sky-300"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-surface pt-8 text-sm text-muted sm:flex-row">
        <span>© 2026 Saurabh Mishra. Built for clarity, polish, and recruiter-friendly storytelling.</span>
        <button
          type="button"
          onClick={() => smoothScroll('top')}
          className="inline-flex items-center gap-2 rounded-full border border-surface bg-[color:var(--surface)]/95 px-4 py-2 text-[color:var(--text)] transition hover:border-sky-300 hover:text-sky-300"
        >
          <ArrowUp className="h-4 w-4" /> Back to top
        </button>
      </div>
    </div>
  </footer>
);
