import { Skeleton } from "@/components/ui/skeleton";

export default function TodayLoading() {
  return (
    <div role="status" aria-label="Loading your day">
      <Skeleton className="mb-7 h-20 max-w-md" />
      <div className="grid gap-5 sm:grid-cols-2 wide:grid-cols-4">
        <Skeleton className="h-[400px] sm:col-span-2" />
        <Skeleton className="h-[400px] sm:col-span-2" />
        <Skeleton className="h-72 sm:col-span-2" />
        <Skeleton className="h-72" />
        <Skeleton className="h-72" />
        <Skeleton className="h-72 sm:col-span-2" />
        <Skeleton className="h-72 sm:col-span-2" />
      </div>
    </div>
  );
}
