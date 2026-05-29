import { motion } from 'framer-motion';
import { education } from '../lib/data';

export const ResumeEducation = () => (
  <section id="resume" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
    <div className="absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(circle_at_bottom,_rgba(99,102,241,0.16),_transparent_50%)]" />
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="rounded-2xl border border-white/10 bg-slate-950/80 p-8 shadow-glass backdrop-blur-xl"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Resume & Education</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Computer science education with practical project experience.</h2>
          <p className="mt-6 text-base leading-7 text-slate-300">
            {education.summary}
          </p>
          <div className="mt-10 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Current Degree</p>
              <p className="mt-2 text-lg font-semibold text-white">{education.degree}</p>
              <p className="mt-1 text-sm text-slate-400">{education.school}</p>
              <p className="mt-1 text-sm text-slate-400">{education.date}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Current Score</p>
              <p className="mt-2 text-lg font-semibold text-white">CGPA: {education.cgpa}</p>
              <p className="mt-1 text-sm text-slate-400">As listed in resume</p>
            </div>
          </div>
          <a
            href="/Saurabh_Mishra_Resume.pdf"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-sky-300"
          >
            Download Resume
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: 'easeOut', delay: 0.1 }}
          className="grid gap-6"
        >
          {education.history.map((item) => (
            <div key={`${item.degree}-${item.date}`} className="rounded-2xl border border-white/10 bg-slate-950/85 p-8 shadow-glass backdrop-blur-xl">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{item.degree}</h3>
                  <p className="mt-3 text-slate-300 leading-7">{item.school}</p>
                </div>
                <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-300">
                  {item.date}
                </span>
              </div>
              <p className="mt-5 text-sm font-semibold text-sky-300">{item.result}</p>
            </div>
          ))}
          <div className="rounded-2xl border border-white/10 bg-slate-950/85 p-8 shadow-glass backdrop-blur-xl">
            <h3 className="text-xl font-semibold text-white">Coursework Focus</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Data Structures', 'Algorithms', 'DBMS', 'Operating Systems', 'OOPs', 'Web Development'].map((skill) => (
                <span key={skill} className="rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm text-slate-300">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
