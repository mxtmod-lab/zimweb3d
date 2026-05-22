import { eventPreviews, storyPreviews } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/section-heading";
import { PanelCard } from "@/components/ui/panel-card";

export function StoriesEventsSection() {
  return (
    <section className="px-6 py-14 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Câu chuyện Làng Chài"
            title="Storytelling nhiều lớp: ký ức, nghi lễ và nghề truyền thống"
            description="Kết hợp timeline lịch sử, nhân vật, audio kể chuyện và hiện vật liên quan để tạo ra một dòng trải nghiệm giàu cảm xúc."
          />
          <div className="space-y-4">
            {storyPreviews.map((story) => (
              <PanelCard key={story.slug} className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{story.year}</div>
                    <h3 className="mt-2 text-xl font-semibold text-white">{story.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/66">{story.excerpt}</p>
                  </div>
                </div>
              </PanelCard>
            ))}
          </div>
        </div>
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Sự kiện & Tin tức"
            title="Lịch hoạt động cộng đồng và triển lãm số"
            description="Từ lễ hội truyền thống đến workshop số hoá, nền tảng giúp bảo tàng vận hành như một hệ sinh thái sống."
          />
          <div className="space-y-4">
            {eventPreviews.map((event) => (
              <PanelCard key={event.slug} className="p-5">
                <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{event.date}</div>
                <h3 className="mt-2 text-xl font-semibold text-white">{event.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/66">{event.description}</p>
              </PanelCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
