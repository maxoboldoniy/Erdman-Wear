import { type Transition, type Variants } from "framer-motion";

const smooth: Transition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1]
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: smooth }
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: smooth }
};

export const staggerContainer = (delayChildren = 0.08): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: delayChildren,
      delayChildren: 0.02
    }
  }
});

export const imageHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.04,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};