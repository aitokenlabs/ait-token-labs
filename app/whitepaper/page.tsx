import { PageHero } from "@/components/layout/page-hero";
import { FadeIn } from "@/components/motion";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Whitepaper",
  description:
    "Read the AIT Token Labs whitepaper — BSC architecture, AI agent protocol, tokenomics, governance, and ecosystem vision.",
  path: "/whitepaper",
  keywords: ["AIT whitepaper", "BSC AI whitepaper", "AIT token paper"],
});

const sections = [
  {
    id: "abstract",
    title: "Abstract",
    content: `AIT Token Labs introduces a decentralized AI ecosystem on BNB Smart Chain (BSC). The AIT token powers compute credits, agent execution, marketplace transactions, and DAO governance — creating an open economy for artificial intelligence on the world's most active smart chain ecosystem.`,
  },
  {
    id: "problem",
    title: "Problem Statement",
    content: `Centralized AI creates vendor lock-in, opaque outputs, and prohibitive costs. Blockchain lacks native AI capabilities. AIT Token Labs bridges this gap on BSC — offering low-fee AI micropayments, verifiable inference, PancakeSwap liquidity, and community governance.`,
  },
  {
    id: "architecture",
    title: "Protocol Architecture",
    content: `Four layers: (1) BSC Settlement — BEP-20 token and smart contracts on BNB Smart Chain; (2) Compute Layer — decentralized GPU network for AI workloads; (3) Verification Layer — cryptographic proofs for AI output integrity; (4) Application Layer — SDKs for AI agents, analytics, and marketplace dApps.`,
  },
  {
    id: "tokenomics",
    title: "Tokenomics",
    content: `${siteConfig.token.symbol} has a fixed supply of ${siteConfig.token.totalSupply} tokens allocated across ecosystem (25%), liquidity (20%), marketing (15%), development (15%), staking rewards (15%), and community rewards (10%).`,
  },
  {
    id: "governance",
    title: "DAO Governance",
    content: `Phase 4 activates full DAO governance. AIT holders propose and vote on protocol upgrades, treasury spending, partnership approvals, and ecosystem grants via on-chain voting on BSC.`,
  },
  {
    id: "security",
    title: "Security & Compliance",
    content: `Smart contracts undergo CertiK and SolidProof audits. Team KYC verified via Assure DeFi. All contracts are publicly verifiable on BSCScan. Never interact with unaudited addresses.`,
  },
];

export default function WhitepaperPage() {
  return (
    <>
      <PageHero
        badge="Whitepaper"
        title="Technical Documentation"
        subtitle="The complete framework for AIT Token Labs — BSC deployment, AI utilities, tokenomics, and governance."
      />

      <section className="section-padding !pt-0">
        <div className="container-custom">
          <FadeIn>
            <div className="mb-10 flex flex-wrap gap-4">
              <a href={siteConfig.whitepaper.pdfUrl} download className="btn-primary">
                Download Whitepaper
              </a>
              <Link href="/tokenomics" className="btn-secondary">
                View Tokenomics
              </Link>
            </div>
          </FadeIn>

          <div className="grid gap-12 lg:grid-cols-4">
            <aside className="lg:col-span-1">
              <FadeIn>
                <nav className="glass-panel sticky top-24 p-6">
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/50">
                    Contents
                  </h3>
                  <ul className="space-y-2">
                    {sections.map((s) => (
                      <li key={s.id}>
                        <a href={`#${s.id}`} className="text-sm text-white/50 hover:text-neon-cyan">
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </FadeIn>
            </aside>

            <article className="lg:col-span-3">
              {sections.map((section, i) => (
                <FadeIn key={section.id} delay={i * 0.05}>
                  <section
                    id={section.id}
                    className="mb-12 scroll-mt-28 border-b border-white/5 pb-12 last:border-0"
                  >
                    <h2 className="font-display text-2xl font-bold text-neon-cyan sm:text-3xl">
                      {section.title}
                    </h2>
                    <p className="mt-4 leading-relaxed text-white/65">{section.content}</p>
                  </section>
                </FadeIn>
              ))}
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
