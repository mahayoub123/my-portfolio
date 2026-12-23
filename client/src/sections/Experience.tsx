import SectionTitle from "../components/SectionTitle";
import { useLanguage } from "../context/LanguageContext";
import { Reveal, RevealItem, Stagger } from "../components/Reveal";

const Experience = () => {
  const { t } = useLanguage();
  const content = t.sections.experience;

  return (
    <section
      id="experience"
      className="bg-[var(--bg-secondary)] px-6 py-24 text-[var(--text-primary)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionTitle
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Education */}
          <div>
            <Reveal>
              <h3 className="mb-6 text-2xl font-bold">{content.education}</h3>
            </Reveal>

            <Stagger className="space-y-5">
              {content.degrees.map((degree) => (
                <RevealItem key={degree.university}>
                  <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-6 transition-all duration-300 hover:border-indigo-500/60 hover:shadow-xl hover:shadow-indigo-500/5">
                    <h4 className="mb-2 text-lg font-bold">{degree.title}</h4>

                    <p className="mb-3 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                      {degree.university}
                    </p>

                    <p className="text-sm leading-7 text-[var(--text-secondary)]">
                      {degree.description}
                    </p>
                  </article>
                </RevealItem>
              ))}
            </Stagger>
          </div>

          {/* Practical Experience */}
          <div>
            <Reveal>
              <h3 className="mb-6 text-2xl font-bold">{content.projects}</h3>
            </Reveal>

            <Reveal direction="right">
              <div className="h-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-6 transition-all duration-300 hover:border-indigo-500/60 hover:shadow-xl hover:shadow-indigo-500/5">
                <p className="leading-8 text-[var(--text-secondary)]">
                  {content.practical}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
