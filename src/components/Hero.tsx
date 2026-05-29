import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { socialLinks, techBadges } from '../lib/data';
import { smoothScroll } from '../lib/utils';

const typedMessage = 'Building practical full-stack apps with Java, React, databases, and DSA fundamentals.';

export const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const cursor = window.setInterval(() => setCursorVisible((prev) => !prev), 500);
    return () => window.clearInterval(cursor);
  }, []);

  useEffect(() => {
    if (typedText.length >= typedMessage.length) return;
    const timeout = window.setTimeout(() => {
      setTypedText(typedMessage.slice(0, typedText.length + 1));
    }, 45);
    return () => window.clearTimeout(timeout);
  }, [typedText]);

  return (
    <section id="home" className="relative overflow-hidden px-6 pt-8 pb-16 sm:px-10 lg:px-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),_transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.12),_transparent_22%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-surface bg-[color:var(--surface)]/80 px-4 py-2 text-sm text-sky-200 shadow-theme backdrop-blur-xl">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            Open to internships, junior roles, and project collaborations
          </div>
          <div className="space-y-6">
            <h1 className="text-5xl font-semibold leading-tight tracking-[-0.05em] text-[color:var(--text)] sm:text-6xl lg:text-7xl">
              Saurabh Mishra
              <span className="block text-slate-400">Full Stack Developer</span>
            </h1>
            <p className="max-w-3xl text-xl leading-9 text-slate-300 sm:text-2xl">
              I build practical web applications with clean interfaces, structured backend logic, and database-driven features.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-sm font-mono text-slate-300">
              <span>{typedText}</span>
              <span className={`h-5 w-px rounded-full bg-sky-300 transition-opacity ${cursorVisible ? 'opacity-100' : 'opacity-0'}`} />
            </div>
            <p className="text-base uppercase tracking-[0.35em] text-slate-500">B.Tech CS student focused on Java, DSA, full-stack projects, and product polish.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => smoothScroll('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition duration-300"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
            <a
              href="/Saurabh_Mishra_Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-surface bg-[color:var(--surface-strong)]/85 px-6 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:border-sky-300 hover:text-sky-300"
            >
              Download Resume
            </a>
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => smoothScroll('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-surface bg-[color:var(--surface)]/85 px-6 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:border-fuchsia-400 hover:text-fuchsia-300"
            >
              Hire Me
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((item) => {
              const Icon =
                item.icon === 'github'
                  ? Github
                  : item.icon === 'linkedin'
                  ? Linkedin
                  : item.icon === 'twitter'
                  ? Twitter
                  : Mail;

              return (
                <a
                  key={item.name}
                  href={item.url}
                  target={item.url.startsWith('#') ? undefined : '_blank'}
                  rel={item.url.startsWith('#') ? undefined : 'noreferrer'}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-slate-900/70 text-slate-100 transition hover:border-sky-300/60 hover:text-sky-300"
                  aria-label={item.name}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {techBadges.slice(0, 4).map((badge) => (
              <span key={badge} className="rounded-3xl border border-surface bg-[color:var(--surface-strong)]/90 px-4 py-3 text-sm text-[color:var(--text)] shadow-inner">
                {badge}
              </span>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, ease: 'easeOut', delay: 0.12 }}
          className="relative mx-auto flex w-full max-w-xl items-center justify-center"
        >
          <div className="absolute -inset-8 rounded-[56px] bg-gradient-to-br from-sky-400/15 via-violet-500/10 to-fuchsia-500/10 blur-3xl" />
          <div className="relative z-10 max-w-[520px] overflow-hidden rounded-2xl border border-surface bg-[color:var(--surface)]/95 p-8 shadow-theme backdrop-blur-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),_transparent_28%)]" />
            <div className="relative space-y-6">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-surface bg-[color:var(--surface-strong)]/90 px-5 py-4 shadow-inner">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-sky-300/80">Current Focus</p>
                  <p className="mt-2 text-xl font-semibold text-white">Building production-ready React + Java apps</p>
                </div>
                <img
                  src="/me.jpeg"
                  alt="Profile photo"
                  className="h-16 w-16 rounded-full border border-surface object-cover"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {['3 deployed web apps', 'Java internship experience', 'Database-driven dashboards', '500+ algorithm problems'].map((item) => (
                  <div key={item} className="rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-sm text-slate-200 shadow-inner">
                    {item}
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-surface bg-slate-950/95 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Latest work</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {['React', 'Java', 'MongoDB', 'MySQL'].map((label) => (
                    <span key={label} className="rounded-full bg-slate-900/90 px-3 py-2 text-xs uppercase tracking-[0.28em] text-slate-300">
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="mt-8 flex justify-center">
        <div className="relative h-24 w-12">
          <div className="absolute left-1/2 top-0 h-14 w-px -translate-x-1/2 rounded-full bg-slate-700/70" />
          <div className="absolute bottom-0 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-sky-300 shadow-[0_0_18px_rgba(56,189,248,0.45)] animate-bounce" />
        </div>
      </div>
    </section>
  );
};
