"use client";

import { PieChart } from "@/components/ui/pie-chart";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { tokenomicsAllocation, siteConfig } from "@/lib/site-config";
import Link from "next/link";

export function TokenomicsSection({ compact = false }: { compact?: boolean }) {
  return (
    <section id="tokenomics" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Tokenomics"
          title="Transparent Allocation"
          description={`Fixed total supply of ${siteConfig.token.totalSupply} ${siteConfig.token.symbol} tokens with a sustainable distribution model.`}
        />

        <FadeIn>
          <div className="glass-premium p-6 sm:p-10 lg:p-12">
            <PieChart data={tokenomicsAllocation} size={300} />
          </div>
        </FadeIn>

        {!compact && (
          <FadeIn className="mt-8 text-center">
            <Link href="/tokenomics" className="btn-secondary">
              Full Tokenomics Details
            </Link>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
