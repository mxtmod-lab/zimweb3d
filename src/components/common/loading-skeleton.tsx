export function LoadingSkeleton() {
  return (
    <div className="animate-pulse rounded-[28px] border border-white/10 bg-white/6 p-6">
      <div className="h-6 w-40 rounded-full bg-white/10" />
      <div className="mt-4 h-4 w-full rounded-full bg-white/8" />
      <div className="mt-2 h-4 w-3/4 rounded-full bg-white/8" />
    </div>
  );
}
