import { motion } from 'framer-motion';
import { testimonials } from '../lib/data';

export const Testimonials = () => (
  <section className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
    <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.18),_transparent_55%)]" />
    <div className="mx-auto max-w-7xl">
      <div className="mb-12 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Testimonials</p>
        <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Trusted by product leaders and design-first teams.</h2>
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: index * 0.08 }}
            className="rounded-[32px] border border-surface bg-[color:var(--surface)]/95 p-8 shadow-theme backdrop-blur-xl"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[color:var(--surface-strong)]/80 text-lg font-semibold text-[color:var(--text)]">
                {item.avatar}
              </div>
              <div>
                <p className="text-lg font-semibold text-[color:var(--text)]">{item.name}</p>
                <p className="text-sm text-muted">{item.title}</p>
              </div>
            </div>
            <p className="mt-6 text-muted leading-7">“{item.quote}”</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
