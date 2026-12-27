import { Skeleton } from "@/components/ui/Skeleton"

const cardClass = "rounded-2xl border border-border bg-card"

export function ExpenseSkeleton() {
  return (
    <div className="w-full pt-1">
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-9 w-28 rounded-xl" />
        </div>
        {[...Array(10)].map((_, i) => (
          <div key={i}>
            <div className={`${cardClass} flex h-[70px] flex-col justify-between p-3 lg:hidden`}>
              <div className="flex items-start justify-between gap-3">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-5 w-24" />
              </div>
              <div className="flex items-center justify-between gap-3">
                <Skeleton className="h-3 w-36 opacity-70" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>

            <div className={`${cardClass} hidden h-16 grid-cols-12 items-center gap-4 p-4 lg:grid`}>
              <div className="col-span-4">
                <Skeleton className="h-5 w-44" />
              </div>
              <div className="col-span-3">
                <Skeleton className="h-4 w-24 opacity-70" />
              </div>
              <div className="col-span-3">
                <Skeleton className="h-4 w-32 opacity-70" />
              </div>
              <div className="col-span-2">
                <Skeleton className="ml-auto h-5 w-24" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
