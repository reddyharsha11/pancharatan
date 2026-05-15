import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { GalleryCategory, GalleryItem } from '../../lib/images'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'
import { Skeleton } from '../ui/Skeleton'

const PAGE_SIZE = 9

interface MasonryGridProps {
  items: GalleryItem[]
  activeCategory: GalleryCategory
}

const spanClass: Record<GalleryItem['span'], string> = {
  hero: 'md:col-span-2 md:row-span-2 min-h-[300px]',
  tall: 'min-h-[300px]',
  wide: 'md:col-span-2 min-h-[220px]',
  normal: 'min-h-[240px]',
}

export function MasonryGrid({ items, activeCategory }: MasonryGridProps) {
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [loadingMore, setLoadingMore] = useState(false)

  const filtered =
    activeCategory === 'all' ? items : items.filter((i) => i.category === activeCategory)

  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [activeCategory])

  function loadMore() {
    setLoadingMore(true)
    window.setTimeout(() => {
      setVisibleCount((n) => n + PAGE_SIZE)
      setLoadingMore(false)
    }, 400)
  }

  return (
    <>
      <p className="mb-6 text-sm text-ink-muted">
        Showing {visible.length} of {filtered.length} photos
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ delay: (i % 6) * 0.03 }}
              onClick={() => setLightbox(item)}
              className={`group relative overflow-hidden rounded-[1.5rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange ${spanClass[item.span]}`}
            >
              <ImageWithSkeleton
                src={item.src}
                alt={item.alt}
                fill
                rounded="3xl"
                className="transition duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
              <span className="absolute bottom-4 left-4 z-20 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-orange-deep">
                {item.title}
              </span>
            </motion.button>
          ))}
          {loadingMore &&
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={`load-${i}`} rounded="3xl" className="min-h-[240px] w-full" />
            ))}
        </AnimatePresence>
      </div>

      {hasMore && (
        <div className="mt-10 text-center">
          <button type="button" onClick={loadMore} disabled={loadingMore} className="btn-ghost">
            {loadingMore ? 'Loading…' : `Load more (${filtered.length - visibleCount} remaining)`}
          </button>
        </div>
      )}

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-lg"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              className="absolute right-6 top-6 rounded-full bg-orange p-2.5 text-white"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={22} />
            </button>
            <motion.img
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[90vh] max-w-5xl rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
