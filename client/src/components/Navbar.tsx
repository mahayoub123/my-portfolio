import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "../context/LanguageContext";

import {
  navbarVariants,
  navContainerVariants,
  navItemVariants,
} from "../animations/variants";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const navLinks = [
    { name: t.nav.home, href: "#home" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.skills, href: "#skills" },
    { name: t.nav.services, href: "#services" },
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.experience, href: "#experience" },
    { name: t.nav.contact, href: "#contact" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  const animation = shouldReduceMotion
    ? {}
    : {
        initial: "hidden",
        animate: "visible",
        variants: navbarVariants,
      };

  return (
    <motion.header
      {...animation}
      className="fixed left-0 top-0 z-50 w-full border-b border-[var(--border-color)] bg-[var(--bg-primary)]/90 backdrop-blur-lg transition-colors duration-300"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={closeMenu}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]"
        >
          Mahmoud Ayoub
          <span className="text-indigo-600">.</span>
        </motion.a>

        {/* Desktop Navigation */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={navContainerVariants}
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              variants={shouldReduceMotion ? undefined : navItemVariants}
              whileHover={
                shouldReduceMotion ? undefined : { y: -3, color: "#6366f1" }
              }
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
        </motion.div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />

          <motion.button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
            className="rounded-lg p-2 text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)] lg:hidden"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
            className="overflow-hidden border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-6 py-5 lg:hidden"
          >
            <motion.div
              initial={shouldReduceMotion ? false : "hidden"}
              animate="visible"
              variants={navContainerVariants}
              className="mx-auto flex max-w-7xl flex-col gap-4"
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  variants={shouldReduceMotion ? undefined : navItemVariants}
                  className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {link.name}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
