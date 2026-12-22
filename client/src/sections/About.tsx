import { motion, useReducedMotion } from "framer-motion";

import SectionTitle from "../components/SectionTitle";
import { useLanguage } from "../context/LanguageContext";

import {
  scrollRevealVariants,
  staggerContainerVariants,
  cardVariants,
} from "../animations/variants";

const About = () => {
  const { t } = useLanguage();
  const content = t.sections.about;
  const shouldReduceMotion = useReducedMotion();

  const motionProps = shouldReduceMotion
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.2 },
      };

  return (
    <section
      id="about"
      className="bg-[var(--bg-secondary)] px-6 py-24 text-[var(--text-primary)] transition-colors duration-300"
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

        <div className="grid gap-8 lg:grid-cols-2">
          {/* About Paragraphs */}
          <motion.div
            {...motionProps}
            variants={staggerContainerVariants}
            className="space-y-5 text-base leading-8 text-[var(--text-secondary)]"
          >
            {[content.paragraph1, content.paragraph2, content.paragraph3].map(
              (paragraph, index) => (
                <motion.p
                  key={index}
                  variants={
                    shouldReduceMotion ? undefined : scrollRevealVariants
                  }
                  className="transition-colors duration-300"
                >
                  {paragraph}
                </motion.p>
              ),
            )}
          </motion.div>

          {/* Education Cards */}
          <motion.div
            {...motionProps}
            variants={staggerContainerVariants}
            className="grid gap-5 sm:grid-cols-2"
          >
            <motion.div
              variants={shouldReduceMotion ? undefined : cardVariants}
              whileHover={
                shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }
              }
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-6 shadow-sm transition-colors duration-300 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/5"
            >
              <span className="mb-4 block text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                {content.informationSystemEngineering}
              </span>

              <h3 className="mb-2 text-xl font-bold">
                {content.informationSystemEngineering}
              </h3>

              <p className="text-sm leading-6 text-[var(--text-secondary)]">
                {content.syrianVirtualUniversity}
              </p>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : cardVariants}
              whileHover={
                shouldReduceMotion ? undefined : { y: -8, scale: 1.02 }
              }
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-6 shadow-sm transition-colors duration-300 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/5"
            >
              <span className="mb-4 block text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                {content.businessAdministration}
              </span>

              <h3 className="mb-2 text-xl font-bold">
                {content.businessAdministration}
              </h3>

              <p className="text-sm leading-6 text-[var(--text-secondary)]">
                {content.tartousUniversity}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
