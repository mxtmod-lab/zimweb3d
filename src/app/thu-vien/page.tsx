import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

const mediaItems = [
  { title: "Bộ ảnh đời sống ven biển", type: "IMAGE", description: "Tuyển tập ảnh hoạt động thường nhật, lễ thức và chân dung cư dân." },
  { title: "Phim ngắn ký ức bến cá", type: "VIDEO", description: "Video tư liệu kể lại nhịp sống chợ đêm và hành trình lên bờ của thuyền." },
  { title: "Tài liệu nghiên cứu nghề biển", type: "PDF", description: "Kho tài liệu đọc chuyên sâu cho nhà nghiên cứu, sinh viên và công chúng." },
];

export default function LibraryPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Thư viện số"
        title="Kho ảnh, video, audio và tài liệu"
        description="Module thư viện được thiết kế để sau này thay thế trực tiếp bằng media từ CMS hoặc object storage mà không cần đổi cấu trúc UI."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {mediaItems.map((item) => (
          <PanelCard key={item.title} className="p-6">
            <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{item.type}</div>
            <h2 className="mt-2 text-2xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/66">{item.description}</p>
          </PanelCard>
        ))}
      </div>
    </main>
  );
}
