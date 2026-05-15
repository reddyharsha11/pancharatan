/** Store & product photos only — printed menu scans excluded */

const ALL_FILES = [
  'WhatsApp Image 2026-05-14 at 9.34.37 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.34.40 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.34.44 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.34.45 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.34.47 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.17 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.20 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.24 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.25 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.45 PM (1).jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.45 PM (2).jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.45 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.46 PM (1).jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.46 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.47 PM (1).jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.47 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.48 PM.jpeg',
  'WhatsApp Image 2026-05-14 at 9.37.49 PM.jpeg',
] as const

export type GalleryCategory = 'all' | 'store' | 'sweets' | 'khari' | 'counter' | 'exterior'

export function imagePath(filename: string): string {
  return `/images/${encodeURIComponent(filename)}`
}

export const heroImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.45 PM.jpeg')
export const sweetsJarImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.45 PM (1).jpeg')
export const donutsImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.45 PM (2).jpeg')
export const billingImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.46 PM.jpeg')
export const counterImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.46 PM (1).jpeg')
export const khariImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.48 PM.jpeg')
export const khariWideImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.17 PM.jpeg')
export const biscuitsImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.47 PM.jpeg')
export const biscuitsAltImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.47 PM (1).jpeg')
export const interiorImage = imagePath('WhatsApp Image 2026-05-14 at 9.34.40 PM.jpeg')
export const snacksImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.25 PM.jpeg')
export const storeFrontImage = imagePath('WhatsApp Image 2026-05-14 at 9.34.44 PM.jpeg')
export const displayImage = imagePath('WhatsApp Image 2026-05-14 at 9.37.49 PM.jpeg')

const FILE_META: Record<string, { category: GalleryCategory; title: string; span?: GalleryItem['span'] }> = {
  '9.34.44': { category: 'exterior', title: 'Storefront', span: 'hero' },
  '9.34.40': { category: 'store', title: 'Two-floor bakery', span: 'hero' },
  '9.37.45 PM.jpeg': { category: 'sweets', title: 'Jar sweets counter', span: 'hero' },
  '9.37.45 PM (1)': { category: 'sweets', title: 'Flavoured jars', span: 'tall' },
  '9.37.45 PM (2)': { category: 'sweets', title: 'Donut display', span: 'wide' },
  '9.37.48': { category: 'khari', title: 'Special Khari shelves', span: 'hero' },
  '9.37.49': { category: 'khari', title: 'Khari & biscuits aisle', span: 'wide' },
  '9.37.47 PM.jpeg': { category: 'khari', title: 'Biscuits neon sign', span: 'tall' },
  '9.37.47 PM (1)': { category: 'khari', title: 'Premium biscuit packs', span: 'normal' },
  '9.37.17': { category: 'khari', title: 'Khari & biscuit wall', span: 'wide' },
  '9.37.46 PM.jpeg': { category: 'counter', title: 'Billing counter', span: 'tall' },
  '9.37.46 PM (1)': { category: 'counter', title: 'Pastry & snack case', span: 'normal' },
  '9.37.25': { category: 'counter', title: 'Snacks section', span: 'wide' },
  '9.37.24': { category: 'store', title: 'Retail shelves', span: 'normal' },
  '9.37.20': { category: 'store', title: 'In-store display', span: 'normal' },
  '9.37.19': { category: 'store', title: 'Product wall', span: 'normal' },
  '9.34.37': { category: 'store', title: 'Shop interior', span: 'normal' },
  '9.34.45': { category: 'store', title: 'Bakery aisle', span: 'normal' },
  '9.34.47': { category: 'store', title: 'Fresh counter', span: 'normal' },
}

function metaForFile(file: string) {
  for (const [key, meta] of Object.entries(FILE_META)) {
    if (file.includes(key)) return meta
  }
  return { category: 'store' as GalleryCategory, title: 'Pancharatan store', span: 'normal' as const }
}

export interface GalleryItem {
  id: string
  src: string
  alt: string
  title: string
  category: GalleryCategory
  span: 'tall' | 'wide' | 'hero' | 'normal'
}

export const galleryItems: GalleryItem[] = ALL_FILES.map((file, i) => {
  const meta = metaForFile(file)
  return {
    id: `img-${i}`,
    src: imagePath(file),
    alt: meta.title,
    title: meta.title,
    category: meta.category,
    span: meta.span ?? 'normal',
  }
})

/** Maps menu category ids → best matching store photo */
export const menuCategoryPhotos: Record<
  string,
  { src: string; accent: string; description: string }
> = {
  snacks: {
    src: counterImage,
    accent: 'from-orange to-orange-deep',
    description: 'Hot puffs, pizzas & cream rolls',
  },
  khari: {
    src: khariWideImage,
    accent: 'from-amber-500 to-orange-deep',
    description: 'Bombay, jeera & masala khari',
  },
  biscuits: {
    src: biscuitsAltImage,
    accent: 'from-yellow-500 to-orange',
    description: 'Fruit, kaju & kesar packs',
  },
  chocolates: {
    src: sweetsJarImage,
    accent: 'from-orange-light to-orange',
    description: 'Jar flavours & lollipops',
  },
  'cakes-pastries': {
    src: donutsImage,
    accent: 'from-rose-400 to-orange',
    description: 'Pastries, cakes & puddings',
  },
  bento: {
    src: donutsImage,
    accent: 'from-pink-400 to-orange-deep',
    description: 'Personal celebration cakes',
  },
  dairy: {
    src: snacksImage,
    accent: 'from-sky-400 to-orange',
    description: 'Milk, curd, paneer & lassi',
  },
  breads: {
    src: displayImage,
    accent: 'from-amber-300 to-orange-deep',
    description: 'Fresh loaves, pav & toast',
  },
}

export const showcaseCategories = [
  {
    id: 'sweets',
    title: 'Jar Sweets',
    image: heroImage,
    href: '/menu#chocolates',
    count: '15+ flavours',
  },
  {
    id: 'khari',
    title: 'Special Khari',
    image: khariImage,
    href: '/menu#khari',
    count: '7 varieties',
  },
  {
    id: 'biscuits',
    title: 'Biscuits',
    image: biscuitsImage,
    href: '/menu#biscuits',
    count: '20+ packs',
  },
  {
    id: 'snacks',
    title: 'Counter Snacks',
    image: counterImage,
    href: '/menu#snacks',
    count: 'Fresh daily',
  },
]
