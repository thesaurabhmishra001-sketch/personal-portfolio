import { motion } from 'framer-motion';
import { Award, Code2, ServerCog, Sparkles } from 'lucide-react';

export const About = () => (
  <section id="about" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-6"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">About</p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">Computer science student building practical full-stack web applications.</h2>
          <p className="max-w-xl text-lg leading-8 text-slate-300">
            I am a B.Tech Computer Science student focused on Java, web development, databases, and problem solving. I build project-based applications that connect clean interfaces with dependable data flows and practical backend logic.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Award, title: 'CS foundation', desc: 'Strengthening DSA, DBMS, OOPs, operating systems, and core programming fundamentals.' },
              { icon: Code2, title: 'Project builder', desc: 'Building useful web apps with structured UI, forms, dashboards, and real data workflows.' },
              { icon: ServerCog, title: 'Backend mindset', desc: 'Connecting interfaces with APIs, databases, validation, and maintainable application logic.' },
              { icon: Sparkles, title: 'Product polish', desc: 'Designing responsive layouts with clear hierarchy, smooth interactions, and readable screens.' }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 text-slate-100 shadow-glass backdrop-blur-xl">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/80 text-sky-300 shadow-inner">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="space-y-8 rounded-2xl border border-white/10 bg-slate-950/70 p-8 shadow-glass backdrop-blur-2xl"
        >
          <div className="rounded-xl bg-slate-900/60 p-7 shadow-inner">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Developer profile</p>
            <p className="mt-4 text-xl font-semibold text-white">Practical full-stack development grounded in CS fundamentals and hands-on delivery.</p>
            <div className="mt-6 space-y-3 text-slate-300 leading-7">
              <p>Building responsive apps that combine clean React interfaces with reliable backend services.</p>
              <p>Experienced with Java internship work, API-driven projects, and database-focused full-stack apps.</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: 'Experience', value: 'Java internship + project work' },
              { label: 'Projects', value: '5+ web apps built' },
              { label: 'Tech stack', value: 'React · Node.js · MongoDB · MySQL' },
              { label: 'Focus', value: 'DSA, API design, UI polish' }
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{item.label}</p>
                <p className="mt-3 text-base font-semibold text-slate-100">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
