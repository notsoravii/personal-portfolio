"use client";

import { motion, MotionConfig, type Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const once = { once: true, margin: "0px 0px -60px" };

const list: Variants = { show: { transition: { staggerChildren: 0.06 } } };
export const item: Variants = {
  hide: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

// "user" drops the movement, and keeps the fade, for people who ask for less motion.
export function Motion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div data-reveal variants={item} initial="hide" whileInView="show" viewport={once}>
      {children}
    </motion.div>
  );
}

export function List({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <motion.ul className={className} variants={list} initial="hide" whileInView="show" viewport={once}>
      {children}
    </motion.ul>
  );
}

export function Item({ children }: { children: React.ReactNode }) {
  return <motion.li data-reveal variants={item}>{children}</motion.li>;
}
