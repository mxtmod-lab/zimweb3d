import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

const stats = [
  { label: "Hiện vật", value: "48" },
  { label: "Điểm tham quan", value: "12" },
  { label: "Tour 360", value: "6" },
  { label: "Người dùng", value: "136" },
];

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Admin CMS"
        title="Bảng điều khiển quản trị"
        description="Dashboard nền móng cho quản lý hiện vật, địa điểm, tour, câu chuyện, tin tức và media."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <PanelCard key={stat.label} className="p-6">
            <div className="text-sm text-white/56">{stat.label}</div>
            <div className="mt-3 text-4xl font-semibold text-white">{stat.value}</div>
          </PanelCard>
        ))}
      </div>
    </main>
  );
}
