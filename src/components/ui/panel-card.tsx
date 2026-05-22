import { cn } from "@/lib/utils";

export function PanelCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/10 bg-white/6 backdrop-blur-xl shadow-[0_24px_80px_rgba(4,12,24,0.35)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
