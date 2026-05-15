import { useEffect, useState, type ImgHTMLAttributes } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Skeleton } from './Skeleton'

type Rounded = 'sm' | 'md' | 'lg' | 'xl' | 'full' | '2xl' | '3xl' | 'none'

interface ImageWithSkeletonProps extends ImgHTMLAttributes<HTMLImageElement> {
  skeletonClassName?: string
  rounded?: Rounded
  /** Parent must have size; image fills the box (fixes absolute-img collapse) */
  fill?: boolean
}

export function ImageWithSkeleton({
  className = '',
  skeletonClassName = '',
  rounded = '2xl',
  fill = false,
  alt = '',
  src,
  ...props
}: ImageWithSkeletonProps) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!src) return
    setLoaded(false)
    const img = new Image()
    img.src = src
    if (img.complete) setLoaded(true)
    else {
      img.onload = () => setLoaded(true)
      img.onerror = () => setLoaded(true)
    }
  }, [src])

  const wrapperClass = fill
    ? `relative h-full w-full overflow-hidden ${skeletonClassName}`
    : `relative overflow-hidden ${skeletonClassName}`

  const imgClass = fill
    ? `h-full w-full object-cover ${className}`
    : className

  return (
    <div className={wrapperClass}>
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="skel"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 z-10"
          >
            <Skeleton rounded={rounded} className="h-full w-full" />
          </motion.div>
        )}
      </AnimatePresence>
      <img
        {...props}
        src={src}
        alt={alt}
        className={`${imgClass} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </div>
  )
}
