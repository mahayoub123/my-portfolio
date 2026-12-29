import { motion, useReducedMotion } from "framer-motion";

import SectionTitle from "../components/SectionTitle";
import SkillCard from "../components/SkillCard";
import { useLanguage } from "../context/LanguageContext";

import {
  scrollRevealVariants,
  staggerContainerVariants,
  cardVariants,
} from "../animations/variants";

const Skills = () => {
  const { t } = useLanguage();
  const content = t.sections.skills;
  const shouldReduceMotion = useReducedMotion();

  const skills = [
    {
      name: "HTML",
      category: content.categories.frontend,
    },
    {
      name: "CSS",
      category: content.categories.frontend,
    },
    {
      name: "JavaScript",
      category: content.categories.programming,
    },
    {
      name: "TypeScript",
      category: content.categories.programming,
    },
    {
      name: "React.js",
      category: content.categories.frontend,
    },
    {
      name: "Tailwind CSS",
      category: content.categories.frontend,
    },
    {
      name: "Node.js",
      category: content.categories.backend,
    },
    {
      name: "Express.js",
      category: content.categories.backend,
    },
    {
      name: "Python",
      category: content.categories.programming,
    },
    {
      name: "Django",
      category: content.categories.backend,
    },
    {
      name: "MongoDB",
      category: content.categories.backend,
    },
    {
      name: "Next.js-Client Side",
      category: content.categories.frontend,
    },
    {
      name: "Next.js-Server Side",
      category: content.categories.backend,
    },
  ];

  const motionProps = shouldReduceMotion
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.15 },
      };

  return (
    <section
      id="skills"
      className="bg-[var(--bg-primary)] px-6 py-24 text-[var(--text-primary)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Title */}
        <motion.div {...motionProps} variants={scrollRevealVariants}>
          <SectionTitle
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          {...motionProps}
          variants={staggerContainerVariants}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={shouldReduceMotion ? undefined : cardVariants}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -7,
                      scale: 1.03,
                    }
              }
              transition={{ duration: 0.25 }}
            >
              <SkillCard name={skill.name} category={skill.category} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
