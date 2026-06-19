import { HeroSection } from "@/components/home/hero";
import { AIUtilitiesSection } from "@/components/sections/ai-utilities";
import { ContactPreviewSection } from "@/components/sections/contact-preview";
import { ContractSection } from "@/components/sections/contract-section";
import { FAQSection } from "@/components/sections/faq-section";
import { InvestorsSection } from "@/components/sections/investors-section";
import { KYCAuditSection } from "@/components/sections/kyc-audit-section";
import { NewsletterSection } from "@/components/sections/newsletter-section";
import { RoadmapSection } from "@/components/sections/roadmap-section";
import { TeamPreviewSection } from "@/components/sections/team-preview";
import { TokenStatsSection } from "@/components/sections/token-stats";
import { TokenomicsSection } from "@/components/sections/tokenomics-section";
import { WhitepaperSection } from "@/components/sections/whitepaper-section";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  keywords: [
    "AIT Token Labs BSC",
    "buy AIT PancakeSwap",
    "AI token BNB Smart Chain",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TokenStatsSection />
      <AIUtilitiesSection />
      <TokenomicsSection compact />
      <RoadmapSection compact />
      <ContractSection />
      <WhitepaperSection />
      <FAQSection />
      <TeamPreviewSection />
      <InvestorsSection />
      <KYCAuditSection />
      <NewsletterSection />
      <ContactPreviewSection />
    </>
  );
}
