import Link from "next/link";
import { ExternalLink, GitBranch, Globe, Mail } from "lucide-react";

import Header from "@/components/Header";

const footerLinks = [
  {
    name: "首页",
    href: "/",
  },
  {
    name: "核心功能",
    href: "/features",
  },
  {
    name: "应用场景",
    href: "/scenes",
  },
  {
    name: "团队介绍",
    href: "/team",
  },
];

const contactLinks = [
  {
    name: "GitHub 仓库",
    href: "https://github.com/yukexing12-beep/yunyi",
    icon: GitBranch,
    external: true,
  },
  {
    name: "联系邮箱",
    href: "mailto:mdj245857@qq.com",
    icon: Mail,
    external: false,
  },
];

const commonLinks = [
  {
    name: "ChatGPT",
    href: "https://chatgpt.com/",
  },
  {
    name: "Google Gemini",
    href: "https://gemini.google.com/",
  },
  {
    name: "DeepSeek",
    href: "https://www.deepseek.com/en/",
  },
  {
    name: "GitHub",
    href: "https://github.com/",
  },
  {
    name: "Google",
    href: "https://www.google.com/",
  },
  {
    name: "贵州商学院",
    href: "https://www.gzcc.edu.cn/",
  },
];

export default function SiteLayout({
  children,
  footerText = "智领低空，翼入万家",
}) {
  return (
    <main className="min-h-screen bg-[#06111f] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-10%] top-[20%] h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[35%] h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />
      </div>

      <Header />

      {children}

      <footer className="relative border-t border-white/10 px-5 py-10">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.9fr_1fr]">
          <div>
            <h2 className="text-2xl font-black text-white">云翼管家</h2>

            <p className="mt-3 text-sm leading-7 text-slate-400">
              超低空领域家庭飞行机器人领航者，面向家庭服务、智慧养老、智能家居和家庭安防场景，打造未来家庭低空智能服务平台。
            </p>

            <p className="mt-4 text-sm font-semibold text-cyan-200">
              {footerText}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-[0.2em] text-cyan-300">
              页面导航
            </h3>

            <div className="mt-4 grid gap-3 text-sm">
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-slate-400 transition hover:text-cyan-200"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-[0.2em] text-cyan-300">
              联系与链接
            </h3>

            <div className="mt-4 grid gap-3 text-sm">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                if (item.external) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-slate-400 transition hover:text-cyan-200"
                    >
                      <Icon className="h-4 w-4" />
                      {item.name}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  );
                }

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-2 text-slate-400 transition hover:text-cyan-200"
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </a>
                );
              })}
            </div>

            <p className="mt-4 text-sm text-slate-500">
              邮箱：mdj245857@qq.com
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-[0.2em] text-cyan-300">
              常用链接
            </h3>

            <div className="mt-4 grid gap-3 text-sm">
              {commonLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-slate-400 transition hover:text-cyan-200"
                >
                  <Globe className="h-4 w-4" />
                  {item.name}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row">
          <p>© 2026 云翼管家 · All Rights Reserved.</p>
          <p>Powered by Next.js</p>
        </div>
      </footer>
    </main>
  );
}
