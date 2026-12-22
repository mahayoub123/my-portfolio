import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const ThemeToggle = () => {
  const reduce = useReducedMotion();
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return (
    <motion.button
      whileHover={reduce ? undefined : { rotate: 12, scale: 1.08 }}
      whileTap={reduce ? undefined : { scale: 0.9 }}
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="rounded-full border border-slate-300 p-2 transition-colors duration-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
    >
      {theme === "dark" ? (
        <motion.span key="sun" initial={reduce ? false : { rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}><Sun size={20} className="text-yellow-400" /></motion.span>
      ) : (
        <motion.span key="moon" initial={reduce ? false : { rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}><Moon size={20} className="text-slate-700" /></motion.span>
      )}
    </motion.button>
  );
};

export default ThemeToggle;
