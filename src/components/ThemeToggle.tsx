import { Moon, SunMedium } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  onToggle: () => void;
}

export const ThemeToggle = ({ theme, onToggle }: ThemeToggleProps) => (
  <button
    type="button"
    aria-label="Toggle theme"
    className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface bg-[color:var(--surface-strong)]/85 text-[color:var(--text)] shadow-theme backdrop-blur-xl transition hover:border-sky-300/50 hover:text-sky-200"
    onClick={onToggle}
  >
    {theme === 'dark' ? (
      <SunMedium className="h-5 w-5 transition-colors duration-300 group-hover:text-yellow-300" />
    ) : (
      <Moon className="h-5 w-5 transition-colors duration-300 group-hover:text-slate-100" />
    )}
  </button>
);
