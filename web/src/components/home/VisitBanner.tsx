import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Phone } from 'lucide-react'
import { brand } from '../../data/brand'
import { storeFrontImage } from '../../lib/images'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'

export function VisitBanner() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative min-h-0 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-orange via-orange-deep to-amber-600 p-6 sm:p-10 lg:p-12"
      >
        <div className="pointer-events-none absolute inset-0 max-h-full">
          <ImageWithSkeleton
            src={storeFrontImage}
            alt=""
            fill
            rounded="3xl"
            className="opacity-25 mix-blend-overlay"
            loading="lazy"
          />
        </div>
        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="text-cream">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-soft">Visit us</p>
            <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
              Ready for fresh khari & jar sweets?
            </h2>
            <p className="mt-4 max-w-md text-cream/90">{brand.address}</p>
            <p className="mt-2 text-sm text-cream/80">{brand.hours}</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-end">
            <a href={`tel:${brand.phones[1]}`} className="btn-primary !bg-cream !text-orange-deep !shadow-none">
              <Phone size={18} /> Call {brand.phones[1]}
            </a>
            <Link to="/contact" className="btn-ghost !border-cream/40 !bg-cream/10 !text-cream hover:!bg-cream/20">
              <MapPin size={18} /> Directions
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
