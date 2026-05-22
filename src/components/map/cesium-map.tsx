"use client";

import { useMemo } from "react";

import { heritageLocations } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";

export function CesiumMap() {
  const token = process.env.NEXT_PUBLIC_CESIUM_ION_TOKEN;
  const hasToken = useMemo(() => Boolean(token), [token]);

  if (!hasToken) {
    return (
      <PanelCard className="p-6">
        <div className="mb-4 text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">Cesium fallback</div>
        <h3 className="text-2xl font-semibold text-white">Chưa cấu hình Cesium Ion token</h3>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/66">
          Hãy thêm <code>NEXT_PUBLIC_CESIUM_ION_TOKEN</code> vào file <code>.env</code> để kích hoạt globe 3D, terrain và 3D Tiles. Giao diện demo hiện hiển thị dữ liệu điểm di sản ở chế độ fallback.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {heritageLocations.map((location) => (
            <div key={location.slug} className="rounded-3xl border border-white/10 bg-white/6 p-5">
              <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{location.category}</div>
              <h4 className="mt-2 text-lg font-semibold text-white">{location.name}</h4>
              <p className="mt-3 text-sm leading-7 text-white/66">{location.description}</p>
            </div>
          ))}
        </div>
      </PanelCard>
    );
  }

  return (
    <PanelCard className="overflow-hidden p-0">
      <div className="grid min-h-[620px] lg:grid-cols-[1.25fr_0.75fr]">
        <div className="relative min-h-[420px] bg-[radial-gradient(circle_at_top,rgba(34,197,255,0.22),transparent_35%),linear-gradient(180deg,#07111d,#040910)]">
          <div className="absolute inset-0 flex items-center justify-center text-center text-white/70">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-[hsl(43_80%_64%)]">CesiumJS Ready</div>
              <h3 className="mt-4 text-3xl font-semibold text-white">Khu vực globe 3D sẽ render tại đây</h3>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-7">
                Token đã sẵn sàng. Bước tiếp theo sẽ gắn viewer Cesium thật, marker click, fly-to camera, layer control và side panel đồng bộ với API location.
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-4 border-l border-white/10 bg-[rgba(5,10,18,0.92)] p-6">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">Điểm tham quan</div>
            <h3 className="mt-3 text-2xl font-semibold text-white">Side panel chi tiết</h3>
          </div>
          {heritageLocations.map((location) => (
            <button
              key={location.slug}
              type="button"
              className="w-full rounded-3xl border border-white/10 bg-white/6 p-5 text-left transition hover:bg-white/10"
              id={`location-${location.slug}`}
            >
              <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{location.category}</div>
              <div className="mt-2 text-lg font-semibold text-white">{location.name}</div>
              <p className="mt-3 text-sm leading-7 text-white/66">{location.description}</p>
            </button>
          ))}
        </div>
      </div>
    </PanelCard>
  );
}
