import { eventPreviews } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function EventsPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Sự kiện & Tin tức"
        title="Lịch hoạt động, triển lãm và workshop"
        description="Không gian cập nhật các hoạt động mới nhất, cho phép mở rộng sang đăng ký tham gia và quản trị nội dung."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {eventPreviews.map((event) => (
          <PanelCard key={event.slug} className="p-6">
            <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{event.date}</div>
            <h2 className="mt-2 text-2xl font-semibold text-white">{event.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/66">{event.description}</p>
          </PanelCard>
        ))}
      </div>
    </main>
  );
}
