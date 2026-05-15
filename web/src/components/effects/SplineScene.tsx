import { Suspense, lazy, useState } from 'react'
import { motion } from 'framer-motion'

const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
  fallbackLabel?: string
}

function OrangeFallback({ label }: { label: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-orange-soft via-cream to-orange/20">
      <motion.div
        className="h-32 w-32 rounded-[2rem] border-2 border-orange/30 bg-cream shadow-xl animate-float-soft"
        style={{ boxShadow: '0 24px 60px -12px rgba(249,115,22,0.4)' }}
      />
      <p className="absolute bottom-5 text-xs font-bold uppercase tracking-[0.25em] text-orange-deep/70">
        {label}
      </p>
    </div>
  )
}

export function SplineScene({ scene, className = '', fallbackLabel = '3D' }: SplineSceneProps) {
  const [ready, setReady] = useState(false)

  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] ${className}`}>
      {!ready && (
        <div className="absolute inset-0 z-10">
          <OrangeFallback label={fallbackLabel} />
        </div>
      )}
      <Suspense fallback={<OrangeFallback label={fallbackLabel} />}>
        <Spline scene={scene} className="h-full w-full" onLoad={() => setReady(true)} />
      </Suspense>
    </div>
  )
}
