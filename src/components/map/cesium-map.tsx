"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";

import { heritageLocations } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";

const CesiumViewer = dynamic(
  () => import("@/components/map/cesium-viewer").then((mod) => mod.CesiumViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[480px] items-center justify-center bg-[radial-gradient(circle_at_top,rgba(34,197,255,0.18),transparent_35%),linear-gradient(180deg,#07111d,#040910)] text-center text-white/72">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[hsl(43_80%_64%)]">Đang khởi tạo CesiumJS</div>
          <p className="mt-4 text-sm leading-7">Đang tải terrain, globe và các điểm di sản số hoá...</p>
        </div>
      </div>
    ),
  },
);

export function CesiumMap() {
  const token = process.env.NEXT_PUBLIC_CESIUM_ION_TOKEN;
  const hasToken = useMemo(() => Boolean(token), [token]);
  const [activeSlug, setActiveSlug] = useState<string>(heritageLocations[0]?.slug ?? "");

  const activeLocation = useMemo(
    () => heritageLocations.find((location) => location.slug === activeSlug) ?? heritageLocations[0] ?? null,
    [activeSlug],
  );

  if (!hasToken) {
    return (
      <PanelCard className="p-6">
        <div className="mb-4 text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">Cesium fallback</div>
        <h3 className="text-2xl font-semibold text-white">Chưa cấu hình Cesium Ion token</h3>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/66">
          Hãy thêm <code>NEXT_PUBLIC_CESIUM_ION_TOKEN</code> vào file <code>.env</code> để kích hoạt globe 3D,
          terrain và camera bay tới từng điểm. Giao diện demo hiện hiển thị dữ liệu điểm di sản ở chế độ
          fallback.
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
    <PanelCard className="overflow-hidden border-white/12 p-0 shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
      <div className="grid min-h-[720px] lg:grid-cols-[1.3fr_0.7fr]">
        <div className="relative min-h-[520px]">
          <CesiumViewer
            activeLocation={activeLocation}
            locations={heritageLocations}
            onSelectLocation={(location) => setActiveSlug(location.slug)}
          />

          <div className="pointer-events-none absolute left-6 top-6 right-6 z-10 flex flex-wrap gap-3">
            <div className="rounded-full border border-white/12 bg-[rgba(4,9,16,0.68)] px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/76 backdrop-blur-xl">
              Globe thời gian thực
            </div>
            <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-cyan-100 backdrop-blur-xl">
              Terrain + Marker + Fly-to
            </div>
          </div>

          <div className="absolute left-6 bottom-6 z-10 max-w-xl rounded-[28px] border border-white/12 bg-[rgba(4,9,16,0.7)] p-5 backdrop-blur-2xl">
            <div className="flex items-center gap-3 text-[hsl(43_80%_64%)]">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-current/30 text-xs">◎</span>
              <span className="text-xs uppercase tracking-[0.28em]">Điểm đang lấy nét</span>
            </div>
            <h3 className="mt-3 text-2xl font-semibold text-white">{activeLocation?.name}</h3>
            <p className="mt-3 text-sm leading-7 text-white/70">{activeLocation?.description}</p>
          </div>
        </div>

        <div className="flex flex-col border-l border-white/10 bg-[linear-gradient(180deg,rgba(5,10,18,0.96),rgba(2,6,14,0.96))] p-6">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">Điều hướng di sản</div>
            <h3 className="mt-3 text-2xl font-semibold text-white">Bảng thông tin đồng bộ với globe</h3>
            <p className="mt-3 text-sm leading-7 text-white/66">
              Chọn một địa điểm để camera bay tới vị trí tương ứng và làm nổi bật điểm đó trên bản đồ 3D.
            </p>
          </div>

          <div className="mt-6 grid gap-3">
            {heritageLocations.map((location) => {
              const isActive = location.slug === activeLocation?.slug;

              return (
                <button
                  key={location.slug}
                  type="button"
                  id={`location-${location.slug}`}
                  onClick={() => setActiveSlug(location.slug)}
                  className={`group w-full rounded-[28px] border p-5 text-left transition duration-300 ${
                    isActive
                      ? "border-cyan-400/40 bg-cyan-400/12 shadow-[0_20px_80px_rgba(34,197,255,0.12)]"
                      : "border-white/10 bg-white/6 hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{location.category}</div>
                      <div className="mt-2 text-lg font-semibold text-white">{location.name}</div>
                    </div>
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border text-sm ${
                        isActive
                          ? "border-cyan-300/40 bg-cyan-300/16 text-cyan-100"
                          : "border-white/12 text-white/42 group-hover:text-white/70"
                      }`}
                    >
                      ⌖
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-white/66">{location.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/62">
                    <span className="rounded-full border border-white/10 px-3 py-1">{location.period}</span>
                    <span className="rounded-full border border-white/10 px-3 py-1">{location.highlight}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-[hsl(43_80%_64%)]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-current/30 text-xs">◉</span>
                <span className="text-xs uppercase tracking-[0.24em]">Toạ độ</span>
              </div>
              <p className="mt-3 text-sm text-white/72">
                {activeLocation?.lat.toFixed(4)}, {activeLocation?.lng.toFixed(4)}
              </p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-[hsl(43_80%_64%)]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-current/30 text-xs">≈</span>
                <span className="text-xs uppercase tracking-[0.24em]">Độ cao camera</span>
              </div>
              <p className="mt-3 text-sm text-white/72">~{activeLocation?.cameraHeight ?? 0}m</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-[hsl(43_80%_64%)]">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-current/30 text-xs">✦</span>
                <span className="text-xs uppercase tracking-[0.24em]">Lớp dữ liệu</span>
              </div>
              <p className="mt-3 text-sm text-white/72">Marker tương tác + World Terrain</p>
            </div>
          </div>
        </div>
      </div>
    </PanelCard>
  );
}
