import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { heroInfo } from "@/data/siteData";

const heroStats = [
  {
    value: "3D",
    label: "立体化家庭服务空间",
  },
  {
    value: "AI",
    label: "智能体任务理解",
  },
  {
    value: "低空",
    label: "家庭飞行服务终端",
  },
  {
    value: "多场景",
    label: "家庭 / 养老 / 安防",
  },
];

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden px-5 py-16 md:min-h-[calc(100vh-76px)] md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
            <Sparkles className="h-4 w-4" />
            {heroInfo.badge}
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
            让家庭服务进入
            <span className="bg-gradient-to-r from-cyan-200 via-blue-200 to-indigo-200 bg-clip-text text-transparent">
              {" "}
              立体低空时代
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-9 text-slate-300">
            {heroInfo.subtitle}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="/features"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-slate-950 shadow-xl shadow-cyan-950/30 transition hover:-translate-y-1"
            >
              {heroInfo.primaryButton}
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href="/scenes"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-3.5 font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              {heroInfo.secondaryButton}
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4">
            {heroStats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur"
              >
                <p className="text-2xl font-black text-cyan-200">{item.value}</p>
                <p className="mt-2 text-xs leading-5 text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute -inset-6 rounded-[3rem] bg-cyan-300/10 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-cyan-300/10 via-blue-500/10 to-indigo-700/20 p-5 shadow-2xl shadow-blue-950/40">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-slate-950/60">
              <Image
                src="/images/product/drone-main.png"
                alt="云翼管家产品主图"
                fill
                className="object-contain p-4"
                priority
              />
            </div>

            <div className="mt-5 rounded-3xl border border-white/10 bg-slate-950/70 p-5 backdrop-blur">
              <p className="text-sm text-slate-400">核心定位</p>
              <p className="mt-2 text-xl font-black text-white">
                AI 智能体 + 低空飞行平台 + 家庭服务场景
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}