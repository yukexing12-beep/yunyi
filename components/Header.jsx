"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { navItems } from "@/data/siteData";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06111f]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-2xl bg-white p-1 ring-1 ring-cyan-300/30">
              <Image
                src="/images/logo/logo.png"
                alt="云翼管家 Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div>
              <p className="text-lg font-black leading-none text-white">云翼管家</p>
              <p className="mt-1 text-xs text-slate-400">智领低空 · 翼入万家</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-3 text-sm md:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    isActive
                      ? "rounded-full bg-cyan-300 px-4 py-2 font-bold text-slate-950 shadow-lg shadow-cyan-500/20"
                      : "rounded-full px-4 py-2 text-slate-300 transition hover:bg-white/10 hover:text-cyan-200"
                  }
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-xl border border-white/10 p-2 text-slate-300 md:hidden"
            aria-label="打开导航菜单"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isOpen && (
          <nav className="space-y-2 border-t border-white/10 py-4 md:hidden">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={
                    isActive
                      ? "block rounded-2xl bg-cyan-300 px-4 py-3 font-bold text-slate-950"
                      : "block rounded-2xl px-4 py-3 text-slate-300 transition hover:bg-white/10 hover:text-cyan-200"
                  }
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
