import { motion } from 'framer-motion'
import { brand } from '../../data/brand'
import { storeFrontImage } from '../../lib/images'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'
import { SectionHeading } from '../ui/SectionHeading'

const milestones = [
  { year: '1994', title: 'Doors open', text: 'Pancharatan starts serving Sultan Bazaar with vegetarian bakes.' },
  { year: '2000s', title: 'Khari legend', text: 'Bombay, jeera & masala khari become neighbourhood favourites.' },
  { year: 'Today', title: 'Two-floor experience', text: 'Ground-floor retail, mezzanine seating & neon-lit counters.' },
]

export function BrandStoryTimeline() {
  return (
    <section className="bg-cream-mid py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Our journey"
          title={`${brand.since} to today`}
          subtitle="Three decades beside Dilshad Plaza — same warmth, brighter displays."
          align="center"
        />

        <div className="relative mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="relative aspect-[4/3] max-h-[280px] overflow-hidden rounded-[2rem] shadow-xl sm:max-h-[300px] lg:max-h-[320px]">
            <ImageWithSkeleton
              src={storeFrontImage}
              alt="Pancharatan storefront"
              fill
              rounded="3xl"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            <p className="absolute bottom-6 left-6 font-display text-3xl italic text-cream">
              Beside Dilshad Plaza
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-orange via-orange/40 to-transparent md:left-5"
            />
            <ul className="space-y-10">
              {milestones.map((m, i) => (
                <motion.li
                  key={m.year}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-12 md:pl-14"
                >
                  <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-orange bg-cream font-display text-sm font-semibold text-orange-deep md:left-0.5">
                    {m.year.slice(2)}
                  </span>
                  <p className="text-xs font-bold uppercase tracking-widest text-orange">{m.year}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{m.text}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
