import { motion } from 'framer-motion';
import { currentlyBuilding } from '../lib/data';

export const CurrentlyBuilding = () => (
  <section id="currently-building" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
    <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Currently Building</p>
        <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Practical projects I’m working on right now.</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {currentlyBuilding.map((item, index) => (
          <motion.article
            key={item}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: index * 0.08 }}
            className="group rounded-[36px] border border-white/10 bg-slate-950/85 p-7 shadow-glass backdrop-blur-xl hover:-translate-y-1"
          >
            <span className="rounded-3xl bg-slate-900/90 px-4 py-2 text-xs uppercase tracking-[0.28em] text-slate-400">Live initiative</span>
            <h3 className="mt-5 text-2xl font-semibold text-white">{item}</h3>
            <p className="mt-4 text-slate-300 leading-7">Building useful web tools, learning new workflows, and refining practical end-to-end development skills.</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
