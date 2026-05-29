import { motion } from 'framer-motion';
import { brandingCards } from '../lib/data';

export const Branding = () => (
  <section id="brand" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
    <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
    <div className="absolute left-0 bottom-0 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
    <div className="mx-auto max-w-7xl">
      <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">More Than Just a Developer</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">A strong identity built for dependable digital products.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            I’m a full-stack developer focused on building scalable, modern, and user-centric applications. I enjoy solving practical problems, engineering clean backend systems, and delivering polished interfaces that feel intuitive and fast.
          </p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {brandingCards.map((card, index) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: index * 0.08 }}
            className="group rounded-2xl border border-surface bg-[color:var(--surface)]/95 p-7 shadow-theme backdrop-blur-xl hover:-translate-y-1 hover:border-sky-300/30"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-400/10 text-sky-300 shadow-inner">
              <span className="text-lg font-semibold">{card.title.charAt(0)}</span>
            </div>
            <h3 className="mt-6 text-xl font-semibold text-[color:var(--text)]">{card.title}</h3>
            <p className="mt-4 text-muted leading-7">{card.description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
