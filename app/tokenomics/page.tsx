import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { TokenomicsSection } from "@/components/sections/tokenomics-section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { createMetadata } from "@/lib/metadata";
import { siteConfig, tokenomicsAllocation } from "@/lib/site-config";

export const metadata = createMetadata({
  title: "Tokenomics",
  description:
    "AIT token distribution on BNB Smart Chain — 1 billion total supply with transparent allocation for ecosystem, liquidity, marketing, development, staking, and community rewards.",
  path: "/tokenomics",
  keywords: ["AIT tokenomics", "AIT supply", "BSC token allocation"],
});

const utilities = [
  "Pay for AI inference and agent execution on BSC",
  "Stake AIT to earn rewards and governance rights",
  "Access premium AI analytics and marketplace features",
  "Vote on DAO proposals and treasury allocation",
  "Receive fee discounts across the AIT ecosystem",
];

export default function TokenomicsPage() {
  return (
    <>
      <PageHero
        badge="Tokenomics"
        title="AIT Token Economics"
        subtitle={`Fixed supply of ${siteConfig.token.totalSupply} ${siteConfig.token.symbol} on BNB Smart Chain with a sustainable, transparent allocation model.`}
      />

      <section className="section-padding !pt-0">
        <div className="container-custom">
          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Token", value: siteConfig.token.symbol },
              { label: "Chain", value: siteConfig.token.chainShort },
              { label: "Standard", value: "BEP-20" },
              { label: "Total Supply", value: siteConfig.token.totalSupply },
            ].map((item) => (
              <StaggerItem key={item.label}>
                <div className="stat-card text-center">
                  <p className="text-xs uppercase tracking-wider text-white/40">{item.label}</p>
                  <p className="mt-2 font-display text-xl font-bold text-neon-cyan">{item.value}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <TokenomicsSection compact />

      <section className="section-padding bg-void-50/50">
        <div className="container-custom">
          <SectionHeading eyebrow="Utility" title="AIT Token Use Cases" />
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeIn>
              <ul className="space-y-3">
                {utilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/55">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="glass-panel p-8">
                <h3 className="font-display font-semibold">Vesting Schedule</h3>
                <dl className="mt-6 space-y-4 text-sm">
                  {tokenomicsAllocation.map((item) => (
                    <div key={item.label} className="flex justify-between border-b border-white/5 pb-3">
                      <dt className="text-white/55">{item.label}</dt>
                      <dd className="font-mono text-neon-cyan">{item.percentage}%</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
