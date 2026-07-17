"use client";

import { motion } from "framer-motion";

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

export const MotionDiv = motion.div;
export const MotionH1 = motion.h1;
export const MotionSection = motion.section;
