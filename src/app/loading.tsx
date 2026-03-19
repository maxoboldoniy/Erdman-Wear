import { Skeleton } from "@/shared/ui/skeleton";

export default function Loading() {
  return (
    <main className="container-x space-y-5 py-10">
      <Skeleton className="h-8 w-44" />
      <Skeleton className="h-64 w-full" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-80 w-full" />
        ))}
      </div>
    </main>
  );
}