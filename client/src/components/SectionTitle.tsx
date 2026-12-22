import { motion, useReducedMotion } from "framer-motion";

interface SectionTitleProps { eyebrow: string; title: string; description?: string; }
const SectionTitle = ({ eyebrow, title, description }: SectionTitleProps) => {
  const reduce = useReducedMotion();
  return (
    <div className="mb-12 max-w-3xl">
      <motion.span initial={reduce ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">{eyebrow}</motion.span>
      <motion.h2 initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.08 }} className="mb-5 text-3xl font-bold tracking-tight text-[var(--text-primary)] transition-colors duration-300 sm:text-4xl lg:text-5xl">{title}</motion.h2>
      {description && <motion.p initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.18 }} className="max-w-2xl text-base leading-8 text-[var(--text-secondary)] transition-colors duration-300 sm:text-lg">{description}</motion.p>}
    </div>
  );
};
export default SectionTitle;
