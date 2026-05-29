import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { terminalLines } from '../lib/data';

export const TerminalPanel = () => {
  const [visibleLines, setVisibleLines] = useState<number>(1);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (panelRef.current) {
        gsap.from(panelRef.current, {
          opacity: 0,
          y: 30,
          duration: 1,
          ease: 'power3.out'
        });
      }
    }, panelRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisibleLines((value) => Math.min(terminalLines.length, value + 1));
    }, 900);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="terminal" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute inset-x-0 top-20 h-24 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),_transparent_45%)]" />
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[40px] border border-surface bg-[color:var(--surface)]/95 p-8 shadow-theme backdrop-blur-2xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-surface pb-5 text-muted">
            <div className="flex items-center gap-2 text-sm uppercase tracking-[0.4em] text-muted">
              <span className="h-3 w-3 rounded-full bg-rose-500 shadow-[0_0_24px_rgba(251,113,133,0.35)]" />
              Terminal Interaction
            </div>
            <span className="rounded-full border border-surface bg-[color:var(--surface-strong)]/70 px-4 py-2 text-xs uppercase tracking-[0.35em] text-muted">
              Blinking cursor • cinematic output
            </span>
          </div>
          <div ref={panelRef} className="relative overflow-hidden rounded-[32px] bg-[color:var(--surface-strong)] p-6 text-[color:var(--text)] shadow-inner">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.05),_transparent_20%)]" />
            <AnimatePresence>
              <div className="relative space-y-5 font-mono text-sm leading-7">
                {terminalLines.slice(0, visibleLines).map((line, index) => (
                  <motion.div
                    key={`${line.command}-${index}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="space-y-1"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-sky-300">
                      <span>&gt; {line.command}</span>
                    </div>
                    <p className="text-muted">{line.result}</p>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
            <div className="mt-7 flex items-center gap-2 text-slate-400">
              <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-sky-300" />
              <span>waiting for next command...</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
