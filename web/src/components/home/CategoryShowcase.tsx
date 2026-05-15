import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { showcaseCategories } from '../../lib/images'
import { SectionHeading } from '../ui/SectionHeading'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'
import { DecorativeIcons } from '../ui/DecorativeIcons'

const BENTO: Record<string, string> = {
  sweets: 'md:col-span-2 md:row-span-2',
  khari: 'md:col-span-1 md:row-span-2',
  biscuits: 'md:col-span-1',
  snacks: 'md:col-span-1',
}

export function CategoryShowcase() {
  return (
    <section className="relative mx-auto max-w-[1400px] overflow-hidden px-4 py-24 sm:px-6 lg:px-10">
      <DecorativeIcons density="rich" className="opacity-60" />

      <SectionHeading
        eyebrow="Shop by aisle"
        title="What we’re known for"
        subtitle="Pinterest-style picks from our real counters — tap to jump straight to the menu."
      />

      <div className="relative mt-12 grid auto-rows-[minmax(130px,1fr)] grid-cols-1 gap-3 sm:grid-cols-2 md:max-h-[520px] md:grid-cols-3 md:grid-rows-3 md:gap-3">
        {showcaseCategories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className={BENTO[cat.id] ?? ''}
          >
            <Link
              to={cat.href}
              className="group relative block h-full min-h-[150px] overflow-hidden rounded-[1.75rem] shadow-lg ring-1 ring-orange/10 md:min-h-0"
            >
              <ImageWithSkeleton
                src={cat.image}
                alt={cat.title}
                fill
                rounded="3xl"
                className="transition duration-700 group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="absolute inset-0 z-[1] bg-gradient-to-t from-ink/90 via-ink/30 to-ink/5" />
              <DecorativeIcons density="light" className="z-[2]" />
              <div className="absolute inset-x-0 bottom-0 z-[3] p-4 sm:p-5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-orange-light">
                  {cat.count}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-cream sm:text-2xl">
                  {cat.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-cream/15 px-3 py-1.5 text-sm font-semibold text-cream backdrop-blur transition group-hover:bg-orange group-hover:text-white">
                  View menu <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
