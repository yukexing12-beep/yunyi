import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "云翼管家 - 超低空领域家庭飞行机器人领航者",
  description:
    "云翼管家是一款面向家庭服务、智慧养老、智能家居和家庭安防场景的低空家庭飞行机器人，融合 AI 智能体、室内导航、机械抓取、智能跟拍和老人陪护等功能。",
  keywords: [
    "云翼管家",
    "家庭飞行机器人",
    "低空经济",
    "智能家居",
    "智慧养老",
    "AI 智能体",
    "家庭服务机器人",
  ],
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}