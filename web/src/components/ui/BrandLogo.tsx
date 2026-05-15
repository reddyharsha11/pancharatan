import { useState } from 'react'
import { brand } from '../../data/brand'
import { Skeleton } from './Skeleton'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  showRing?: boolean
}

const sizes = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-16 w-16',
}

export function BrandLogo({ size = 'md', showRing = true }: BrandLogoProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`relative ${sizes[size]}`}>
      {!loaded && <Skeleton rounded="full" className="absolute inset-0" />}
      <img
        src={brand.logo}
        alt={`${brand.name} logo`}
        className={`h-full w-full object-contain transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${showRing ? 'rounded-full ring-2 ring-orange/20' : ''}`}
        onLoad={() => setLoaded(true)}
      />
    </div>
  )
}
