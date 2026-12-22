import { motion, useReducedMotion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();
  const reduce = useReducedMotion();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "de" : "en");
  };

  return (
    <motion.button
      whileHover={reduce ? undefined : { y: -2, scale: 1.04 }}
      whileTap={reduce ? undefined : { scale: 0.95 }}
      type="button"
      onClick={toggleLanguage}
      aria-label="Change language"
      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-color)] px-3 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:border-indigo-500"
    >
      <Languages size={18} />
      {language.toUpperCase()}
    </motion.button>
  );
};

export default LanguageToggle;
