import { Skeleton } from "@/components/ui/skeleton";

/** Shown the moment a tab is tapped, while that page's data loads. */
export default function AppLoading() {
  return (
    <div role="status" aria-label="Loading">
      <Skeleton className="mb-8 h-16 max-w-md" />
      <Skeleton className="mb-4 h-64" />
      <Skeleton className="h-64" />
    </div>
  );
}
