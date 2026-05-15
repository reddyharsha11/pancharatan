import { motion } from 'framer-motion'
import { Clock, Heart, Shield, Sparkles } from 'lucide-react'
import { brand } from '../../data/brand'

const badges = [
  { icon: Shield, label: 'Pure veg', sub: 'Trusted since 1994' },
  { icon: Clock, label: '8 AM – 10 PM', sub: brand.hours.split('·')[1]?.trim() ?? 'Open daily' },
  { icon: Heart, label: 'Family bakery', sub: 'Hyderabad favourite' },
  { icon: Sparkles, label: 'Fresh counters', sub: 'Baked through the day' },
]

export function TrustBadges() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {badges.map((b, i) => {
          const Icon = b.icon
          return (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-dashed border-orange/25 bg-cream-mid/60 px-4 py-5 text-center transition hover:border-orange/50 hover:bg-white"
            >
              <Icon className="mx-auto text-orange" size={22} strokeWidth={1.5} />
              <p className="mt-3 font-display text-lg font-semibold text-ink">{b.label}</p>
              <p className="mt-1 text-xs text-ink-muted">{b.sub}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
