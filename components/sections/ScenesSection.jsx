import { Camera, HeartPulse, Home, ShieldCheck } from "lucide-react";

import { scenes } from "@/data/siteData";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureCard from "@/components/ui/FeatureCard";

const iconMap = {
  Home,
  HeartPulse,
  ShieldCheck,
  Camera,
};

export default function ScenesSection({ showTitle = true }) {
  return (
    <section
      id="scenes"
      className={`relative px-5 ${showTitle ? "py-20" : "pt-4 pb-20"}`}
    >
      <div className="mx-auto max-w-7xl">
        {showTitle && (
            <SectionTitle
                 smallTitle="APPLICATION SCENES"
                 title="应用场景"
                 desc="从家庭琐事到老人关怀，从安全巡检到影像记录，云翼管家围绕真实生活场景释放智能价值。"
            />
        )}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {scenes.map((item) => {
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