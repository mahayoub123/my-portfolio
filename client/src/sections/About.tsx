import SectionTitle from "../components/SectionTitle";
import { useLanguage } from "../context/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  const content = t.sections.about;

  return (
    <section
      id="about"
      className="bg-[var(--bg-secondary)] px-6 py-24 text-[var(--text-primary)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-5 text-base leading-8 text-[var(--text-secondary)]">
            <p>{content.paragraph1}</p>
            <p>{content.paragraph2}</p>
            <p>{content.paragraph3}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-6">
              <span className="mb-4 block text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                {content.paragraph1}
              </span>

              <h3 className="mb-2 text-xl font-bold">
                Information Engineering
              </h3>

              <p className="text-sm leading-6 text-[var(--text-secondary)]">
                Syrian Virtual University
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-6">
              <span className="mb-4 block text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                {content.paragraph1}
              </span>

              <h3 className="mb-2 text-xl font-bold">
                Business Administration
              </h3>

              <p className="text-sm leading-6 text-[var(--text-secondary)]">
                Tartous University
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
