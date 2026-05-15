import { motion } from 'framer-motion'
import type { MenuCategory } from '../../data/menu'
import { menuCategoryPhotos } from '../../lib/images'
import { MenuCard } from './MenuCard'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'

interface MenuCategorySectionProps {
  category: MenuCategory
  startIndex: number
}

export function MenuCategorySection({ category, startIndex }: MenuCategorySectionProps) {
  const photo = menuCategoryPhotos[category.id]

  return (
    <section id={category.id} className="scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 overflow-hidden rounded-[2rem] border border-orange/10 bg-white shadow-sm"
      >
        <div className="grid lg:grid-cols-[1.2fr_1fr]">
          {photo && (
            <div className="relative min-h-[200px] lg:min-h-[260px]">
              <ImageWithSkeleton
                src={photo.src}
                alt={category.title}
                rounded="2xl"
                className="h-full min-h-[200px] w-full object-cover lg:min-h-[260px]"
              />
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-r ${photo.accent} opacity-30 mix-blend-multiply`}
              />
            </div>
          )}
          <div className="flex flex-col justify-center p-8 lg:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange">Category</p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-ink">{category.title}</h2>
            {category.subtitle && (
              <p className="mt-2 text-ink-muted">{category.subtitle}</p>
            )}
            {photo?.description && (
              <p className="mt-3 text-sm text-ink-soft">{photo.description}</p>
            )}
            <p className="mt-4 text-sm font-semibold text-orange-deep">
              {category.items.length} items
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {category.items.map((item, i) => (
          <MenuCard
            key={item.id}
            item={item}
            categoryId={category.id}
            categoryTitle={category.title}
            index={startIndex + i}
          />
        ))}
      </div>
    </section>
  )
}
