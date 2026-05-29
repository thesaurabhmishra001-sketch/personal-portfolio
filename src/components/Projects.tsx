import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../lib/data';

export const Projects = () => (
  <section id="projects" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
    <div className="mx-auto max-w-7xl">
      <div className="mb-12 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Projects</p>
        <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Real beginner-friendly projects with clean UI and practical backends.</h2>
      </div>
      <div className="grid gap-8 xl:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: 'easeOut', delay: index * 0.08 }}
            className="rounded-[32px] border border-white/10 bg-[color:var(--surface)]/95 p-7 shadow-glass backdrop-blur-xl"
          >
            <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-5 shadow-inner">
              <div className="h-40 overflow-hidden rounded-[24px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
                {project.image && (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                )}
              </div>
              <div className="mt-5 space-y-2">
                <p className="text-sm uppercase tracking-[0.32em] text-sky-300/80">{project.subtitle}</p>
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              </div>
            </div>
            <div className="mt-6 space-y-5">
              <p className="text-sm leading-7 text-slate-300">{project.summary}</p>
              <div className="grid gap-3">
                {project.features.slice(0, 3).map((feature) => (
                  <div key={feature} className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-300 transition hover:-translate-y-1">
                    {feature}
                  </div>
                ))}
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 text-sm text-slate-300">
                <p className="text-sm uppercase tracking-[0.32em] text-slate-400">What I built</p>
                <ul className="mt-4 space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.demo !== '#' && (
                <a
                  href={project.demo}
                  className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                >
                  Demo
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {project.code !== '#' && (
                <a
                  href={project.code}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-sky-300 hover:text-sky-300"
                >
                  Code
                  <Github className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
