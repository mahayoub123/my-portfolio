import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import SocialLinks from "../components/SocialLinks";

import {
  heroContainerVariants,
  fadeUpVariants,
  logoVariants,
} from "../animations/variants";

const Hero = () => {
  const { t } = useLanguage();
  const content = t.sections.hero;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="flex min-h-screen items-center bg-[var(--bg-primary)] px-6 pb-20 pt-28 text-[var(--text-primary)] transition-colors duration-300"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* Hero Content */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={heroContainerVariants}
        >
          {/* Greeting */}
          <motion.span
            variants={shouldReduceMotion ? undefined : fadeUpVariants}
            className="mb-5 inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400"
          >
            {content.greeting}
          </motion.span>

          {/* Name */}
          <motion.h1
            variants={shouldReduceMotion ? undefined : fadeUpVariants}
            className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          >
            {content.name}
          </motion.h1>

          {/* Role */}
          <motion.h2
            variants={shouldReduceMotion ? undefined : fadeUpVariants}
            className="mb-6 text-2xl font-bold text-indigo-600 dark:text-indigo-400 sm:text-3xl"
          >
            {content.role}
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={shouldReduceMotion ? undefined : fadeUpVariants}
            className="mb-8 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]"
          >
            {content.description}
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeUpVariants}
            className="mb-8 flex flex-wrap gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={
                shouldReduceMotion ? undefined : { y: -5, scale: 1.03 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-500"
            >
              {content.viewProjects}
              <ArrowDown size={18} />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={
                shouldReduceMotion ? undefined : { y: -5, scale: 1.03 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] px-6 py-3 font-semibold text-[var(--text-primary)] transition hover:border-indigo-500"
            >
              {content.contactMe}
              <Mail size={18} />
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeUpVariants}
          >
            <SocialLinks />
          </motion.div>
        </motion.div>

        {/* Animated Logo */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={shouldReduceMotion ? undefined : logoVariants}
          className="flex justify-center lg:justify-end"
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [0, -15, 0],
                    rotate: [0, 2, 0, -2, 0],
                  }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-64 w-64 items-center justify-center rounded-[2rem] border border-indigo-500/30 bg-indigo-500/10 text-7xl font-extrabold text-indigo-600 shadow-2xl shadow-indigo-500/10 dark:text-indigo-400 sm:h-80 sm:w-80 sm:text-8xl"
          >
            {/* Decorative Glow */}
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-br from-indigo-500/10 to-transparent" />

            <span className="relative z-10">MA</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
