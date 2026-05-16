import {
  Bot,
  BrainCircuit,
  Camera,
  HeartPulse,
  Radar,
  Wifi,
} from "lucide-react";

import { features } from "@/data/siteData";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureCard from "@/components/ui/FeatureCard";

const iconMap = {
  BrainCircuit,
  Camera,
  HeartPulse,
  Bot,
  Radar,
  Wifi,
};

export default function FeaturesSection({ showTitle = true }) {
  return (
    <section
      id="features"
      className={`relative px-5 ${showTitle ? "py-20" : "pt-4 pb-20"}`}
    >
      <div className="mx-auto max-w-7xl">
       {showTitle && (
  <SectionTitle
    smallTitle="CORE FUNCTIONS"
    title="核心功能"
    desc="围绕家庭真实高频需求，云翼管家将智能交互、空间移动、任务执行与情感陪伴融合为一体。"
  />
)}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <FeatureCard
                key={item.title}
                icon={Icon}
                title={item.title}
                desc={item.desc}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}