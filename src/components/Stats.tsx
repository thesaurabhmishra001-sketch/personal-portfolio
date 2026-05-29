import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { metrics } from '../lib/data';

export const Stats = () => {
  const [counters, setCounters] = useState(metrics.map(() => 0));

  useEffect(() => {
    const handles: number[] = [];
    metrics.forEach((item, index) => {
      const target = item.value;
      const step = Math.max(8, Math.floor(target / 120));
      handles[index] = window.setInterval(() => {
        setCounters((current) => {
          const next = [...current];
          if (next[index] < target) {
            next[index] = Math.min(target, next[index] + step);
          }
          return next;
        });
      }, 20);
    });
    return () => handles.forEach((handle) => clearInterval(handle));
  }, []);

  return (
    <section id="metrics" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.12),_transparent_48%)]" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Developer Metrics</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Focused metrics that reflect growth, learning, and real work.</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {metrics.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: 'easeOut', delay: index * 0.08 }}
              className="rounded-[32px] border border-white/10 bg-slate-950/85 p-8 text-center shadow-glow backdrop-blur-xl"
            >
              <p className="text-5xl font-semibold text-white">{counters[index].toLocaleString()}</p>
              <p className="mt-4 text-sm uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
