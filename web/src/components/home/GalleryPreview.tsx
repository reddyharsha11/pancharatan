import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { galleryItems } from '../../lib/images'
import { SectionHeading } from '../ui/SectionHeading'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'

const preview = galleryItems.filter((i) => i.span === 'hero').slice(0, 3)

export function GalleryPreview() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Gallery"
          title="Inside our store"
          subtitle="Every image is from your shop — no menu scans."
        />
        <Link to="/gallery" className="btn-ghost shrink-0">
          See all photos
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-stretch">
        {preview.map((item, i) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <ImageWithSkeleton
                src={item.src}
                alt={item.title}
                fill
                rounded="2xl"
                className="object-cover object-center transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
            </div>
            <figcaption className="mt-3 px-1 text-sm font-semibold text-ink-muted transition group-hover:text-orange-deep">
              {item.title}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
