"use client";

import { useMemo, useState } from "react";
import { storyPreviews } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function StoriesPage() {
  const [activeYear, setActiveYear] = useState("Tất cả");
  const years = ["Tất cả", ...storyPreviews.map((story) => story.year)];
  const visibleStories = useMemo(() => activeYear === "Tất cả" ? storyPreviews : storyPreviews.filter((story) => story.year === activeYear), [activeYear]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Câu chuyện Làng Chài"
        title="Dòng lịch sử bằng lời kể và hình ảnh"
        description="Chọn mốc thời gian để đọc các lát cắt ký ức, từ mùa gió nồm, người giữ miếu đến chợ cá đêm."
      />

      <div className="mt-8 flex flex-wrap gap-3">
        {years.map((year) => (
          <button
            id={`story-year-${year}`}
            key={year}
            type="button"
            onClick={() => setActiveYear(year)}
            className={`rounded-full border px-4 py-2 text-sm transition ${activeYear === year ? "border-[hsl(43_80%_64%)] bg-[hsl(43_80%_64%)]/15 text-white" : "border-white/10 bg-white/6 text-white/60 hover:text-white"}`}
          >
            {year}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-5">
        {visibleStories.map((story, index) => (
          <PanelCard key={story.slug} className="relative overflow-hidden p-6">
            <div className="absolute bottom-0 left-0 top-0 w-1 bg-[linear-gradient(180deg,hsl(196_68%_54%),hsl(43_80%_64%))]" />
            <div className="grid gap-5 md:grid-cols-[120px_1fr_auto] md:items-center">
              <div className="text-5xl font-semibold text-white/18">{story.year}</div>
              <div>
                <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">Chương {index + 1}</div>
                <h2 className="mt-2 text-2xl font-semibold text-white">{story.title}</h2>
                <p className="mt-3 text-sm leading-7 text-white/66">{story.excerpt}</p>
              </div>
              <button id={`story-open-${story.slug}`} className="rounded-full border border-white/12 px-5 py-3 text-sm text-white/75 transition hover:border-white/35 hover:text-white">Đọc tiếp</button>
            </div>
          </PanelCard>
        ))}
      </div>
    </main>
  );
}
