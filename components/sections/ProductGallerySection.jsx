"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { productImages } from "@/data/siteData";

export default function ProductGallerySection() {
  const trackRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollPrev(scrollLeft > 4);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;

    const firstCard = el.querySelector("[data-card]");
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : el.clientWidth;
    const gap = 20;

    el.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="relative px-5 pb-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-300">
              PRODUCT GALLERY
            </p>

            <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
              产品展示图集
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg">
              从产品外观、结构细节到家庭服务场景，多角度呈现云翼管家家庭飞行机器人的设计语言与应用形态。
            </p>
          </div>

          <div className="hidden gap-3 md:flex">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollPrev}
              aria-label="上一张"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-200 backdrop-blur transition hover:border-cyan-300/40 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-slate-200"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollNext}
              aria-label="下一张"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-200 backdrop-blur transition hover:border-cyan-300/40 hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-slate-200"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative">
          <div
            ref={trackRef}
            className="gallery-track flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
          >
            {productImages.map((item) => (
              <figure
                key={item.src}
                data-card
                className="group flex-none basis-[85%] snap-start overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-xl shadow-blue-950/20 backdrop-blur transition hover:border-cyan-300/30 hover:bg-white/[0.08] sm:basis-[48%] lg:basis-[32%]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-950/60">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                    className="object-contain p-4 transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <figcaption className="border-t border-white/5 p-5">
                  <h3 className="text-base font-black text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {item.desc}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-4 text-xs text-slate-500 md:hidden">
            ← 左右滑动查看更多 →
          </p>
        </div>
      </div>

      <style jsx>{`
        .gallery-track {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .gallery-track::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
