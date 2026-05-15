import { Skeleton } from '../ui/Skeleton'

export function MenuCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[1.35rem] border border-orange/10 bg-white shadow-sm">
      <Skeleton rounded="none" className="h-36 w-full sm:h-40" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-8 w-28" />
        <Skeleton className="h-3 w-32" />
      </div>
    </div>
  )
}
