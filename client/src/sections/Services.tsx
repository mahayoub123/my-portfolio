import { Code2, Layout, Server, Smartphone } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ServiceCard from "../components/ServiceCard";
import { useLanguage } from "../context/LanguageContext";
import { Reveal, RevealItem, Stagger } from "../components/Reveal";

const icons = [Code2, Server, Smartphone, Layout];

const Services = () => {
  const { t } = useLanguage();
  const content = t.sections.services;

  return (
    <section
      id="services"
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

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((service, index) => {
            const Icon = icons[index % icons.length];

            return (
              <RevealItem key={index}>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  icon={Icon}
                />
              </RevealItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
};

export default Services;
