import { Users } from "lucide-react";

import { teamItems } from "@/data/siteData";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureCard from "@/components/ui/FeatureCard";

export default function TeamSection({ showTitle = true }) {
  return (
    <section
      id="team"
      className={`relative px-5 ${showTitle ? "py-20" : "pt-4 pb-20"}`}
    >
      <div className="mx-auto max-w-7xl">
        {showTitle && (
          <SectionTitle
            smallTitle="TEAM STRUCTURE"
            title="团队介绍"
            desc="团队覆盖项目统筹、技术研发、安全合规、品牌运营等方向，为项目研发、展示、转化和推广提供支撑。"
          />
        )}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {teamItems.map((item) => (
            <FeatureCard
              key={item.title}
              icon={Users}
              title={item.title}
              desc={item.desc}
            />
          ))}
        </div>
      </div>
    </section>
  );
}