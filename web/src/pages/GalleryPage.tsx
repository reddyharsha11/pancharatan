import { useState } from 'react'
import { galleryItems, type GalleryCategory } from '../lib/images'
import { MasonryGrid } from '../components/gallery/MasonryGrid'
import { SectionHeading } from '../components/ui/SectionHeading'
import { interiorImage } from '../lib/images'
import { ImageWithSkeleton } from '../components/ui/ImageWithSkeleton'

const filters: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'exterior', label: 'Storefront' },
  { id: 'store', label: 'Interior' },
  { id: 'sweets', label: 'Sweets' },
  { id: 'khari', label: 'Khari & Biscuits' },
  { id: 'counter', label: 'Counter' },
]

export function GalleryPage() {
  const [active, setActive] = useState<GalleryCategory>('all')

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-6 lg:px-10">
      <div className="relative mb-16 overflow-hidden rounded-[2.5rem]">
        <ImageWithSkeleton
          src={interiorImage}
          alt="Pancharatan interior"
          rounded="3xl"
          className="h-[42vh] min-h-[280px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 sm:p-12">
          <SectionHeading
            eyebrow={`${galleryItems.length} photos`}
            title="Our store in pictures"
            subtitle="Curated from your folder — menu paper scans removed. Hover for titles."
            light
          />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              active === id ? 'bg-orange text-white shadow-lg shadow-orange/30' : 'bg-orange-soft text-orange-deep'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-12">
        <MasonryGrid items={galleryItems} activeCategory={active} />
      </div>
    </div>
  )
}
