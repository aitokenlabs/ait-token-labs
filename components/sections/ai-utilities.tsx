"use client";

import { GlowCard, StaggerContainer, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { aiUtilities } from "@/lib/site-config";

export function AIUtilitiesSection() {
  return (
    <section id="utilities" className="section-padding bg-void-50/50">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Ecosystem"
          title="AI Utilities"
          description="A complete suite of AI × blockchain tools built natively on BNB Smart Chain — designed for developers, traders, and enterprises."
        />

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aiUtilities.map((utility, i) => (
            <StaggerItem key={utility.title}>
              <GlowCard>
                <div
                  className={`glass-panel-hover h-full p-6 lg:p-8 ${i === 0 ? "lg:col-span-1 neon-border" : ""}`}
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 text-2xl">
                    {utility.icon}
                  </div>
                  <h3 className="font-display text-lg font-semibold sm:text-xl">
                    {utility.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">
                    {utility.description}
                  </p>
                </div>
              </GlowCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
