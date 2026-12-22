import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  const quickLinks = [
    { name: t.nav.home, href: "#home" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.skills, href: "#skills" },
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.contact, href: "#contact" },
  ];

  return (
    <motion.footer initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)] px-6 py-12 transition-colors duration-300">
      <motion.div variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }} initial={reduce ? false : "hidden"} whileInView={reduce ? undefined : "visible"} viewport={{ once: true }} className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          <a
            href="#home"
            className="text-2xl font-extrabold text-[var(--text-primary)]"
          >
            Mahmoud<span className="text-indigo-600">.</span>
          </a>

          <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--text-secondary)]">
            {t.footer.description}
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-[var(--text-secondary)] transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Social Links */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          <p className="text-sm leading-7 text-[var(--text-secondary)]">
            {t.footer.description}
          </p>
        </motion.div>
      </motion.div>

      {/* Copyright */}
      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-[var(--border-color)] pt-6 text-center sm:flex-row">
        <p className="text-sm text-[var(--text-secondary)]">
          © {new Date().getFullYear()} Mahmoud Ayoub. {t.footer.rights}
        </p>
        <a
          href="https://github.com/mahayoub123"
          className="text-sm text-[var(--text-secondary)] hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          Github
        </a>
      </div>
    </motion.footer>
  );
};

export default Footer;
