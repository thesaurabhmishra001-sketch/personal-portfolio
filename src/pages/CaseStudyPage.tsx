import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../lib/data';
import { ArrowLeft } from 'lucide-react';

export const CaseStudyPage = () => {
  const { projectId } = useParams();
  const project = useMemo(() => projects.find((item) => item.id === projectId), [projectId]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[color:var(--bg)] px-6 py-24 text-[color:var(--text)]">
        <div className="mx-auto max-w-3xl rounded-2xl border border-surface bg-[color:var(--surface)]/95 p-10 shadow-glass backdrop-blur-xl">
          <p className="text-2xl font-semibold text-[color:var(--text)]">Project not found</p>
          <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-5 py-3 text-sky-300 transition hover:bg-sky-400/20">
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[color:var(--bg)] pb-20 text-[color:var(--text)]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:px-16">
        <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-surface bg-[color:var(--surface)]/90 px-4 py-2 text-sm text-[color:var(--text)] transition hover:border-sky-300 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </Link>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mt-10 rounded-2xl border border-surface bg-[color:var(--surface)]/95 p-10 shadow-glass backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_0.6fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Case Study</p>
              <h1 className="mt-4 text-5xl font-semibold text-[color:var(--text)] sm:text-6xl">{project.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{project.summary}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-surface bg-[color:var(--surface-strong)]/80 px-4 py-2 text-sm uppercase tracking-[0.24em] text-[color:var(--text)]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-surface bg-[color:var(--surface-strong)]/90 p-6 shadow-inner">
              <p className="text-sm uppercase tracking-[0.3em] text-muted">Engineering Focus</p>
              <div className="mt-6 space-y-4 text-[color:var(--text)]">
                {project.highlights.map((item) => (
                  <p key={item}>• {item}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <article className="rounded-xl border border-surface bg-[color:var(--surface-strong)]/90 p-8 shadow-inner">
              <h2 className="text-2xl font-semibold text-[color:var(--text)]">Problem Statement</h2>
              <p className="mt-4 text-[color:var(--text)] leading-7">
                The project needed a polished expense management app with secure authentication, budget tracking, and efficient data display for everyday use.
              </p>
            </article>
            <article className="rounded-xl border border-surface bg-[color:var(--surface-strong)]/90 p-8 shadow-inner">
              <h2 className="text-2xl font-semibold text-[color:var(--text)]">Planning Process</h2>
              <p className="mt-4 text-[color:var(--text)] leading-7">
                I defined clear architecture boundaries, mapped API flows, designed component ecosystems, and prioritized performance for every interaction.
              </p>
            </article>
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <article className="rounded-xl border border-surface bg-[color:var(--surface-strong)]/90 p-8 shadow-inner">
              <h2 className="text-2xl font-semibold text-[color:var(--text)]">Backend Architecture</h2>
              <p className="mt-4 text-[color:var(--text)] leading-7">
                The backend was built as a secure REST API layer with optimized routes, caching strategies, and JWT-based authentication for robust user sessions.
              </p>
            </article>
            <article className="rounded-xl border border-surface bg-[color:var(--surface-strong)]/90 p-8 shadow-inner">
              <h2 className="text-2xl font-semibold text-[color:var(--text)]">Database Design</h2>
              <p className="mt-4 text-[color:var(--text)] leading-7">
                Data models were designed to support expense tracking, budget categories, and analytics while maintaining low-latency reads for dashboards.
              </p>
            </article>
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <article className="rounded-xl border border-surface bg-[color:var(--surface-strong)]/90 p-8 shadow-inner">
              <h2 className="text-2xl font-semibold text-[color:var(--text)]">Challenges Faced</h2>
              <p className="mt-4 text-[color:var(--text)] leading-7">
                Balancing real-time chart updates with API efficiency required thoughtful data aggregation and client-side rendering strategies.
              </p>
            </article>
            <article className="rounded-xl border border-surface bg-[color:var(--surface-strong)]/90 p-8 shadow-inner">
              <h2 className="text-2xl font-semibold text-[color:var(--text)]">Lessons Learned</h2>
              <p className="mt-4 text-[color:var(--text)] leading-7">
                The final build reinforced the value of performance-first design, secure API contracts, and interfaces that feel intentionally fast.
              </p>
            </article>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
