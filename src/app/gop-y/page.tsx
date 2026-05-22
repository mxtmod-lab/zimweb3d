import { SectionHeading } from "@/components/ui/section-heading";
import { PanelCard } from "@/components/ui/panel-card";

export default function FeedbackPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Góp ý / Kết nối"
        title="Kết nối cộng đồng và thu thập phản hồi"
        description="Biểu mẫu này là nền móng cho module góp ý, liên hệ và đồng kiến tạo kho tư liệu mở của làng chài."
        align="center"
      />
      <PanelCard className="mt-10 p-8">
        <form className="grid gap-4">
          <input id="feedback-name" className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none placeholder:text-white/35" placeholder="Họ và tên" />
          <input id="feedback-email" className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none placeholder:text-white/35" placeholder="Email" />
          <textarea id="feedback-message" className="min-h-40 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none placeholder:text-white/35" placeholder="Nội dung góp ý" />
          <button type="submit" className="rounded-full bg-[linear-gradient(135deg,hsl(196_68%_54%),hsl(43_80%_64%))] px-6 py-3 font-medium text-slate-950">Gửi phản hồi</button>
        </form>
      </PanelCard>
    </main>
  );
}
