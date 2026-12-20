import { ArrowDown, Mail } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import SocialLinks from "../components/SocialLinks";

const Hero = () => {
  const { t } = useLanguage();
  const content = t.sections.hero;

  return (
    <section
      id="home"
      className="flex min-h-screen items-center bg-[var(--bg-primary)] px-6 pb-20 pt-28 text-[var(--text-primary)] transition-colors duration-300"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="mb-5 inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            {content.greeting}
          </span>

          <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            {content.name}
          </h1>

          <h2 className="mb-6 text-2xl font-bold text-indigo-600 dark:text-indigo-400 sm:text-3xl">
            {content.role}
          </h2>

          <p className="mb-8 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
            {content.description}
          </p>

          <div className="mb-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500"
            >
              {content.viewProjects}
              <ArrowDown size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] px-6 py-3 font-semibold text-[var(--text-primary)] transition hover:border-indigo-500"
            >
              {content.contactMe}
              <Mail size={18} />
            </a>
          </div>

          <SocialLinks />
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="flex h-64 w-64 items-center justify-center rounded-[2rem] border border-indigo-500/30 bg-indigo-500/10 text-7xl font-extrabold text-indigo-600 shadow-2xl shadow-indigo-500/10 dark:text-indigo-400 sm:h-80 sm:w-80 sm:text-8xl">
            MA
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
