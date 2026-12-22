import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { useLanguage } from "../context/LanguageContext";
import { Reveal, RevealItem, Stagger } from "../components/Reveal";

const Projects = () => {
  const { t } = useLanguage();
  const content = t.sections.projects;

  return (
    <section
      id="projects"
      className="bg-[var(--bg-primary)] px-6 py-24 text-[var(--text-primary)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionTitle
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
        </Reveal>

        <Stagger className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((project) => (
            <RevealItem key={project.image}>
              <ProjectCard project={project} />
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default Projects;
