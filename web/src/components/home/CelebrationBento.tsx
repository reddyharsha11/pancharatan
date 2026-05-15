import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Cake, Gift } from 'lucide-react'
import { donutsImage, sweetsJarImage } from '../../lib/images'
import { ImageWithSkeleton } from '../ui/ImageWithSkeleton'
import { DecorativeIcons } from '../ui/DecorativeIcons'

export function CelebrationBento() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink">
        <DecorativeIcons density="rich" className="opacity-40" />
        <div className="grid lg:grid-cols-[1.1fr_1fr]">
          <div className="relative flex flex-col justify-center p-8 sm:p-12 lg:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-orange-light">Celebrations</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-cream sm:text-5xl">
              Bento cakes & pastry counter
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/75">
              Personal bento cakes, red velvet slices, rasmalai & donut jars — order by phone for
              birthdays and office treats.
            </p>
            <ul className="mt-8 space-y-3">
              {['Bento · ₹500 onwards', 'Pastries from the neon case', 'Jar sweets for gifting'].map(
                (line) => (
                  <li key={line} className="flex items-center gap-3 text-sm text-cream/90">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange/20 text-orange-light">
                      <Gift size={16} />
                    </span>
                    {line}
                  </li>
                ),
              )}
            </ul>
            <Link to="/menu#bento" className="btn-primary mt-10 w-fit !bg-orange">
              <Cake size={18} /> See cakes & pastries
            </Link>
          </div>

          <div className="relative grid min-h-[220px] grid-cols-2 gap-2 p-2 sm:gap-3 sm:p-3 lg:min-h-[280px]">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative col-span-2 row-span-1 overflow-hidden rounded-[1.5rem] sm:col-span-1 sm:row-span-2"
            >
              <ImageWithSkeleton src={sweetsJarImage} alt="Jar sweets" fill rounded="2xl" loading="lazy" />
              <span className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-xs font-bold text-orange-deep">
                Jar flavours
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="relative overflow-hidden rounded-[1.5rem]"
            >
              <ImageWithSkeleton src={donutsImage} alt="Donuts" fill rounded="2xl" loading="lazy" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.14 }}
              className="flex items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-orange to-orange-deep p-4 text-center"
            >
              <p className="font-display text-2xl italic text-cream">Made fresh daily</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
