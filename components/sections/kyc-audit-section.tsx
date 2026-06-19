"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { audits } from "@/lib/site-config";

const statusColor = {
  Verified: "text-green-400 bg-green-400/10 border-green-400/30",
  "In Progress": "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  Scheduled: "text-white/50 bg-white/5 border-white/20",
};

export function KYCAuditSection() {
  return (
    <section id="security" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Trust & Compliance"
          title="KYC & Audit"
          description="Security and transparency are foundational. We work with independent firms to audit contracts and verify team identity."
        />

        <StaggerContainer className="grid gap-6 md:grid-cols-3">
          {audits.map((audit) => (
            <StaggerItem key={audit.name}>
              <div className="glass-panel-hover h-full p-6 lg:p-8">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-lg bg-neon-cyan/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-neon-cyan">
                    {audit.badge}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-0.5 text-xs font-medium ${statusColor[audit.status as keyof typeof statusColor]}`}
                  >
                    {audit.status}
                  </span>
                </div>
                <h3 className="font-display font-semibold">{audit.name}</h3>
                <p className="mt-3 text-sm text-white/55">{audit.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="mt-8">
          <div className="glass-panel mx-auto max-w-2xl p-6 text-center text-sm text-white/50">
            Audit reports and KYC certificates will be published here upon
            completion. Never trust unaudited contracts — always verify on
            BSCScan.
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
