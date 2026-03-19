import { Skeleton } from "@/shared/ui/skeleton";

export const ProductGridSkeleton = ({ count = 6 }: { count?: number }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {Array.from({ length: count }).map((_, index) => (
      <div key={index} className="rounded-xl border border-border bg-card p-3">
        <Skeleton className="h-[320px] w-full rounded-lg" />
        <Skeleton className="mt-3 h-5 w-2/3" />
        <Skeleton className="mt-2 h-4 w-full" />
        <Skeleton className="mt-3 h-4 w-20" />
      </div>
    ))}
  </div>
);