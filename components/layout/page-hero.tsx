"use client";

import { motion } from "framer-motion";

export function PageHero({
  badge,
  title,
  subtitle,
}: {
  badge?: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative overflow-hidden section-padding pb-12 pt-32 lg:pt-40">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          {badge && (
            <span className="mb-6 inline-block rounded-full border border-neon-cyan/30 bg-neon-cyan/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-neon-cyan">
              {badge}
            </span>
          )}
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="neon-text">{title}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60 sm:text-xl">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
