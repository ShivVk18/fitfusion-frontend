import { Skeleton } from "@/components/ui/skeleton";

export default function TodayLoading() {
  return (
    <div role="status" aria-label="Loading your day">
      <Skeleton className="mb-8 h-24 max-w-xl" />
      <div className="grid gap-4 bento:grid-cols-4">
        <Skeleton className="h-80 bento:row-span-2 bento:h-auto" />
        <Skeleton className="h-[520px] bento:col-span-2 bento:row-span-2" />
        <Skeleton className="h-60" />
        <Skeleton className="h-60" />
        <Skeleton className="h-72 bento:col-span-2" />
        <Skeleton className="h-72 bento:col-span-2" />
      </div>
    </div>
  );
}
