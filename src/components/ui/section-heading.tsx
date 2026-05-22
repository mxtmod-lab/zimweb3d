import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl space-y-4", align === "center" && "mx-auto text-center")}>
      <div className="inline-flex rounded-full border border-[hsl(43_80%_64%/0.4)] bg-[hsl(196_68%_54%/0.12)] px-4 py-1 text-xs uppercase tracking-[0.32em] text-[hsl(43_80%_64%)]">
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="text-base leading-7 text-white/68 sm:text-lg">{description}</p>
    </div>
  );
}
