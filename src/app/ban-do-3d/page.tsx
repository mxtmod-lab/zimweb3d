import { CesiumMap } from "@/components/map/cesium-map";
import { SectionHeading } from "@/components/ui/section-heading";

export default function ThreeDMapPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Bản đồ 3D Cesium"
        title="Globe di sản, điểm tham quan và camera fly-to"
        description="CesiumJS đóng vai trò trục trung tâm cho toàn bộ hệ sinh thái bảo tàng số, kết nối địa điểm, mô hình 3D và câu chuyện."
      />
      <div className="mt-10">
        <CesiumMap />
      </div>
    </main>
  );
}
