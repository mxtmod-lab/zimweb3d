"use client";

import { FormEvent, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { PanelCard } from "@/components/ui/panel-card";

export default function FeedbackPage() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("success");
    event.currentTarget.reset();
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Góp ý / Kết nối"
        title="Kết nối cộng đồng và thu thập phản hồi"
        description="Gửi câu chuyện, hiến tặng tư liệu, đăng ký cộng tác viên hoặc góp ý để cùng hoàn thiện bảo tàng số làng chài."
        align="center"
      />

      <section className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <PanelCard className="p-7">
          <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">Kênh tiếp nhận</div>
          <h2 className="mt-3 text-3xl font-semibold text-white">Cùng xây kho ký ức biển</h2>
          <div className="mt-6 space-y-4 text-sm leading-7 text-white/66">
            <p>• Hiến tặng ảnh cũ, video, bản ghi âm, hiện vật hoặc câu chuyện gia đình.</p>
            <p>• Đăng ký tham gia scan 3D, nhập liệu, biên tập nội dung và kiểm chứng tư liệu.</p>
            <p>• Đề xuất địa điểm di sản cần đưa lên bản đồ 3D.</p>
          </div>
        </PanelCard>

        <PanelCard className="p-8">
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <input id="feedback-name" required className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[hsl(43_80%_64%)]" placeholder="Họ và tên" />
              <input id="feedback-email" type="email" required className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[hsl(43_80%_64%)]" placeholder="Email" />
            </div>
            <select id="feedback-topic" className="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-[hsl(43_80%_64%)]">
              <option>Hiến tặng tư liệu</option>
              <option>Góp ý giao diện</option>
              <option>Đăng ký cộng tác</option>
              <option>Đề xuất địa điểm bản đồ</option>
            </select>
            <textarea id="feedback-message" required className="min-h-40 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[hsl(43_80%_64%)]" placeholder="Nội dung góp ý" />
            <button id="feedback-submit" type="submit" className="rounded-full bg-[linear-gradient(135deg,hsl(196_68%_54%),hsl(43_80%_64%))] px-6 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]">
              Gửi phản hồi
            </button>
            {status === "success" ? (
              <div id="feedback-success" className="rounded-2xl border border-emerald-300/30 bg-emerald-300/10 px-4 py-3 text-sm text-emerald-100">
                Đã ghi nhận phản hồi demo. Khi kết nối backend, nội dung này sẽ được lưu vào cơ sở dữ liệu và gửi email xác nhận.
              </div>
            ) : null}
          </form>
        </PanelCard>
      </section>
    </main>
  );
}
