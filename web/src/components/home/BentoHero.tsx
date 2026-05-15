import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { brand } from '../../data/brand'
import { heroImage, khariImage } from '../../lib/images'
import { BrandLogo } from '../ui/BrandLogo'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'

export function BentoHero() {
  return (
    <section className="relative mx-auto max-w-[1400px] overflow-hidden px-4 pb-16 pt-6 sm:px-6 lg:px-10">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange/15 blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-center gap-3"
          >
            <BrandLogo size="lg" />
            <div>
              <p className="font-display text-xl font-semibold text-ink">{brand.name}</p>
              <p className="text-xs font-medium uppercase tracking-widest text-orange">
                Est. {brand.since}
              </p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-xs font-bold uppercase tracking-[0.35em] text-orange"
          >
            Sultan Bazaar · Hyderabad
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-[clamp(2.5rem,6vw,4.25rem)] font-semibold leading-[1.02] tracking-tight text-ink"
          >
            {brand.tagline}
            <span className="mt-2 block text-gradient-orange italic">Since {brand.since}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-5 text-lg leading-relaxed text-ink-muted"
          >
            {brand.subtitle} — jar sweets, khari, biscuits & counter snacks from our real shop floor.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link to="/menu" className="btn-primary">
              View Menu <ArrowUpRight size={18} />
            </Link>
            <Link to="/gallery" className="btn-ghost">
              Store Gallery
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.34 }}
            className="mt-6 flex items-center gap-2 text-sm text-ink-soft"
          >
            <MapPin size={14} className="text-orange" />
            Beside Dilshad Plaza
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.12, duration: 0.6 }}
          className="relative"
        >
          <div className="relative mx-auto aspect-[5/4] max-h-[min(340px,50vh)] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-[0_24px_60px_-16px_rgba(234,88,12,0.35)] ring-1 ring-orange/15 sm:max-w-md">
            <ImageWithSkeleton
              src={heroImage}
              alt="Jar sweets counter"
              fill
              rounded="3xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-4 font-display text-lg italic text-cream">
              Jar sweets & donuts
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
            className="absolute -bottom-3 -left-2 hidden aspect-square w-24 overflow-hidden rounded-xl border-4 border-cream shadow-lg sm:block lg:-left-6 lg:w-28"
          >
            <ImageWithSkeleton src={khariImage} alt="Khari" fill rounded="2xl" loading="lazy" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
