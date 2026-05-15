import type { ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
  speed?: 'slow' | 'normal'
}

export function Marquee({ children, speed = 'normal' }: MarqueeProps) {
  const duration = speed === 'slow' ? '50s' : '35s'

  return (
    <div
      className="overflow-hidden"
      style={{ maskImage: 'linear-gradient(90deg, transparent, black 6%, black 94%, transparent)' }}
    >
      <div className="flex w-max animate-marquee gap-4" style={{ animationDuration: duration }}>
        <div className="flex gap-4">{children}</div>
        <div className="flex gap-4" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
