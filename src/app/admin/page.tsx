"use client";

import { FormEvent, useMemo, useState } from "react";
import { featuredArtifacts, heritageLocations, storyPreviews, tourPreviews } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

const initialTasks = [
  { id: 1, title: "Kiểm duyệt ảnh hiện vật mới", module: "Hiện vật", status: "Đang xử lý" },
  { id: 2, title: "Bổ sung lời kể cho tour bến thuyền", module: "Tour 360", status: "Cần duyệt" },
  { id: 3, title: "Cập nhật metadata điểm Miếu Cá Ông", module: "Bản đồ", status: "Hoàn tất" },
];

export default function AdminPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("Tất cả");

  const stats = [
    { label: "Hiện vật", value: featuredArtifacts.length.toString(), note: "có hồ sơ chi tiết" },
    { label: "Điểm bản đồ", value: heritageLocations.length.toString(), note: "gắn tọa độ Cesium" },
    { label: "Tour 360", value: tourPreviews.length.toString(), note: "có hotspot" },
    { label: "Câu chuyện", value: storyPreviews.length.toString(), note: "timeline ký ức" },
  ];

  const visibleTasks = useMemo(() => (filter === "Tất cả" ? tasks : tasks.filter((task) => task.module === filter)), [filter, tasks]);

  function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    const contentModule = String(formData.get("module") ?? "Hiện vật");
    if (!title) return;
    setTasks((current) => [{ id: Date.now(), title, module: contentModule, status: "Mới tạo" }, ...current]);
    event.currentTarget.reset();
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Admin CMS"
        title="Bảng điều khiển quản trị nội dung"
        description="Quản lý nhanh trạng thái số hoá, nội dung cần duyệt và các module chính. Đây là CMS mock hoạt động client-side để kiểm thử luồng vận hành trước khi nối database."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <PanelCard key={stat.label} className="p-6">
            <div className="text-sm text-white/56">{stat.label}</div>
            <div className="mt-3 text-4xl font-semibold text-white">{stat.value}</div>
            <div className="mt-2 text-xs uppercase tracking-[0.18em] text-[hsl(43_80%_64%)]">{stat.note}</div>
          </PanelCard>
        ))}
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <PanelCard className="p-7">
          <h2 className="text-2xl font-semibold text-white">Tạo đầu việc nội dung</h2>
          <form className="mt-5 grid gap-4" onSubmit={handleAddTask}>
            <input id="admin-task-title" name="title" required className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none placeholder:text-white/35" placeholder="Tên đầu việc" />
            <select id="admin-task-module" name="module" className="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none">
              <option>Hiện vật</option>
              <option>Tour 360</option>
              <option>Bản đồ</option>
              <option>Câu chuyện</option>
            </select>
            <button id="admin-add-task" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]">Thêm vào hàng đợi</button>
          </form>
        </PanelCard>

        <PanelCard className="p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold text-white">Hàng đợi kiểm duyệt</h2>
            <select id="admin-task-filter" value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm text-white outline-none">
              {['Tất cả', 'Hiện vật', 'Tour 360', 'Bản đồ', 'Câu chuyện'].map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="mt-5 space-y-3">
            {visibleTasks.map((task) => (
              <div key={task.id} className="rounded-3xl border border-white/10 bg-white/6 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-[hsl(43_80%_64%)]">{task.module}</div>
                    <div className="mt-1 font-medium text-white">{task.title}</div>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/65">{task.status}</span>
                </div>
              </div>
            ))}
          </div>
        </PanelCard>
      </section>
    </main>
  );
}
