import { motion } from 'framer-motion'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <motion.div
      className={`max-w-2xl ${alignClass}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-orange">{eyebrow}</p>
      )}
      <h2
        className={`font-display text-4xl font-semibold leading-tight sm:text-5xl ${
          light ? 'text-cream' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base sm:text-lg ${light ? 'text-cream/80' : 'text-ink-muted'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
