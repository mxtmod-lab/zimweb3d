import { storyPreviews } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function StoriesPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Câu chuyện Làng Chài"
        title="Dòng lịch sử bằng lời kể và hình ảnh"
        description="Storytelling là module kết nối hiện vật, ký ức và không gian thành trải nghiệm sâu hơn cho bảo tàng số."
      />
      <div className="mt-10 space-y-4">
        {storyPreviews.map((story) => (
          <PanelCard key={story.slug} className="p-6">
            <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{story.year}</div>
            <h2 className="mt-2 text-2xl font-semibold text-white">{story.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/66">{story.excerpt}</p>
          </PanelCard>
        ))}
      </div>
    </main>
  );
}
