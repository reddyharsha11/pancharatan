import { motion } from 'framer-motion'
import { ArrowUpRight, Phone } from 'lucide-react'
import type { MenuItem } from '../../data/menu'
import { formatItemPrice, formatPrice } from '../../data/menu'
import { menuCategoryPhotos } from '../../lib/images'
import { brand } from '../../data/brand'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'
import { DecorativeIcons } from '../ui/DecorativeIcons'

interface MenuCardProps {
  item: MenuItem
  categoryId: string
  categoryTitle?: string
  index: number
  compact?: boolean
}

export function MenuCard({ item, categoryId, categoryTitle, index, compact }: MenuCardProps) {
  const photo = menuCategoryPhotos[categoryId] ?? menuCategoryPhotos.snacks

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 6) * 0.05, duration: 0.45 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-[1.35rem] border border-orange/12 bg-white shadow-[0_12px_40px_-18px_rgba(234,88,12,0.35)] transition hover:border-orange/30 hover:shadow-[0_24px_50px_-16px_rgba(234,88,12,0.4)]"
    >
      <div
        className={`relative overflow-hidden ${compact ? 'h-28 sm:h-32' : 'h-36 sm:h-40'}`}
      >
        <ImageWithSkeleton
          src={photo.src}
          alt={categoryTitle ?? categoryId}
          fill
          rounded="none"
          className="transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
        <div
          className={`absolute inset-0 z-[1] bg-gradient-to-br ${photo.accent} opacity-35 mix-blend-multiply`}
        />
        <DecorativeIcons density="light" className="z-[2]" />

        <div className="absolute bottom-0 left-0 right-0 z-[3] flex items-end justify-between gap-2 p-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-light">
              {categoryTitle ?? categoryId}
            </p>
            <h3 className="mt-0.5 font-display text-xl font-semibold leading-tight text-cream sm:text-2xl">
              {item.name}
            </h3>
          </div>
          <a
            href={`tel:${brand.phones[1]}`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream/95 text-orange shadow-md transition hover:bg-orange hover:text-white"
            aria-label={`Order ${item.name}`}
          >
            <Phone size={16} />
          </a>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col bg-gradient-to-b from-cream-mid/50 to-white p-4 sm:p-5">
        <DecorativeIcons density="light" />

        <div className="relative z-[1] flex flex-wrap gap-1.5">
          {item.badge && (
            <span className="rounded-full border border-orange/20 bg-orange-soft px-2.5 py-0.5 text-[10px] font-bold uppercase text-orange-deep">
              {item.badge}
            </span>
          )}
          {item.popular && (
            <span className="rounded-full bg-orange px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
              Popular
            </span>
          )}
        </div>

        <div className="relative z-[1] mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="font-display text-2xl font-semibold text-orange-deep">
              {item.priceKg ? (
                <>
                  {formatPrice(item.price)}
                  <span className="ml-1 text-sm font-normal text-ink-muted">/ pc</span>
                </>
              ) : (
                formatItemPrice(item).split('·')[0].trim()
              )}
            </p>
            {(item.priceAlt || item.priceKg) && (
              <p className="mt-0.5 text-xs text-ink-muted">
                {item.priceKg
                  ? `${formatPrice(item.priceKg)} / kg`
                  : `${formatPrice(item.priceAlt!)} larger pack`}
              </p>
            )}
          </div>
          <span className="flex items-center gap-0.5 text-xs font-semibold text-orange opacity-0 transition group-hover:opacity-100">
            Order <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </motion.article>
  )
}
