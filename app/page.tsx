import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import HeroSection from "@/components/sections/HeroSection";
import HomeIntroSection from "@/components/sections/HomeIntroSection";
import ProductGallerySection from "@/components/sections/ProductGallerySection";

export const metadata: Metadata = {
  title: "云翼管家 - 超低空领域家庭飞行机器人领航者",
  description:
    "云翼管家以家庭飞行机器人与 AI 智能体系统为核心，打造面向家庭服务、智慧养老、智能家居和家庭安防的低空智能服务平台。",
};

export default function HomePage() {
  return (
    <SiteLayout>
      <HeroSection />
      <HomeIntroSection />
      <ProductGallerySection />
    </SiteLayout>
  );
}
