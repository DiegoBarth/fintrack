import { Skeleton } from "@/components/ui/Skeleton"

const cardClass = "rounded-2xl border border-border bg-card"

export function IncomeSkeleton() {
  return (
    <div className="w-full pb-24 pt-1">
      <div className="space-y-3">
        <div className={`${cardClass} px-4 py-3.5`}>
          <Skeleton className="h-3 w-12" />
          <Skeleton className="mt-2 h-7 w-36" />
        </div>
        {[...Array(8)].map((_, i) => (
          <div key={i}>
            <div className={`${cardClass} flex h-[94px] flex-col justify-between p-3.5 lg:hidden`}>
              <div className="flex items-start justify-between gap-3">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-5 w-24" />
              </div>
              <div className="flex items-end justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-3 w-32 opacity-70" />
                  <Skeleton className="h-3 w-28 opacity-70" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            </div>

            <div className={`${cardClass} hidden min-h-16 grid-cols-12 items-center gap-4 p-4 lg:grid`}>
              <div className="col-span-4">
                <Skeleton className="h-5 w-44" />
              </div>
              <div className="col-span-4 flex flex-col gap-1.5">
                <Skeleton className="h-3 w-36 opacity-70" />
                <Skeleton className="h-3 w-32 opacity-70" />
              </div>
              <div className="col-span-2">
                <Skeleton className="ml-auto h-5 w-24" />
              </div>
              <div className="col-span-2 flex justify-end">
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
