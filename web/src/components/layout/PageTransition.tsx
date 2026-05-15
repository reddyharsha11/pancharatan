import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import {
  AboutPageSkeleton,
  ContactPageSkeleton,
  GalleryPageSkeleton,
  HomePageSkeleton,
  MenuPageSkeleton,
} from '../skeletons/PageSkeletons'

const skeletonByPath: Record<string, ReactNode> = {
  '/': <HomePageSkeleton />,
  '/menu': <MenuPageSkeleton />,
  '/gallery': <GalleryPageSkeleton />,
  '/about': <AboutPageSkeleton />,
  '/contact': <ContactPageSkeleton />,
}

interface PageTransitionProps {
  children: ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation()
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    setShowContent(false)
    const timer = window.setTimeout(() => setShowContent(true), 280)
    return () => window.clearTimeout(timer)
  }, [pathname])

  const fallback = skeletonByPath[pathname] ?? <HomePageSkeleton />

  return (
    <Suspense fallback={fallback}>
      {showContent ? children : fallback}
    </Suspense>
  )
}
