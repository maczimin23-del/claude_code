import type { Variants } from "motion/react";

/** Контейнер списка карточек — дети появляются по очереди, а не все разом. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

/** Одна карточка внутри staggerContainer — лёгкое всплытие снизу с затуханием. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
};
