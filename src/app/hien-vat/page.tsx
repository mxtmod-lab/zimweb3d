"use client";

import { useMemo, useState } from "react";
import { featuredArtifacts } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

const allTypes = ["Tất cả", ...Array.from(new Set(featuredArtifacts.map((artifact) => artifact.type)))] as const;

export default function ArtifactsPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string>("Tất cả");
  const [activeSlug, setActiveSlug] = useState(featuredArtifacts[0]?.slug ?? "");

  const filteredArtifacts = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return featuredArtifacts.filter((artifact) => {
      const matchesType = type === "Tất cả" || artifact.type === type;
      const searchable = [artifact.title, artifact.description, artifact.material, artifact.region, artifact.era]
        .join(" ")
        .toLowerCase();
      return matchesType && searchable.includes(keyword);
    });
  }, [query, type]);

  const activeArtifact = featuredArtifacts.find((artifact) => artifact.slug === activeSlug) ?? filteredArtifacts[0] ?? featuredArtifacts[0];

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Hiện vật số"
        title="Khám phá bộ sưu tập hiện vật"
        description="Tìm kiếm theo loại hình, chất liệu, niên đại và khu vực trưng bày; xem hồ sơ chi tiết và mô phỏng không gian 3D cho từng hiện vật."
      />

      <section className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <PanelCard className="p-5">
          <div className="grid gap-3 md:grid-cols-[1fr_auto]">
            <input
              id="artifact-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-[hsl(43_80%_64%)]"
              placeholder="Tìm theo tên, chất liệu, niên đại..."
            />
            <select
              id="artifact-type-filter"
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-[hsl(43_80%_64%)]"
            >
              {allTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5 max-h-[650px] space-y-3 overflow-auto pr-1">
            {filteredArtifacts.map((artifact) => {
              const isActive = artifact.slug === activeArtifact.slug;
              return (
                <button
                  id={`artifact-card-${artifact.slug}`}
                  type="button"
                  key={artifact.slug}
                  onClick={() => setActiveSlug(artifact.slug)}
                  className={`group grid w-full grid-cols-[92px_1fr] gap-4 rounded-3xl border p-3 text-left transition duration-300 ${
                    isActive
                      ? "border-[hsl(43_80%_64%)] bg-[hsl(43_80%_64%)]/12 shadow-[0_18px_50px_rgba(244,185,86,0.14)]"
                      : "border-white/10 bg-white/5 hover:border-white/24 hover:bg-white/8"
                  }`}
                >
                  <div className="h-24 rounded-2xl bg-cover bg-center shadow-inner" style={{ backgroundImage: `url(${artifact.image})` }} />
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-[hsl(43_80%_64%)]">{artifact.type}</div>
                    <h2 className="mt-1 text-lg font-semibold text-white">{artifact.title}</h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-6 text-white/60">{artifact.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </PanelCard>

        <PanelCard className="overflow-hidden">
          <div className="relative min-h-[360px] bg-cover bg-center" style={{ backgroundImage: `url(${activeArtifact.image})` }}>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.18),rgba(2,6,23,0.92))]" />
            <div className="absolute bottom-0 left-0 right-0 p-7">
              <div className="mb-3 inline-flex rounded-full border border-white/15 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/75 backdrop-blur">
                Hồ sơ hiện vật
              </div>
              <h2 className="text-4xl font-semibold text-white">{activeArtifact.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/72">{activeArtifact.description}</p>
            </div>
          </div>

          <div className="grid gap-4 p-7 md:grid-cols-3">
            {[
              ["Niên đại", activeArtifact.era],
              ["Chất liệu", activeArtifact.material],
              ["Khu vực", activeArtifact.region],
            ].map(([label, value]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-white/6 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-white/42">{label}</div>
                <div className="mt-2 text-sm font-medium text-white">{value}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 p-7">
            <div className="rounded-[28px] border border-cyan-300/15 bg-[radial-gradient(circle_at_35%_20%,rgba(34,211,238,0.24),transparent_36%),linear-gradient(135deg,rgba(15,23,42,0.95),rgba(8,13,30,0.98))] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-cyan-200/75">3D preview</div>
                  <p className="mt-2 text-sm text-white/66">Mô phỏng viewer hiện vật. Khi có file GLB thật, vùng này sẽ được thay bằng model-viewer.</p>
                </div>
                <div className="grid h-28 w-28 place-items-center rounded-full border border-white/10 bg-white/8 text-5xl shadow-[0_0_70px_rgba(34,211,238,0.22)]">⛵</div>
              </div>
            </div>
          </div>
        </PanelCard>
      </section>
    </main>
  );
}
