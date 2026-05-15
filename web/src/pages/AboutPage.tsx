import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { brand } from '../data/brand'
import { heroImage, interiorImage, snacksImage, storeFrontImage } from '../lib/images'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ImageWithSkeleton } from '../components/ui/ImageWithSkeleton'
import { VisitBanner } from '../components/home/VisitBanner'

const values = [
  { title: 'Fresh daily', text: 'Counter snacks, breads & pastries baked through the day.' },
  { title: 'Family legacy', text: `Serving Hyderabad since ${brand.since} with vegetarian recipes.` },
  { title: 'Premium display', text: 'Gold shelving, neon signs & glass cases — as in your photos.' },
]

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-8 sm:px-6 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-4 md:grid-cols-3 md:grid-rows-2 md:gap-5"
      >
        <div className="card-soft flex flex-col justify-end p-8 md:col-span-2 md:row-span-2">
          <SectionHeading
            eyebrow="Our story"
            title={`${brand.name} since ${brand.since}`}
            subtitle={`${brand.subtitle} — ${brand.tagline}. A landmark beside Dilshad Plaza where generations pick up khari, jar sweets & celebration cakes.`}
          />
          <Link to="/menu" className="btn-primary mt-8 w-fit">
            See menu
          </Link>
        </div>
        <ImageWithSkeleton
          src={heroImage}
          alt="Sweets"
          rounded="3xl"
          className="h-56 rounded-[1.75rem] object-cover md:h-full"
        />
        <ImageWithSkeleton
          src={snacksImage}
          alt="Snacks"
          rounded="3xl"
          className="h-56 rounded-[1.75rem] object-cover md:h-full"
          loading="lazy"
        />
      </motion.div>

      <section className="mt-20 grid gap-6 md:grid-cols-3">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="card-float p-8"
          >
            <h3 className="font-display text-2xl font-semibold text-orange-deep">{v.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{v.text}</p>
          </motion.div>
        ))}
      </section>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-16 grid gap-4 lg:grid-cols-2"
      >
        <ImageWithSkeleton
          src={storeFrontImage}
          alt="Storefront"
          rounded="3xl"
          className="h-72 rounded-[2rem] object-cover lg:h-96"
          loading="lazy"
        />
        <ImageWithSkeleton
          src={interiorImage}
          alt="Interior"
          rounded="3xl"
          className="h-72 rounded-[2rem] object-cover lg:h-96"
          loading="lazy"
        />
      </motion.div>

      <VisitBanner />
    </div>
  )
}
