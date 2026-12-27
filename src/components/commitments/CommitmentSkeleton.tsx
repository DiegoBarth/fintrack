import { Skeleton } from "@/components/ui/Skeleton"

const cardClass = "rounded-2xl border border-border bg-card"

export function CommitmentSkeleton() {
  return (
    <div className="w-full space-y-4 pt-1">
      <div className="flex justify-end">
        <Skeleton className="h-9 w-44 rounded-xl" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className={`${cardClass} px-4 py-3.5`}>
          <Skeleton className="h-3 w-12" />
          <Skeleton className="mt-2 h-6 w-28" />
        </div>
        <div className={`${cardClass} px-4 py-3.5`}>
          <Skeleton className="h-3 w-14" />
          <Skeleton className="mt-2 h-6 w-28" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-border pb-3">
        <Skeleton className="h-8 w-16 rounded-full" />
        <Skeleton className="h-8 w-14 rounded-full opacity-70" />
        <Skeleton className="h-8 w-20 rounded-full opacity-70" />
        <Skeleton className="h-8 w-16 rounded-full opacity-70" />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-5 w-24" />
        </div>

        {[...Array(6)].map((_, i) => (
          <div key={i}>
            <div className={`${cardClass} flex h-[110px] flex-col gap-1 p-3 lg:hidden`}>
              <div className="flex items-start justify-between gap-3">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-5 w-24" />
              </div>
              <Skeleton className="h-3 w-16 opacity-50" />
              <div className="mt-1 flex items-end justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-3 w-28 opacity-70" />
                  <Skeleton className="h-3 w-32 opacity-70" />
                </div>
                <Skeleton className="h-4 w-12" />
              </div>
            </div>

            <div className={`${cardClass} hidden h-16 grid-cols-12 items-center gap-4 p-4 lg:grid`}>
              <div className="col-span-4">
                <Skeleton className="h-5 w-44" />
              </div>
              <div className="col-span-2">
                <Skeleton className="h-4 w-16 opacity-70" />
              </div>
              <div className="col-span-2">
                <Skeleton className="h-4 w-28 opacity-70" />
              </div>
              <div className="col-span-2">
                <Skeleton className="ml-auto h-5 w-24" />
              </div>
              <div className="col-span-2 flex justify-end">
                <Skeleton className="h-4 w-14" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
