import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";

interface SocialLinksProps {
  github?: string;
  linkedin?: string;
  email?: string;
}

const SocialLinks = ({ github, linkedin, email }: SocialLinksProps) => {
  const reduce = useReducedMotion();
  const linkClass =
    "flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-color)] text-sm font-bold text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-500";

  return (
    <motion.div initial={reduce ? false : "hidden"} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }} className="flex items-center gap-3">
      {github && (
        <motion.a initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} whileHover={reduce ? undefined : { y: -5, rotate: -4, scale: 1.08 }} whileTap={reduce ? undefined : { scale: 0.94 }}
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={linkClass}
        >
          GH
        </motion.a>
      )}

      {linkedin && (
        <motion.a initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }} whileHover={reduce ? undefined : { y: -5, rotate: 4, scale: 1.08 }} whileTap={reduce ? undefined : { scale: 0.94 }}
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={linkClass}
        >
          in
        </motion.a>
      )}

      {email && (
        <motion.a initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }} whileHover={reduce ? undefined : { y: -5, scale: 1.08 }} whileTap={reduce ? undefined : { scale: 0.94 }} href={`mailto:${email}`} aria-label="Email" className={linkClass}>
          <Mail size={19} />
        </motion.a>
      )}
    </motion.div>
  );
};

export default SocialLinks;
