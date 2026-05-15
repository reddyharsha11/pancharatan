import type { LucideIcon } from 'lucide-react'
import { Cake, Cookie, Croissant, Donut, Sparkles, Wheat } from 'lucide-react'

interface DecorativeIconsProps {
  className?: string
  density?: 'light' | 'rich'
}

/** Floating bakery icons for card/section backgrounds (Pinterest-style) */
export function DecorativeIcons({ className = '', density = 'light' }: DecorativeIconsProps) {
  const positions: { Icon: LucideIcon; className: string }[] =
    density === 'rich'
      ? [
          { Icon: Croissant, className: 'left-[6%] top-[8%] h-9 w-9 rotate-12' },
          { Icon: Cookie, className: 'right-[10%] top-[12%] h-7 w-7 -rotate-6' },
          { Icon: Cake, className: 'left-[18%] bottom-[14%] h-8 w-8 -rotate-12' },
          { Icon: Donut, className: 'right-[6%] bottom-[18%] h-10 w-10 rotate-6' },
          { Icon: Wheat, className: 'right-[28%] top-[42%] h-6 w-6 rotate-45 opacity-40' },
          { Icon: Sparkles, className: 'left-[42%] top-[6%] h-5 w-5 opacity-50' },
        ]
      : [
          { Icon: Croissant, className: 'right-[8%] top-[10%] h-8 w-8 rotate-12 opacity-25' },
          { Icon: Cookie, className: 'left-[6%] bottom-[12%] h-7 w-7 -rotate-12 opacity-20' },
          { Icon: Donut, className: 'right-[20%] bottom-[8%] h-9 w-9 rotate-6 opacity-15' },
        ]

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {positions.map(({ Icon, className: pos }, i) => (
        <Icon key={i} className={`absolute text-orange/30 ${pos}`} strokeWidth={1.25} />
      ))}
    </div>
  )
}
