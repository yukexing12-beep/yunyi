import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import FeaturesSection from "@/components/sections/FeaturesSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "核心功能 - 云翼管家",
  description:
    "了解云翼管家的 AI 智能语音交互、智能跟拍、老人陪护、机械抓取、室内巡检和智能家居联动等核心功能。",
};

export default function FeaturesPage() {
  return (
    <SiteLayout footerText="核心功能">
      <PageHero
        label="CORE FUNCTIONS"
        title="云翼管家的六大核心功能"
        desc="围绕家庭真实高频需求，云翼管家将 AI 智能语音交互、智能跟拍、老人陪护、机械抓取、室内巡检和智能家居联动融合为一体，构建面向未来家庭的低空智能服务系统。"
      />

      <FeaturesSection showTitle={false} />
    </SiteLayout>
  );
}