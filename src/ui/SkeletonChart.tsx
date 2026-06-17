import { Skeleton } from "@/ui/skeleton";

export const SkeletonChart = () => {
  return (
    <div className="w-full h-64 rounded-lg border bg-white p-4 dark:bg-zinc-900 shadow">
      <div className="flex justify-between items-center mb-4">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-6 w-16" />
      </div>
      <Skeleton className="h-48 w-full rounded-md" />
    </div>
  );
};
