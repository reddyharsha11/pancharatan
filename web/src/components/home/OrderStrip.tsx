import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Instagram, MapPin, Phone } from 'lucide-react'
import { brand } from '../../data/brand'

type Channel = {
  icon: LucideIcon
  title: string
  text: string
  cta: string
  style: string
  external?: boolean
  href?: string
  to?: string
}

const channels: Channel[] = [
  {
    icon: Phone,
    title: 'Call to order',
    text: `Dial ${brand.phones[1]} for khari, snacks & cakes.`,
    href: `tel:${brand.phones[1]}`,
    cta: 'Call now',
    style: 'from-orange to-orange-deep text-white',
    external: true,
  },
  {
    icon: MapPin,
    title: 'Walk in',
    text: 'Pick up fresh from our Sultan Bazaar counter.',
    to: '/contact',
    cta: 'Get directions',
    style: 'from-cream to-cream-mid text-ink border border-orange/15',
  },
  {
    icon: Instagram,
    title: 'Follow us',
    text: brand.social.instagram,
    href: 'https://instagram.com/panchratanbakery',
    cta: 'Instagram',
    style: 'from-ink to-ink/90 text-cream',
    external: true,
  },
]

const cardClass =
  'group flex h-full flex-col rounded-[1.75rem] bg-gradient-to-br p-6 shadow-lg transition hover:-translate-y-1'

function ChannelCard({ ch }: { ch: Channel }) {
  const Icon = ch.icon
  const body = (
    <>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
        <Icon size={22} />
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold">{ch.title}</h3>
      <p className="mt-2 flex-1 text-sm opacity-90">{ch.text}</p>
      <span className="mt-5 inline-flex text-sm font-bold underline-offset-4 group-hover:underline">
        {ch.cta} →
      </span>
    </>
  )

  if (ch.to) {
    return (
      <Link to={ch.to} className={`${cardClass} ${ch.style}`}>
        {body}
      </Link>
    )
  }

  return (
    <a
      href={ch.href}
      className={`${cardClass} ${ch.style}`}
      {...(ch.external && ch.href?.startsWith('http')
        ? { target: '_blank', rel: 'noreferrer' }
        : {})}
    >
      {body}
    </a>
  )
}

export function OrderStrip() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-xs font-bold uppercase tracking-[0.35em] text-orange"
      >
        How to reach us
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-2 text-center font-display text-3xl font-semibold text-ink sm:text-4xl"
      >
        Order your favourites
      </motion.h2>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {channels.map((ch, i) => (
          <motion.div
            key={ch.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <ChannelCard ch={ch} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
