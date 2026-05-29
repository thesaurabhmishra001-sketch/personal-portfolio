import { motion } from 'framer-motion';
import { timeline } from '../lib/data';

export const Experience = () => (
  <section id="experience" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
    <div className="absolute left-0 top-0 h-full w-1/2 rounded-br-[160px] bg-slate-950/30" />
    <div className="mx-auto max-w-7xl">
      <div className="mb-12 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Experience</p>
        <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Internship experience shaped by Java, SQL, and practical application work.</h2>
      </div>
      <div className="relative border-l border-slate-700/50 pl-8">
        {timeline.map((item, index) => (
          <motion.div
            key={item.role}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.08 }}
            className="mb-14 last:mb-0"
          >
            <div className="absolute -left-4 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-sky-400 text-slate-950 shadow-glow">
              <div className="h-3 w-3 rounded-full bg-slate-950" />
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-7 shadow-glass backdrop-blur-xl">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="mb-3 inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-sky-300">
                    {item.type}
                  </p>
                  <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                  <p className="mt-1 text-sm text-slate-400">{item.company}</p>
                </div>
                <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-300">
                  {item.duration}
                </span>
              </div>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300">{item.summary}</p>
              <ul className="mt-5 space-y-3 text-slate-300">
                {item.achievements.map((achievement) => (
                  <li key={achievement} className="flex gap-3 leading-7">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.tech.map((tool) => (
                  <span key={tool} className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
