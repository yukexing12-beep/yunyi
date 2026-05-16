import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import ScenesSection from "@/components/sections/ScenesSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "应用场景 - 云翼管家",
  description:
    "查看云翼管家在家庭生活助手、智慧养老陪护、家庭安防巡检和家庭影像记录等场景中的应用价值。",
};

export default function ScenesPage() {
  return (
    <SiteLayout footerText="应用场景">
      <PageHero
        label="APPLICATION SCENES"
        title="云翼管家的应用场景"
        desc="从家庭生活助手到智慧养老陪护，从家庭安防巡检到家庭影像记录，云翼管家围绕真实家庭场景释放低空智能机器人的服务价值。"
      />

      <ScenesSection showTitle={false} />
    </SiteLayout>
  );
}