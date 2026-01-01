
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export function StorySkeletonCard() {
  return (
    <div>
        <Card className="overflow-hidden bg-transparent border-none shadow-none rounded-2xl">
          <div className="relative aspect-video w-full">
            <Skeleton className="h-full w-full rounded-2xl" />
          </div>
        </Card>
        <div className="mt-2 px-1 space-y-2">
          <Skeleton className="h-4 w-4/5" />
        </div>
    </div>
  );
}
