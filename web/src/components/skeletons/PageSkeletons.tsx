import { Skeleton } from '../ui/Skeleton'
import { MenuCardSkeleton } from './MenuCardSkeleton'

export function HeroSkeleton() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-6 sm:px-6 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Skeleton rounded="full" className="h-16 w-16" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-12 w-full max-w-md" />
          <Skeleton className="h-20 w-full max-w-sm" />
          <div className="flex gap-3 pt-2">
            <Skeleton rounded="full" className="h-12 w-32" />
            <Skeleton rounded="full" className="h-12 w-36" />
          </div>
        </div>
        <Skeleton rounded="3xl" className="aspect-[4/5] w-full sm:aspect-[5/4]" />
      </div>
    </div>
  )
}

export function HomePageSkeleton() {
  return (
    <div className="space-y-8 pb-16">
      <HeroSkeleton />
      <div className="border-y border-orange/10 bg-cream-mid py-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-center gap-4 px-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} rounded="full" className="h-10 w-28" />
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-[1400px] gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-10">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} rounded="3xl" className="aspect-[3/4] w-full" />
        ))}
      </div>
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Skeleton className="mb-4 h-4 w-24" />
        <Skeleton className="mb-8 h-10 w-64" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <MenuCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function MenuPageSkeleton() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-6 lg:px-10">
      <Skeleton rounded="3xl" className="mb-12 h-[38vh] min-h-[260px] w-full" />
      <Skeleton rounded="2xl" className="mb-12 h-28 w-full" />
      {[1, 2].map((i) => (
        <div key={i} className="mb-16">
          <Skeleton rounded="2xl" className="mb-8 h-52 w-full" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((j) => (
              <MenuCardSkeleton key={j} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function GalleryPageSkeleton() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-6 lg:px-10">
      <Skeleton rounded="3xl" className="mb-12 h-[42vh] min-h-[280px] w-full" />
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} rounded="full" className="h-10 w-24" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <Skeleton key={i} rounded="3xl" className="min-h-[240px] w-full" />
        ))}
      </div>
    </div>
  )
}

export function AboutPageSkeleton() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-8 sm:px-6 lg:px-10">
      <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
        <Skeleton rounded="3xl" className="min-h-[280px] md:col-span-2 md:row-span-2" />
        <Skeleton rounded="3xl" className="h-56 md:h-full" />
        <Skeleton rounded="3xl" className="h-56 md:h-full" />
      </div>
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} rounded="3xl" className="h-40" />
        ))}
      </div>
    </div>
  )
}

export function ContactPageSkeleton() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-6 lg:px-10">
      <Skeleton className="mx-auto mb-12 h-10 w-72" />
      <div className="grid gap-8 lg:grid-cols-2">
        <Skeleton rounded="3xl" className="min-h-[400px]" />
        <Skeleton rounded="3xl" className="min-h-[400px]" />
      </div>
    </div>
  )
}
