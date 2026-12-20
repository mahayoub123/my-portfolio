import { Heart } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { name: t.nav.home, href: "#home" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.skills, href: "#skills" },
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)] px-6 py-12 transition-colors duration-300">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand */}
        <div>
          <a
            href="#home"
            className="text-2xl font-extrabold text-[var(--text-primary)]"
          >
            Mahmoud<span className="text-indigo-600">.</span>
          </a>

          <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--text-secondary)]">
            {t.footer.description}
          </p>
        </div>

        {/* Quick Links */}
        <div>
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
        </div>

        {/* Social Links */}
        <div>
          <p className="text-sm leading-7 text-[var(--text-secondary)]">
            {t.footer.description}
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-[var(--border-color)] pt-6 text-center sm:flex-row">
        <p className="text-sm text-[var(--text-secondary)]">
          © {new Date().getFullYear()} Mahmoud Ayoub. {t.footer.rights}
        </p>

        <p className="flex items-center gap-1 text-sm text-[var(--text-secondary)]">
          {t.footer.madeWith}
          <Heart size={15} className="fill-red-500 text-red-500" />
        </p>
      </div>
    </footer>
  );
};

export default Footer;
