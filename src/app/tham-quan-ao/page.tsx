import { tourPreviews } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function VirtualTourPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Tham quan ảo 360"
        title="Danh sách hành trình panorama"
        description="Mỗi tour gồm nhiều scene, hotspot và lớp thông tin mở rộng để tạo trải nghiệm điều hướng tự nhiên trên desktop lẫn mobile."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {tourPreviews.map((tour) => (
          <PanelCard key={tour.slug} className="overflow-hidden">
            <div className="h-64 bg-cover bg-center" style={{ backgroundImage: `url(${tour.image})` }} />
            <div className="space-y-3 p-6">
              <h2 className="text-2xl font-semibold text-white">{tour.title}</h2>
              <p className="text-sm leading-7 text-white/66">{tour.description}</p>
            </div>
          </PanelCard>
        ))}
      </div>
    </main>
  );
}
