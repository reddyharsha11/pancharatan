import type { CSSProperties } from 'react'

interface SkeletonProps {
  className?: string
  style?: CSSProperties
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | 'full' | '2xl' | '3xl' | 'none'
}

const roundedMap = {
  sm: 'rounded-md',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  xl: 'rounded-2xl',
  '2xl': 'rounded-[1.5rem]',
  '3xl': 'rounded-[2rem]',
  full: 'rounded-full',
  none: 'rounded-none',
}

export function Skeleton({ className = '', style, rounded = 'lg' }: SkeletonProps) {
  return (
    <div
      className={`skeleton-shimmer bg-orange-soft/60 ${roundedMap[rounded]} ${className}`}
      style={style}
      aria-hidden
    />
  )
}
