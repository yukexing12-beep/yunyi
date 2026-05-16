import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import TeamSection from "@/components/sections/TeamSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "团队介绍 - 云翼管家",
  description:
    "了解云翼管家项目团队在项目统筹、技术研发、安全合规、品牌运营等方面的分工与支撑能力。",
};

export default function TeamPage() {
  return (
    <SiteLayout footerText="团队介绍">
      <PageHero
        label="TEAM STRUCTURE"
        title="云翼管家项目团队"
        desc="团队由多专业成员共同组成，覆盖项目统筹、技术研发、安全合规、品牌运营等方向，为项目研发、展示、转化和推广提供支撑。"
      />

      <TeamSection showTitle={false} />
    </SiteLayout>
  );
}