import { motion } from 'framer-motion'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'
import { billingImage, interiorImage, storeFrontImage } from '../../lib/images'

const experiences = [
  {
    image: storeFrontImage,
    title: 'Walk in anytime',
    text: 'Glass-front store beside Dilshad Plaza — cream walls, gold signage, warm lights.',
  },
  {
    image: interiorImage,
    title: 'Two floors to explore',
    text: 'Mezzanine seating upstairs, full retail downstairs with dairy, breads & biscuits.',
  },
  {
    image: billingImage,
    title: 'Neon-lit counters',
    text: 'Billing, snacks & pastry cases — exactly like your photos, live in the shop.',
  },
]

export function ExperienceGrid() {
  return (
    <section className="bg-ink py-24 text-cream">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs font-bold uppercase tracking-[0.35em] text-orange-light"
        >
          The Pancharatan experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-3 text-center font-display text-4xl font-semibold sm:text-5xl"
        >
          More than a menu — a place
        </motion.h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white/5"
            >
              <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-52">
                <ImageWithSkeleton
                  src={exp.image}
                  alt={exp.title}
                  fill
                  rounded="none"
                  className="object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-semibold text-orange-light">{exp.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">{exp.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
        </div>
    </section>
  )
}
