"use client";

import { useMemo, useState } from "react";
import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

const mediaItems = [
  { title: "Bộ ảnh đời sống ven biển", type: "IMAGE", description: "Tuyển tập ảnh hoạt động thường nhật, lễ thức và chân dung cư dân.", icon: "🖼️" },
  { title: "Phim ngắn ký ức bến cá", type: "VIDEO", description: "Video tư liệu kể lại nhịp sống chợ đêm và hành trình lên bờ của thuyền.", icon: "🎞️" },
  { title: "Tài liệu nghiên cứu nghề biển", type: "PDF", description: "Kho tài liệu đọc chuyên sâu cho nhà nghiên cứu, sinh viên và công chúng.", icon: "📚" },
  { title: "Âm thanh chợ cá sớm", type: "AUDIO", description: "Bản ghi âm môi trường giúp phục dựng không khí sinh hoạt ven biển.", icon: "🎧" },
];

export default function LibraryPage() {
  const [type, setType] = useState("ALL");
  const types = ["ALL", ...Array.from(new Set(mediaItems.map((item) => item.type)))];
  const visibleItems = useMemo(() => type === "ALL" ? mediaItems : mediaItems.filter((item) => item.type === type), [type]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Thư viện số"
        title="Kho ảnh, video, audio và tài liệu"
        description="Lọc nhanh theo định dạng media, xem thẻ tư liệu và chuẩn bị luồng kết nối object storage/CMS."
      />

      <div className="mt-8 flex flex-wrap gap-3">
        {types.map((item) => (
          <button
            id={`library-filter-${item.toLowerCase()}`}
            key={item}
            onClick={() => setType(item)}
            className={`rounded-full border px-4 py-2 text-sm transition ${type === item ? "border-cyan-200 bg-cyan-300/15 text-white" : "border-white/10 bg-white/6 text-white/60 hover:text-white"}`}
          >
            {item === "ALL" ? "Tất cả" : item}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-4">
        {visibleItems.map((item) => (
          <PanelCard key={item.title} className="group overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20">
            <div className="grid h-36 place-items-center rounded-[24px] border border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgba(34,211,238,0.28),transparent_42%),rgba(255,255,255,0.05)] text-6xl transition group-hover:scale-[1.02]">
              {item.icon}
            </div>
            <div className="mt-5 text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{item.type}</div>
            <h2 className="mt-2 text-xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/66">{item.description}</p>
            <button id={`library-open-${item.type.toLowerCase()}`} className="mt-5 rounded-full border border-white/12 px-4 py-2 text-sm text-white/70 transition hover:border-white/30 hover:text-white">Xem tư liệu</button>
          </PanelCard>
        ))}
      </div>
    </main>
  );
}
