import { motion } from 'framer-motion'
import { Award, Leaf, MapPin, Users } from 'lucide-react'
import { brand } from '../../data/brand'

const stats = [
  { icon: Award, value: `${new Date().getFullYear() - brand.since}+`, label: 'Years in Sultan Bazaar' },
  { icon: Leaf, value: '100%', label: 'Vegetarian bakery' },
  { icon: Users, value: '8+', label: 'Menu categories' },
  { icon: MapPin, value: '2', label: 'Floors · shop & dine' },
]

export function StoreStats() {
  return (
    <section className="border-y border-orange/10 bg-cream-mid py-16">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-10">
        {stats.map(({ icon: Icon, value, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="flex items-center gap-4"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange text-white shadow-lg shadow-orange/25">
              <Icon size={26} />
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-ink">{value}</p>
              <p className="text-sm text-ink-muted">{label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
