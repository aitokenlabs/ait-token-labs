import { PageHero } from "@/components/layout/page-hero";
import { RoadmapSection } from "@/components/sections/roadmap-section";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Roadmap",
  description:
    "AIT Token Labs roadmap — from BSC token launch and DexScreener listing to AI marketplace, staking, CEX listings, and global DAO governance.",
  path: "/roadmap",
  keywords: ["AIT roadmap", "BSC launch", "AI marketplace roadmap"],
});

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        badge="Roadmap"
        title="Development Timeline"
        subtitle="Our phased roadmap delivers real utility — from token launch on BNB Smart Chain to a global AI ecosystem with DAO governance."
      />
      <RoadmapSection compact showLink={false} />
    </>
  );
}
