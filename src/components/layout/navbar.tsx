import Link from "next/link";

import { navItems, siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(4,11,22,0.72)] backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3" id="site-logo-link">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,hsl(196_68%_52%),hsl(43_80%_62%))] text-sm font-semibold text-slate-950 shadow-[0_10px_35px_rgba(37,97,129,0.45)]">
            BT
          </div>
          <div>
            <div className="text-sm uppercase tracking-[0.38em] text-[hsl(43_80%_64%)]">Museumverse</div>
            <div className="text-base font-semibold text-white">{siteConfig.name}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              id={`nav-${item.href.replace(/\//g, "-") || "home"}`}
              className="text-sm text-white/72 transition hover:text-white"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">VI / EN</Button>
          <Button size="sm">Khám phá 3D</Button>
        </div>
      </div>
    </header>
  );
}
