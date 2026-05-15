import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { menuCategories } from '../data/menu'
import { biscuitsImage, storeFrontImage } from '../lib/images'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ImageWithSkeleton } from '../components/ui/ImageWithSkeleton'
import { MenuCategorySection } from '../components/menu/MenuCategorySection'
import { MenuCardSkeleton } from '../components/skeletons/MenuCardSkeleton'
import { useDeferredContent } from '../hooks/useDeferredContent'

export function MenuPage() {
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState<string | 'all'>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return menuCategories
      .filter((c) => activeId === 'all' || c.id === activeId)
      .map((c) => ({
        ...c,
        items: c.items.filter(
          (i) => !q || i.name.toLowerCase().includes(q) || c.title.toLowerCase().includes(q),
        ),
      }))
      .filter((c) => c.items.length > 0)
  }, [query, activeId])

  const listReady = useDeferredContent([query, activeId])

  let itemIndex = 0

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-6 lg:px-10">
      <div className="relative mb-12 overflow-hidden rounded-[2.5rem]">
        <ImageWithSkeleton
          src={storeFrontImage}
          alt="Pancharatan storefront"
          rounded="3xl"
          className="h-[38vh] min-h-[260px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/20" />
        <div className="absolute bottom-0 left-0 p-8 sm:p-12">
          <SectionHeading
            eyebrow="Full catalogue"
            title="Menu"
            subtitle="Search, filter & order by phone — every category paired with your store photos."
            light
          />
        </div>
      </div>

      <div className="sticky top-24 z-40 mb-12 rounded-2xl border border-orange/15 bg-cream/95 p-4 shadow-lg backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" size={18} />
            <input
              type="search"
              placeholder="Search khari, puff, red velvet, biscuits…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-2xl border-2 border-orange/15 bg-white py-3.5 pl-12 pr-4 text-ink outline-none focus:border-orange focus:ring-4 focus:ring-orange/15"
            />
          </div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-soft">
            <SlidersHorizontal size={14} />
            Filter
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveId('all')}
            className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
              activeId === 'all' ? 'bg-orange text-white shadow-md' : 'bg-orange-soft text-orange-deep'
            }`}
          >
            All
          </button>
          {menuCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveId(c.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                activeId === c.id ? 'bg-orange text-white shadow-md' : 'bg-orange-soft text-orange-deep'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-16 hidden overflow-hidden rounded-[2rem] lg:block">
        <ImageWithSkeleton
          src={biscuitsImage}
          alt="Biscuits"
          rounded="2xl"
          className="h-48 w-full object-cover object-center"
        />
      </div>

      {!listReady ? (
        <div className="space-y-16">
          {[1, 2].map((i) => (
            <div key={i}>
              <div className="mb-8 h-52 w-full overflow-hidden rounded-[2rem]">
                <div className="skeleton-shimmer h-full w-full rounded-[2rem] bg-orange-soft/60" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, j) => (
                  <MenuCardSkeleton key={j} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-24">
          {filtered.map((category) => {
            const start = itemIndex
            itemIndex += category.items.length
            return (
              <MenuCategorySection key={category.id} category={category} startIndex={start} />
            )
          })}
        </div>
      )}

      {listReady && filtered.length === 0 && (
        <p className="py-20 text-center text-lg text-ink-muted">No items match your search.</p>
      )}
    </div>
  )
}
