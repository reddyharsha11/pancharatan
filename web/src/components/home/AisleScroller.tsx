import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Croissant, CupSoda, Milk, Wheat } from 'lucide-react'
import {
  biscuitsImage,
  displayImage,
  interiorImage,
  snacksImage,
} from '../../lib/images'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'

const aisles = [
  {
    id: 'dairy',
    title: 'Dairy counter',
    desc: 'Milk, curd, paneer & lassi',
    image: snacksImage,
    icon: Milk,
    href: '/menu#dairy',
  },
  {
    id: 'bread',
    title: 'Fresh breads',
    desc: 'Pav, toast & sandwich loaves',
    image: displayImage,
    icon: Wheat,
    href: '/menu#breads',
  },
  {
    id: 'biscuits',
    title: 'Biscuit wall',
    desc: 'Fruit, kaju & kesar packs',
    image: biscuitsImage,
    icon: Croissant,
    href: '/menu#biscuits',
  },
  {
    id: 'dine',
    title: 'Mezzanine',
    desc: 'Sit upstairs after you shop',
    image: interiorImage,
    icon: CupSoda,
    href: '/gallery',
  },
]

export function AisleScroller() {
  return (
    <section className="border-y border-orange/10 bg-gradient-to-b from-orange-soft/40 to-cream py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-orange">Explore aisles</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Every corner of the shop
            </h2>
          </div>
          <Link to="/menu" className="btn-ghost text-sm">
            Full menu <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="-mx-4 mt-10 flex gap-4 overflow-x-auto px-4 pb-4 snap-x snap-mandatory scrollbar-thin sm:mx-0 sm:px-0">
          {aisles.map((aisle, i) => {
            const Icon = aisle.icon
            return (
              <motion.div
                key={aisle.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="w-[min(78vw,260px)] shrink-0 snap-center"
              >
                <Link
                  to={aisle.href}
                  className="group block overflow-hidden rounded-[1.5rem] bg-white shadow-md ring-1 ring-orange/10 transition hover:shadow-xl"
                >
                  <div className="relative h-32">
                    <ImageWithSkeleton
                      src={aisle.image}
                      alt={aisle.title}
                      fill
                      rounded="none"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 z-[1] bg-gradient-to-t from-ink/80 to-transparent" />
                    <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-orange text-white">
                      <Icon size={20} />
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg font-semibold text-ink group-hover:text-orange-deep">
                      {aisle.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">{aisle.desc}</p>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
