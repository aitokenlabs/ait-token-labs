"use client";

import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { roadmapPhases } from "@/lib/site-config";
import Link from "next/link";

const statusStyles = {
  completed: "border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan",
  active: "border-neon-purple/50 bg-neon-purple/15 text-neon-purple",
  upcoming: "border-white/15 bg-white/5 text-white/50",
};

const statusLabels = {
  completed: "Completed",
  active: "In Progress",
  upcoming: "Upcoming",
};

export function RoadmapSection({
  compact = false,
  showLink = true,
}: {
  compact?: boolean;
  showLink?: boolean;
}) {
  return (
    <section id="roadmap" className="section-padding bg-void-50/50">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Roadmap"
          title="Development Timeline"
          description="A clear, phased roadmap delivering real utility from token launch to global AI ecosystem expansion."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-0 left-6 top-0 hidden w-px bg-gradient-to-b from-neon-cyan via-neon-purple to-transparent md:block" />

          {roadmapPhases.map((phase, i) => (
            <FadeIn key={phase.phase} delay={i * 0.08}>
              <div className="relative mb-6 md:mb-8 md:pl-16">
                <div className="absolute left-4 top-8 hidden h-4 w-4 rounded-full border-2 border-neon-cyan bg-void shadow-neon md:block" />
                <div className="glass-panel-hover p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-sm font-bold text-neon-cyan">
                      {phase.phase}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-0.5 text-xs font-medium ${statusStyles[phase.status]}`}
                    >
                      {statusLabels[phase.status]}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold sm:text-2xl">
                    {phase.title}
                  </h3>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                    {phase.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-white/60"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {!compact && showLink && (
          <FadeIn className="mt-8 text-center">
            <Link href="/roadmap" className="btn-secondary">
              View Full Roadmap
            </Link>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
