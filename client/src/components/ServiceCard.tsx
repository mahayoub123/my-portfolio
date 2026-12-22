import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

const ServiceCard = ({ title, description, icon: Icon }: ServiceCardProps) => {
  const reduce = useReducedMotion();
  return (
    <motion.article whileHover={reduce ? undefined : { y: -8, scale: 1.02 }} transition={{ duration: 0.25 }} className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500 hover:shadow-xl">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
        <Icon size={28} />
      </div>

      <h3 className="mb-3 text-xl font-bold text-[var(--text-primary)]">
        {title}
      </h3>

      <p className="leading-7 text-[var(--text-secondary)]">{description}</p>
    </motion.article>
  );
};

export default ServiceCard;
