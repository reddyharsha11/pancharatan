import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { brand } from '../data/brand'
import { menuCategories } from '../data/menu'
import { billingImage, khariImage, snacksImage } from '../lib/images'
import { BentoHero } from '../components/home/BentoHero'
import { CategoryShowcase } from '../components/home/CategoryShowcase'
import { StoreStats } from '../components/home/StoreStats'
import { TrustBadges } from '../components/home/TrustBadges'
import { AisleScroller } from '../components/home/AisleScroller'
import { CelebrationBento } from '../components/home/CelebrationBento'
import { ExperienceGrid } from '../components/home/ExperienceGrid'
import { BrandStoryTimeline } from '../components/home/BrandStoryTimeline'
import { GoogleReviewsSlider } from '../components/home/GoogleReviewsSlider'
import { GalleryPreview } from '../components/home/GalleryPreview'
import { OrderStrip } from '../components/home/OrderStrip'
import { VisitBanner } from '../components/home/VisitBanner'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ImageWithSkeleton } from '../components/ui/ImageWithSkeleton'
import { MenuCard } from '../components/menu/MenuCard'
import { ProductMarquee } from '../components/home/ProductMarquee'

const featured = menuCategories
  .flatMap((c) =>
    c.items.filter((i) => i.popular).slice(0, 2).map((item) => ({ item, categoryId: c.id, title: c.title })),
  )
  .slice(0, 6)

export function HomePage() {
  return (
    <>
      <BentoHero />
      <StoreStats />
      <TrustBadges />

      <ProductMarquee />

      <CategoryShowcase />
      <AisleScroller />

      <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Chef picks"
          title="Popular right now"
          subtitle="Real counter photos on every card — tap the phone icon to order."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(({ item, categoryId, title }, i) => (
            <MenuCard
              key={item.id}
              item={item}
              categoryId={categoryId}
              categoryTitle={title}
              index={i}
              compact
            />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/menu" className="btn-primary">
            Browse full menu
          </Link>
        </div>
      </section>

      <CelebrationBento />

      <section className="bg-cream-mid py-24">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[3/2] max-h-[260px] overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-20px_rgba(234,88,12,0.35)] sm:max-h-[280px]"
          >
            <ImageWithSkeleton src={khariImage} alt="Khari display" fill rounded="3xl" loading="lazy" />
            <div className="absolute -bottom-4 -right-4 z-10 rounded-2xl bg-orange px-5 py-3 font-display text-lg italic text-white shadow-lg">
              Special Khari
            </div>
          </motion.div>
          <SectionHeading
            eyebrow="In store"
            title="Gold shelves & neon signs"
            subtitle="Khari, biscuits, billing counter & snack cases — photographed in your actual shop."
          />
        </div>
      </section>

      <BrandStoryTimeline />
      <GoogleReviewsSlider />
      <ExperienceGrid />
      <GalleryPreview />
      <OrderStrip />

      <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10">
        <div className="grid gap-4 md:grid-cols-2">
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group overflow-hidden rounded-[2rem]"
          >
            <div className="relative h-48 md:h-52">
              <ImageWithSkeleton
                src={billingImage}
                alt="Billing counter"
                fill
                rounded="3xl"
                className="transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <figcaption className="neon-cursive -mt-12 relative z-10 px-6 pb-6 text-2xl text-orange">
              Billing Counter
            </figcaption>
          </motion.figure>
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group overflow-hidden rounded-[2rem]"
          >
            <div className="relative h-48 md:h-52">
              <ImageWithSkeleton
                src={snacksImage}
                alt="Snacks section"
                fill
                rounded="3xl"
                className="transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <figcaption className="neon-cursive -mt-12 relative z-10 px-6 pb-6 text-2xl text-orange">
              Snacks
            </figcaption>
          </motion.figure>
        </div>
        <p className="mt-8 text-center text-sm text-ink-muted">{brand.note}</p>
      </section>

      <VisitBanner />
    </>
  )
}
