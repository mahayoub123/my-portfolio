import { motion, useReducedMotion } from "framer-motion";

interface SkillCardProps {
  name: string;
  category: string;
  description?: string;
}

const SkillCard = ({ name, category, description }: SkillCardProps) => {
  const reduce = useReducedMotion();
  return (
    <motion.div whileHover={reduce ? undefined : { y: -6, scale: 1.02 }} transition={{ duration: 0.2 }} className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:shadow-lg">
      <span className="mb-3 inline-block rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
        {category}
      </span>

      <h3 className="text-lg font-bold text-[var(--text-primary)]">{name}</h3>

      {description && (
        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SkillCard;
