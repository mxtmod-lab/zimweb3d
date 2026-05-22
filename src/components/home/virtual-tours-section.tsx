import { tourPreviews } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/section-heading";
import { PanelCard } from "@/components/ui/panel-card";

export function VirtualToursSection() {
  return (
    <section className="px-6 py-14 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        <SectionHeading
          eyebrow="Tour ảo 360"
          title="Đi qua không gian làng biển bằng panorama tương tác"
          description="Từ bến thuyền lúc bình minh đến miếu lễ Cầu Ngư, mỗi điểm nhìn mở ra lớp kể chuyện mới bằng hotspot và media đa phương tiện."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {tourPreviews.map((tour) => (
            <PanelCard key={tour.slug} className="overflow-hidden">
              <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="min-h-[280px] bg-cover bg-center" style={{ backgroundImage: `url(${tour.image})` }} />
                <div className="space-y-4 p-6">
                  <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">Interactive Tour</div>
                  <h3 className="text-2xl font-semibold text-white">{tour.title}</h3>
                  <p className="text-sm leading-7 text-white/66">{tour.description}</p>
                  <div className="rounded-2xl border border-white/10 bg-white/6 p-4 text-sm text-white/74">
                    Hotspot hỗ trợ: chuyển cảnh, mở thông tin hiện vật, audio narration, fullscreen.
                  </div>
                </div>
              </div>
            </PanelCard>
          ))}
        </div>
      </div>
    </section>
  );
}
