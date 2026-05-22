import { featuredArtifacts } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/section-heading";
import { PanelCard } from "@/components/ui/panel-card";

export function FeaturedArtifactsSection() {
  return (
    <section className="px-6 py-14 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        <SectionHeading
          eyebrow="Hiện vật số"
          title="Bộ sưu tập hiện vật nổi bật"
          description="Chọn lọc các biểu tượng vật chất đại diện cho ký ức biển, nghi lễ, lao động và kỹ nghệ của cư dân làng chài."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {featuredArtifacts.map((artifact) => (
            <PanelCard key={artifact.slug} className="overflow-hidden">
              <div
                className="h-64 bg-cover bg-center"
                style={{ backgroundImage: `url(${artifact.image})` }}
              />
              <div className="space-y-4 p-6">
                <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{artifact.type}</div>
                <h3 className="text-2xl font-semibold text-white">{artifact.title}</h3>
                <p className="text-sm leading-7 text-white/66">{artifact.description}</p>
                <div className="grid grid-cols-2 gap-3 text-sm text-white/74">
                  <div>
                    <div className="text-white/42">Niên đại</div>
                    <div>{artifact.era}</div>
                  </div>
                  <div>
                    <div className="text-white/42">Chất liệu</div>
                    <div>{artifact.material}</div>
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
