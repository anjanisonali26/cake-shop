import { Skeleton } from "@commons-ui/systems/skeleton";

export const GRID = "grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4";

// "carousel" matches the home page row, so nothing jumps when the cakes arrive.
export function ProductGridSkeleton({ variant = "grid" }: { variant?: "grid" | "carousel" }) {
  const row = variant === "carousel";
  return (
    <div role="status" aria-label="Loading cakes" className={row ? "flex gap-3 overflow-hidden" : GRID}>
      {[0, 1, 2, 3].map((item) => (
        <div key={item} className={row ? "w-[72%] shrink-0 sm:w-[45%] md:w-[calc((100%-1.5rem)/3)]" : undefined}>
          <Skeleton className="aspect-4/5" />
          <Skeleton className="mt-3 h-4 w-3/4" />
        </div>
      ))}
    </div>
  );
}
