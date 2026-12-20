import SectionTitle from "../components/SectionTitle";
import { useLanguage } from "../context/LanguageContext";

const Experience = () => {
  const { t } = useLanguage();
  const content = t.sections.experience;

  return (
    <section
      id="experience"
      className="bg-[var(--bg-secondary)] px-6 py-24 text-[var(--text-primary)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 text-2xl font-bold">{content.education}</h3>

            <div className="space-y-5">
              {content.degrees.map((degree) => (
                <article
                  key={degree.title}
                  className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-6"
                >
                  <h4 className="mb-2 text-lg font-bold">{degree.title}</h4>

                  <p className="mb-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {degree.description}
                  </p>

                  <p className="text-sm leading-7 text-[var(--text-secondary)]">
                    {degree.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-2xl font-bold">{content.projects}</h3>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-6">
              <p className="leading-8 text-[var(--text-secondary)]">
                {content.projects}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
