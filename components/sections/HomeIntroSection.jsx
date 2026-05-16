import Link from "next/link";
import { ArrowRight, BrainCircuit, Home, Users } from "lucide-react";

const homeCards = [
  {
    icon: BrainCircuit,
    title: "核心功能",
    desc: "了解云翼管家的 AI 语音交互、智能跟拍、老人陪护、机械抓取、室内巡检和智能家居联动能力。",
    href: "/features",
  },
  {
    icon: Home,
    title: "应用场景",
    desc: "查看云翼管家在家庭生活、智慧养老、家庭安防、影像记录等真实场景中的应用价值。",
    href: "/scenes",
  },
  {
    icon: Users,
    title: "团队介绍",
    desc: "了解项目团队在项目统筹、技术研发、安全合规、品牌运营等方面的分工与支撑能力。",
    href: "/team",
  },
];

export default function HomeIntroSection() {
  return (
    <section className="relative px-5 pb-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-300">
            WEBSITE GUIDE
          </p>

          <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            快速了解云翼管家
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg">
            网站分为核心功能、应用场景和团队介绍三个独立页面，帮助用户从产品能力、落地场景和团队支撑三个角度了解项目。
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {homeCards.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-xl shadow-blue-950/20 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.08]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/12 text-cyan-200 ring-1 ring-cyan-200/20">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="text-xl font-black text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {item.desc}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-200">
                  查看详情
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
