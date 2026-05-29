import { motion } from 'framer-motion';
import { codingProfiles } from '../lib/data';
import { ArrowUpRight } from 'lucide-react';

export const CodingProfiles = () => (
  <section id="coding" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Coding Profiles</p>
        <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Focused coding practice with real problem solving growth.</h2>
        <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">
          I maintain an active problem solving routine while building full stack projects that connect software fundamentals with practical application development.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {codingProfiles.map((item, index) => {
          const content = (
            <>
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm uppercase tracking-[0.32em] text-sky-300/80">{item.label}</p>
                {item.url && <ArrowUpRight className="h-5 w-5 text-sky-300" />}
              </div>
              <p className="mt-4 text-4xl font-semibold text-white">{item.value}</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.detail}</p>
            </>
          );

          return (
            <motion.article
            key={item.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: index * 0.08 }}
            className="rounded-2xl border border-white/10 bg-[color:var(--surface)]/95 p-8 shadow-glass backdrop-blur-xl"
          >
              {item.url ? (
                <a href={item.url} target="_blank" rel="noreferrer" className="block">
                  {content}
                </a>
              ) : (
                content
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);
