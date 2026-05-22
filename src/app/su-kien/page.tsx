"use client";

import { useState } from "react";
import { eventPreviews } from "@/lib/constants";
import { PanelCard } from "@/components/ui/panel-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function EventsPage() {
  const [registeredSlug, setRegisteredSlug] = useState<string | null>(null);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Sự kiện & Tin tức"
        title="Lịch hoạt động, triển lãm và workshop"
        description="Theo dõi sự kiện, đăng ký tham gia demo và chuẩn bị luồng quản lý tin tức/sự kiện từ CMS."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {eventPreviews.map((event) => (
          <PanelCard key={event.slug} className="overflow-hidden p-6">
            <div className="flex items-start justify-between gap-5">
              <div>
                <div className="text-xs uppercase tracking-[0.24em] text-[hsl(43_80%_64%)]">{event.date}</div>
                <h2 className="mt-2 text-2xl font-semibold text-white">{event.title}</h2>
                <p className="mt-3 text-sm leading-7 text-white/66">{event.description}</p>
              </div>
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl border border-white/10 bg-white/6 text-3xl">🎏</div>
            </div>
            <button
              id={`event-register-${event.slug}`}
              onClick={() => setRegisteredSlug(event.slug)}
              className="mt-6 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]"
            >
              Đăng ký tham gia
            </button>
            {registeredSlug === event.slug ? (
              <div className="mt-4 rounded-2xl border border-emerald-300/25 bg-emerald-300/10 px-4 py-3 text-sm text-emerald-100">
                Đã ghi nhận đăng ký demo cho sự kiện này.
              </div>
            ) : null}
          </PanelCard>
        ))}
      </div>
    </main>
  );
}
