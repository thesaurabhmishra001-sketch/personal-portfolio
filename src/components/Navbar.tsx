import { motion } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, socialLinks } from '../lib/data';
import { smoothScroll } from '../lib/utils';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar = ({ activeSection, theme, onToggleTheme }: NavbarProps) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="sticky top-4 z-50 mx-auto w-full px-6"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-surface bg-[color:var(--surface)]/95 px-4 py-3 shadow-theme backdrop-blur-2xl">
        <button type="button" onClick={() => smoothScroll('home')} className="font-semibold text-xl tracking-tight text-white">
          Saurabh Mishra
        </button>
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => smoothScroll(link.id)}
              className={`text-sm font-medium transition ${
                activeSection === link.id ? 'text-sky-300' : 'text-[color:var(--text)] hover:text-sky-300'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-surface bg-[color:var(--surface-strong)]/70 p-2 text-[color:var(--text)] shadow-theme backdrop-blur-xl md:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 rounded-3xl border border-surface bg-[color:var(--surface)]/95 p-5 shadow-theme backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  smoothScroll(link.id);
                  setOpen(false);
                }}
                className="text-left text-sm font-medium text-slate-200 transition hover:text-sky-300"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target={item.url.startsWith('#') ? undefined : '_blank'}
                rel={item.url.startsWith('#') ? undefined : 'noreferrer'}
                className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-300 hover:text-sky-300"
              >
                {item.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};
