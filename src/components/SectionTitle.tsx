import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

export const SectionTitle = ({ title, subtitle }: SectionTitleProps) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.7, ease: 'easeOut' }}
    className="max-w-2xl"
  >
    <p className="text-xs uppercase tracking-[0.3em] text-sky-300/80">{subtitle}</p>
    <h2 className="mt-3 text-4xl font-semibold text-white md:text-5xl lg:text-6xl">{title}</h2>
  </motion.div>
);
