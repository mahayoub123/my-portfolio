import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { useLanguage } from "../context/LanguageContext";

const Projects = () => {
  const { t } = useLanguage();
  const content = t.sections.projects;

  return (
    <section
      id="projects"
      className="bg-[var(--bg-primary)] px-6 py-24 text-[var(--text-primary)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
