import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { googleReviews } from '../../data/reviews'
import { SectionHeading } from '../ui/SectionHeading'

function Stars({ count }: { count: number }) {
  return (
    <span className="flex gap-0.5 text-amber-400" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < count ? 'fill-amber-400 text-amber-400' : 'fill-none text-amber-400/35'}
        />
      ))}
    </span>
  )
}

export function GoogleReviewsSlider() {
  const [index, setIndex] = useState(0)
  const review = googleReviews[index]

  function go(delta: number) {
    setIndex((i) => (i + delta + googleReviews.length) % googleReviews.length)
  }

  return (
    <section className="border-y border-orange/10 bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Google reviews"
          title="What customers say"
          subtitle="Real voices from Sultan Bazaar — swipe or use arrows to read more."
          align="center"
        />

        <div className="relative mx-auto mt-12 max-w-3xl">
          <button
            type="button"
            onClick={() => go(-1)}
            className="absolute -left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-orange/20 bg-white text-orange shadow-md transition hover:bg-orange hover:text-white sm:-left-14"
            aria-label="Previous review"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={() => go(1)}
            className="absolute -right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-orange/20 bg-white text-orange shadow-md transition hover:bg-orange hover:text-white sm:-right-14"
            aria-label="Next review"
          >
            <ChevronRight size={22} />
          </button>

          <AnimatePresence mode="wait">
            <motion.article
              key={review.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="rounded-[1.75rem] border border-orange/12 bg-white px-6 py-8 shadow-[0_16px_50px_-20px_rgba(234,88,12,0.25)] sm:px-10 sm:py-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-green-500 font-bold text-white">
                    G
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{review.name}</p>
                    <p className="text-xs text-ink-soft">{review.date}</p>
                  </div>
                </div>
                <Stars count={review.rating} />
              </div>
              <p className="mt-6 text-base leading-relaxed text-ink-muted sm:text-lg">
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="mt-4 text-xs font-medium text-ink-soft">Posted on Google</p>
            </motion.article>
          </AnimatePresence>

          <div className="mt-6 flex justify-center gap-2">
            {googleReviews.map((r, i) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-8 bg-orange' : 'w-2 bg-orange/25 hover:bg-orange/50'
                }`}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
