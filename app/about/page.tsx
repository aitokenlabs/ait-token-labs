import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { AIUtilitiesSection } from "@/components/sections/ai-utilities";
import { InvestorsSection } from "@/components/sections/investors-section";
import { KYCAuditSection } from "@/components/sections/kyc-audit-section";
import { FadeIn } from "@/components/motion";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";

export const metadata = createMetadata({
  title: "About",
  description:
    "Learn about AIT Token Labs — the BNB Smart Chain AI ecosystem powering decentralized agents, analytics, marketplace utilities, and community governance.",
  path: "/about",
  keywords: ["AIT about", "BSC AI project", "decentralized AI BSC"],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Us"
        title="AIT Token Labs"
        subtitle="We're building the premier AI × blockchain ecosystem on BNB Smart Chain — where decentralized intelligence meets deep DeFi liquidity."
      />

      <section className="section-padding !pt-0">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeIn>
              <SectionHeading
                centered={false}
                eyebrow="Mission"
                title="AI Infrastructure on BSC"
                description="AIT Token Labs democratizes access to frontier AI by tokenizing compute, inference, and agent execution on BNB Smart Chain."
              />
              <p className="mt-6 leading-relaxed text-white/55">
                Our protocol enables developers to deploy AI agents that operate
                on-chain, traders to access AI-powered analytics, and communities
                to govern ecosystem growth through the AIT token — all with the
                speed and low fees of BSC.
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="glass-premium p-8">
                <span className="rounded-full bg-bsc-gold/15 px-3 py-1 text-xs font-semibold text-bsc-gold">
                  {siteConfig.token.chain}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold">
                  Why BNB Smart Chain?
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-white/55">
                  <li>• Low transaction fees for AI micropayments</li>
                  <li>• Deep liquidity via PancakeSwap integration</li>
                  <li>• Fast finality for real-time AI agent execution</li>
                  <li>• Thriving BSC developer and DeFi ecosystem</li>
                </ul>
                <Link href="/tokenomics" className="btn-secondary mt-6 inline-flex">
                  Explore Tokenomics
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <AIUtilitiesSection />
      <InvestorsSection />
      <KYCAuditSection />
    </>
  );
}
