"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SectionHeaderProps {
  /** Short gold kicker shown above the title, e.g. "Stay". */
  eyebrow: string;
  /** Section title. Wrap a word in <em> for serif italic emphasis. */
  title: ReactNode;
  subtitle?: ReactNode;
  /** Optional link or control aligned to the right on large screens (left-aligned headers only). */
  action?: ReactNode;
  align?: "left" | "center";
  /** Tailwind margin-bottom classes for the header block. */
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
  align = "left",
  className = "mb-10 lg:mb-14",
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-6 ${
        centered
          ? "items-center text-center"
          : "lg:flex-row lg:items-end lg:justify-between"
      } ${className}`}
    >
      <div className={centered ? "max-w-3xl" : "max-w-2xl"}>
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EXPO_OUT }}
          className="eyebrow mb-4"
        >
          {eyebrow}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.04, ease: EXPO_OUT }}
          className="section-h2 m-0"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EXPO_OUT }}
            className={`section-p mt-4 mb-0 ${centered ? "mx-auto max-w-xl" : ""}`}
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {action && !centered && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: EXPO_OUT }}
          className="flex shrink-0 flex-col items-start lg:items-end"
        >
          {action}
        </motion.div>
      )}
    </div>
  );
}
