"use client";

import { motion } from "framer-motion";

import { featuredStats } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { PanelCard } from "@/components/ui/panel-card";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-14 lg:px-8 lg:pb-24 lg:pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(71,167,217,0.2),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(225,183,90,0.18),transparent_28%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
          <div className="inline-flex rounded-full border border-white/12 bg-white/6 px-4 py-2 text-xs uppercase tracking-[0.36em] text-[hsl(43_80%_64%)]">
            Cesium 3D • Tour 360 • Museum CMS
          </div>
          <div className="space-y-6">
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Bảo tàng số Làng Chài với bản đồ 3D, hiện vật sống và ký ức biển.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
              Một nền tảng cinematic, production-ready, đưa người xem đi qua không gian làng chài bằng CesiumJS, mô hình GLB, tour panorama 360 và thư viện ký ức số.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" id="hero-cta-map">Khám phá bản đồ 3D</Button>
            <Button variant="secondary" size="lg" id="hero-cta-tour">Mở tour ảo 360</Button>
          </div>
        </motion.div>

        <PanelCard className="relative overflow-hidden p-6">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(58,111,163,0.3),rgba(5,10,18,0.72))]" />
          <div className="relative space-y-6">
            <div className="rounded-[24px] border border-white/10 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center p-6 min-h-[320px] shadow-inner">
              <div className="max-w-xs rounded-3xl border border-white/10 bg-slate-950/45 p-5 backdrop-blur">
                <div className="text-xs uppercase tracking-[0.26em] text-[hsl(43_80%_64%)]">Preview Layer</div>
                <p className="mt-3 text-2xl font-semibold text-white">Bến thuyền cổ • Miếu Cá Ông • Nhà truyền thống</p>
                <p className="mt-3 text-sm leading-7 text-white/68">Camera fly-to từng điểm, mở side panel chi tiết và chồng các lớp hiện vật, sự kiện, ký ức.</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {featuredStats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/6 p-5">
                  <div className="text-3xl font-semibold text-white">{stat.value}</div>
                  <div className="mt-2 text-sm font-medium text-white">{stat.label}</div>
                  <p className="mt-2 text-sm leading-6 text-white/60">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </PanelCard>
      </div>
    </section>
  );
}
