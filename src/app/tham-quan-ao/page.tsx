"use client";

import { useMemo, useState } from "react";
import { tourPreviews } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

const hotspots = [
  { id: "boat", label: "Bến thuyền", top: "38%", left: "24%", text: "Nơi ghe cập bờ, trao đổi cá và chuẩn bị ngư cụ trước chuyến đi." },
  { id: "market", label: "Chợ cá", top: "58%", left: "52%", text: "Không gian mua bán sớm, nơi ký ức âm thanh và mùi biển rõ nhất." },
  { id: "temple", label: "Miếu Cá Ông", top: "32%", left: "74%", text: "Điểm neo tâm linh của cộng đồng trong mỗi mùa biển động." },
];

export default function VirtualTourPage() {
  const [activeTour, setActiveTour] = useState(tourPreviews[0]);
  const [activeHotspot, setActiveHotspot] = useState(hotspots[0]);

  const progress = useMemo(() => {
    const index = hotspots.findIndex((hotspot) => hotspot.id === activeHotspot.id);
    return Math.round(((index + 1) / hotspots.length) * 100);
  }, [activeHotspot]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Tham quan ảo 360"
        title="Hành trình panorama có hotspot tương tác"
        description="Chọn tour, bấm vào các điểm nổi trên ảnh để xem lớp thông tin. Đây là viewer 360 mô phỏng sẵn sàng thay bằng Pannellum/Marzipano khi có ảnh equirectangular thật."
      />

      <section className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <PanelCard className="overflow-hidden">
          <div className="relative min-h-[580px] overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url(${activeTour.image})` }}>
            <div className="absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_50%_50%,transparent,rgba(2,6,23,0.72))]" />
            <div className="absolute inset-x-6 top-6 flex items-center justify-between gap-4 rounded-full border border-white/12 bg-black/30 px-5 py-3 backdrop-blur-xl">
              <span className="text-xs uppercase tracking-[0.24em] text-white/62">Live 360 scene</span>
              <span className="text-sm text-white">{activeTour.title}</span>
            </div>

            {hotspots.map((hotspot) => (
              <button
                id={`tour-hotspot-${hotspot.id}`}
                key={hotspot.id}
                type="button"
                onClick={() => setActiveHotspot(hotspot)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border p-2 transition duration-300 ${
                  hotspot.id === activeHotspot.id ? "border-amber-200 bg-amber-300/30 scale-110" : "border-white/40 bg-cyan-300/20 hover:scale-110"
                }`}
                style={{ top: hotspot.top, left: hotspot.left }}
                aria-label={`Xem hotspot ${hotspot.label}`}
              >
                <span className="block h-5 w-5 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,0.85)]" />
              </button>
            ))}

            <div className="absolute bottom-6 left-6 right-6 rounded-[28px] border border-white/12 bg-slate-950/58 p-5 backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{activeHotspot.label}</div>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-white/72">{activeHotspot.text}</p>
                </div>
                <button id="start-tour-button" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-105">
                  Bắt đầu tour
                </button>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-[linear-gradient(90deg,hsl(196_68%_54%),hsl(43_80%_64%))]" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </PanelCard>

        <div className="space-y-4">
          {tourPreviews.map((tour) => (
            <button
              id={`tour-select-${tour.slug}`}
              key={tour.slug}
              type="button"
              onClick={() => setActiveTour(tour)}
              className={`w-full rounded-[28px] border p-4 text-left transition duration-300 ${
                tour.slug === activeTour.slug ? "border-cyan-200/60 bg-cyan-300/12" : "border-white/10 bg-white/6 hover:border-white/25"
              }`}
            >
              <div className="h-40 rounded-3xl bg-cover bg-center" style={{ backgroundImage: `url(${tour.image})` }} />
              <h2 className="mt-4 text-xl font-semibold text-white">{tour.title}</h2>
              <p className="mt-2 text-sm leading-7 text-white/62">{tour.description}</p>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
