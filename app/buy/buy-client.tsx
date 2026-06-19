"use client";

import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContractSection, PancakeSwapButton } from "@/components/sections/contract-section";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { siteConfig } from "@/lib/site-config";
const steps = [
  {
    step: "01",
    title: "Install MetaMask",
    description: "Download MetaMask and add BNB Smart Chain network to your wallet.",
  },
  {
    step: "02",
    title: "Fund with BNB",
    description: "Purchase BNB on an exchange and transfer to your wallet on BSC.",
  },
  {
    step: "03",
    title: "Open PancakeSwap",
    description: "Connect wallet to PancakeSwap and paste the official AIT contract address.",
  },
  {
    step: "04",
    title: "Swap & Hold",
    description: "Swap BNB for AIT. Verify the transaction on BSCScan.",
  },
];

export function BuyPageClient() {
  return (
    <>
      <PageHero
        badge="Buy AIT"
        title="Get AIT on PancakeSwap"
        subtitle="Purchase AIT tokens on BNB Smart Chain via PancakeSwap. Always verify the official contract address before trading."
      />

      <section className="section-padding !pt-0">
        <div className="container-custom text-center">
          <PancakeSwapButton className="btn-bsc text-base px-10 py-4">
            Buy AIT on PancakeSwap
          </PancakeSwapButton>
        </div>
      </section>

      <ContractSection />

      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading eyebrow="Guide" title="How to Buy AIT on BSC" />
          <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <StaggerItem key={item.step}>
                <div className="glass-panel h-full p-6">
                  <span className="font-display text-3xl font-bold text-neon-cyan/25">{item.step}</span>
                  <h3 className="mt-4 font-display font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn className="mt-10">
            <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-6">
              <h3 className="font-semibold text-yellow-400">⚠️ Disclaimer</h3>
              <p className="mt-2 text-sm text-white/55">
                Cryptocurrency investments carry risk. Verify contract{" "}
                <code className="text-neon-cyan">{siteConfig.token.contractAddress}</code> on
                BSCScan before buying. Not financial advice. DYOR.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
