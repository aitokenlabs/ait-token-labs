"use client";

import { StaggerContainer, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { investors } from "@/lib/site-config";

export function InvestorsSection() {
  return (
    <section id="investors" className="section-padding bg-void-50/50">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Backed By"
          title="Investors & Partners"
          description="Supported by leading blockchain and AI-focused funds committed to building the future of decentralized intelligence."
        />

        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {investors.map((investor) => (
            <StaggerItem key={investor.name}>
              <div className="glass-panel-hover flex h-full flex-col items-center justify-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 font-display text-2xl font-bold text-neon-cyan">
                  {investor.name.charAt(0)}
                </div>
                <h3 className="font-display text-sm font-semibold sm:text-base">
                  {investor.name}
                </h3>
                <p className="mt-1 text-xs text-neon-cyan/80">{investor.type}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
