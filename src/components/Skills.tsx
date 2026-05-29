import { motion } from 'framer-motion';
import { skills } from '../lib/data';

export const Skills = () => (
  <section id="skills" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-7xl">
      <div className="space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="max-w-3xl space-y-4"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Skills</p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">Modern developer skills for polished web products.</h2>
          <p className="max-w-xl text-lg leading-8 text-slate-300">
            I focus on a practical toolset for building resilient front-end experiences, reliable back-end services, and dependable deployment workflows.
          </p>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: 'easeOut', delay: index * 0.08 }}
              className="rounded-[32px] border border-white/10 bg-[color:var(--surface)]/90 p-6 shadow-glass backdrop-blur-xl"
            >
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-sky-300/80">{skill.category}</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Applied skills</h3>
              </div>
              <div className="mt-6 grid gap-3">
                {skill.items.map((item) => (
                  <div key={item.name} className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
                    <p className="text-sm font-semibold text-slate-100">{item.name}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{item.evidence}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
