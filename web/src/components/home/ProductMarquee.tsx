import type { LucideIcon } from 'lucide-react'
import {
  Cake,
  ChefHat,
  Cookie,
  Croissant,
  CupSoda,
  Donut,
  Milk,
  Sparkles,
  Wheat,
} from 'lucide-react'
import { brand } from '../../data/brand'
import { Marquee } from '../effects/Marquee'

const items: { label: string; icon: LucideIcon }[] = [
  { label: 'Jar Sweets', icon: Donut },
  { label: 'Special Khari', icon: Croissant },
  { label: 'Bento Cakes', icon: Cake },
  { label: 'Cream Rolls', icon: Cookie },
  { label: 'Fresh Bread', icon: Wheat },
  { label: 'Bombay Khari', icon: Croissant },
  { label: 'Veg Puffs', icon: ChefHat },
  { label: 'Biscuits', icon: Cookie },
  { label: 'Dairy & Lassi', icon: Milk },
  { label: 'Counter Snacks', icon: CupSoda },
  { label: 'Donuts', icon: Donut },
  { label: `Since ${brand.since}`, icon: Sparkles },
]

function MarqueePill({ label, icon: Icon }: { label: string; icon: LucideIcon }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-cream/40 bg-cream/15 px-5 py-2.5 font-display text-base italic text-cream backdrop-blur-sm">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream/25 text-cream">
        <Icon size={16} strokeWidth={2} aria-hidden />
      </span>
      {label}
    </span>
  )
}

export function ProductMarquee() {
  return (
    <section className="border-y border-orange/10 bg-orange py-4">
      <Marquee speed="slow">
        {items.map((item) => (
          <MarqueePill key={item.label} {...item} />
        ))}
      </Marquee>
    </section>
  )
}
