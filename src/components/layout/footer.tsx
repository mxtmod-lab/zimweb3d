import Link from "next/link";

import { navItems, siteConfig } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[rgba(3,8,16,0.94)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.32em] text-[hsl(43_80%_64%)]">Digital Heritage Platform</p>
          <h3 className="text-2xl font-semibold text-white">{siteConfig.name}</h3>
          <p className="max-w-xl text-sm leading-7 text-white/65">{siteConfig.description}</p>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-white">Điều hướng</h4>
          <div className="grid gap-3 text-sm text-white/65">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-white">Liên hệ</h4>
          <div className="space-y-3 text-sm text-white/65">
            <p>Di sản biển, ký ức cộng đồng và công nghệ tương tác.</p>
            <p>Email: hello@langchai museum.vn</p>
            <p>Hotline: (+84) 028 8888 2026</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
