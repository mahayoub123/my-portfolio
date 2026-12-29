import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";

const revealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
}

export const Reveal = ({
  children,
  className,
  delay = 0,
  direction = "up",
}: RevealProps) => {
  const reduce = useReducedMotion();

  const hidden = {
    opacity: 0,
    y: direction === "up" ? 32 : 0,
    x: direction === "left" ? -36 : direction === "right" ? 36 : 0,
    scale: direction === "scale" ? 0.94 : 1,
  };

  return (
    <motion.div
      className={className}
      initial={reduce ? false : hidden}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: "some",
      }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              duration: 0.65,
              delay,
              ease: [0.22, 1, 0.36, 1],
            }
      }
    >
      {children}
    </motion.div>
  );
};

export const Stagger = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={staggerVariants}
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "visible"}
      viewport={{
        once: true,
        amount: "some",
      }}
    >
      {children}
    </motion.div>
  );
};

export const RevealItem = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={reduce ? undefined : revealVariants}
      whileHover={
        reduce
          ? undefined
          : {
              y: -6,
              transition: { duration: 0.2 },
            }
      }
    >
      {children}
    </motion.div>
  );
};
