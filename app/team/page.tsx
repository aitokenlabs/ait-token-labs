import { PageHero } from "@/components/layout/page-hero";
import { TeamPreviewSection } from "@/components/sections/team-preview";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Team",
  description:
    "Meet the AIT Token Labs team — AI researchers, BSC engineers, and ecosystem builders behind the decentralized AI project on BNB Smart Chain.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <PageHero
        badge="Team"
        title="Our Team"
        subtitle="World-class talent in AI research, BSC protocol engineering, and global ecosystem growth."
      />
      <TeamPreviewSection showHeading={false} showLink={false} />
    </>
  );
}
