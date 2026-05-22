import { featuredArtifacts } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function ArtifactsPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Hiện vật số"
        title="Khám phá bộ sưu tập hiện vật"
        description="Tìm kiếm theo loại hình, chất liệu, niên đại và khu vực trưng bày để đi sâu vào lớp dữ liệu văn hoá vật thể."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {featuredArtifacts.map((artifact) => (
          <PanelCard key={artifact.slug} className="overflow-hidden">
            <div className="h-56 bg-cover bg-center" style={{ backgroundImage: `url(${artifact.image})` }} />
            <div className="space-y-3 p-6">
              <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{artifact.type}</div>
              <h2 className="text-2xl font-semibold text-white">{artifact.title}</h2>
              <p className="text-sm leading-7 text-white/66">{artifact.description}</p>
            </div>
          </PanelCard>
        ))}
      </div>
    </main>
  );
}
