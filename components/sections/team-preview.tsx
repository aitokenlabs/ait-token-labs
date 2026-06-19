"use client";

import { StaggerContainer, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { teamMembers } from "@/lib/site-config";
import Link from "next/link";

export function TeamPreviewSection({
  showHeading = true,
  showLink = true,
}: {
  showHeading?: boolean;
  showLink?: boolean;
}) {
  return (
    <section id="team" className="section-padding bg-void-50/50">
      <div className="container-custom">
        {showHeading && (
          <SectionHeading
            eyebrow="Team"
            title="Meet the Builders"
            description="World-class AI researchers, BSC engineers, and ecosystem leaders driving AIT Token Labs forward."
          />
        )}

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.slice(0, 6).map((member) => (
            <StaggerItem key={member.name}>
              <div className="glass-panel-hover group h-full p-6 text-center lg:p-8">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 font-display text-2xl font-bold transition-transform duration-500 group-hover:scale-110">
                  {member.initials}
                </div>
                <h3 className="font-display font-semibold">{member.name}</h3>
                <p className="mt-1 text-sm text-neon-cyan">{member.role}</p>
                <p className="mt-3 text-sm text-white/50">{member.bio}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {showLink && (
          <div className="mt-10 text-center">
            <Link href="/team" className="btn-secondary">
              View Full Team
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
