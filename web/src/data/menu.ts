export type PriceUnit = 'pc' | 'kg' | 'box' | 'each' | '250g' | '500g' | '200g' | '400g'

export interface MenuItem {
  id: string
  name: string
  price: number
  unit?: PriceUnit
  priceAlt?: number
  priceKg?: number
  badge?: string
  popular?: boolean
}

export interface MenuCategory {
  id: string
  title: string
  subtitle?: string
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'snacks',
    title: 'Snacks',
    subtitle: 'Fresh from the counter',
    items: [
      { id: 'sn1', name: 'Veg. Puff', price: 30, unit: 'pc', popular: true },
      { id: 'sn2', name: 'Bake Samosa', price: 30, unit: 'pc' },
      { id: 'sn3', name: 'Mini Burger', price: 30, unit: 'pc' },
      { id: 'sn4', name: 'Mini Pizza', price: 30, unit: 'pc' },
      { id: 'sn5', name: 'Paneer Puff', price: 60, unit: 'pc' },
      { id: 'sn6', name: 'Cheese Burger', price: 80, unit: 'pc' },
      { id: 'sn7', name: 'Mutter Puff', price: 40, unit: 'pc' },
      { id: 'sn8', name: 'Jain Puff', price: 30, unit: 'pc' },
      { id: 'sn9', name: 'Bake Kachori', price: 25, unit: 'pc' },
      { id: 'sn10', name: 'Dilkush', price: 30, unit: 'pc' },
      { id: 'sn11', name: 'Cream Roll', price: 30, unit: 'pc', popular: true },
      { id: 'sn12', name: 'Large Pizza', price: 150, unit: 'pc' },
    ],
  },
  {
    id: 'khari',
    title: 'Khari',
    subtitle: '250g / 500g',
    items: [
      { id: 'k1', name: 'Bombay Khari', price: 100, priceAlt: 200, unit: '250g', popular: true },
      { id: 'k2', name: 'Plain Khari', price: 100, priceAlt: 200, unit: '250g' },
      { id: 'k3', name: 'Jeera Khari', price: 100, priceAlt: 200, unit: '250g' },
      { id: 'k4', name: 'Ajwain Khari', price: 100, priceAlt: 200, unit: '250g' },
      { id: 'k5', name: 'Masala Khari', price: 110, unit: '250g' },
      { id: 'k6', name: 'Cheese Khari', price: 110, unit: '250g' },
      { id: 'k7', name: 'Methi Khari', price: 110, unit: '250g' },
    ],
  },
  {
    id: 'biscuits',
    title: 'Biscuits',
    subtitle: '200g / 400g packs',
    items: [
      { id: 'bi1', name: 'Fruit Biscuits', price: 100, priceAlt: 200, unit: '200g' },
      { id: 'bi2', name: 'Kaju Biscuits', price: 120, priceAlt: 240, unit: '200g' },
      { id: 'bi3', name: 'Chocolate Biscuits', price: 130, priceAlt: 260, unit: '200g', popular: true },
      { id: 'bi4', name: 'Kesar Pista', price: 150, priceAlt: 300, unit: '200g' },
      { id: 'bi5', name: 'ChocoChips', price: 135, priceAlt: 270, unit: '200g' },
      { id: 'bi6', name: 'Om (Osmania)', price: 90, priceAlt: 180, unit: '200g' },
      { id: 'bi7', name: 'Aata Cookies', price: 110, priceAlt: 220, unit: '200g' },
    ],
  },
  {
    id: 'chocolates',
    title: 'Chocolates & Bites',
    items: [
      { id: 'c1', name: 'Marie Gold Chocolate', price: 20, unit: 'pc' },
      { id: 'c2', name: 'Indian Ferrero Rocher', price: 30, unit: 'pc', popular: true },
      { id: 'c3', name: 'Fancy Lollipop', price: 35, unit: 'pc' },
      { id: 'c4', name: 'Caramel', price: 15, unit: 'pc' },
      { id: 'c5', name: 'Gulkand', price: 15, unit: 'pc' },
      { id: 'c6', name: 'Kaju', price: 15, unit: 'pc' },
      { id: 'c7', name: 'Coconut', price: 15, unit: 'pc' },
      { id: 'c8', name: 'Coffee', price: 15, unit: 'pc' },
      { id: 'c9', name: 'Oreo Dip', price: 20, unit: 'pc', badge: 'Jar favourite' },
    ],
  },
  {
    id: 'cakes-pastries',
    title: 'Cakes & Pastries',
    subtitle: 'Per piece · per kg',
    items: [
      { id: 'p1', name: 'Pineapple', price: 70, priceKg: 1200, unit: 'pc' },
      { id: 'p2', name: 'Butterscotch', price: 70, priceKg: 1200, unit: 'pc' },
      { id: 'p3', name: 'Rasmalai', price: 80, priceKg: 1300, unit: 'pc', popular: true },
      { id: 'p4', name: 'Black Forest', price: 80, priceKg: 1300, unit: 'pc' },
      { id: 'p5', name: 'Red Velvet', price: 100, priceKg: 1500, unit: 'pc', badge: 'Bestseller' },
      { id: 'p6', name: 'Choco Truffle', price: 90, priceKg: 1500, unit: 'pc' },
      { id: 'p7', name: 'Fresh Fruit', price: 160, priceKg: 1500, unit: 'pc' },
    ],
  },
  {
    id: 'bento',
    title: 'Bento Cakes',
    items: [
      { id: 'b1', name: 'Fruit Fancy', price: 140, unit: 'pc' },
      { id: 'b2', name: 'Honey Almond', price: 150, unit: 'pc' },
      { id: 'b3', name: 'Ferrero Rocher Bento', price: 160, unit: 'pc', popular: true },
      { id: 'b4', name: 'Chocolate', price: 140, unit: 'pc' },
    ],
  },
  {
    id: 'dairy',
    title: 'Dairy',
    items: [
      { id: 'da1', name: 'Curd (kg)', price: 130, unit: 'kg' },
      { id: 'da2', name: 'Milk (Litre)', price: 100, unit: 'each' },
      { id: 'da3', name: 'Paneer (kg)', price: 560, unit: 'kg' },
      { id: 'da4', name: 'Lassi', price: 60, unit: 'pc' },
      { id: 'da5', name: 'Badam Milk', price: 50, unit: 'pc' },
    ],
  },
  {
    id: 'breads',
    title: 'Breads & Toast',
    items: [
      { id: 'br1', name: 'Plain Bread', price: 55, unit: 'pc' },
      { id: 'br2', name: 'Milk Bread', price: 60, unit: 'pc' },
      { id: 'br3', name: 'Sandwich Bread', price: 110, unit: 'pc' },
      { id: 'br4', name: 'Pav', price: 50, unit: 'pc' },
      { id: 'br5', name: 'Plain Toast', price: 55, priceAlt: 110, unit: '200g' },
    ],
  },
]

export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function formatItemPrice(item: MenuItem): string {
  if (item.priceKg) {
    return `${formatPrice(item.price)} / pc · ${formatPrice(item.priceKg)} / kg`
  }
  if (item.priceAlt) {
    const u = item.unit ?? 'pack'
    return `${formatPrice(item.price)} / ${u} · ${formatPrice(item.priceAlt)} / 500g or 400g`
  }
  const unitLabel =
    item.unit === 'kg'
      ? '/ kg'
      : item.unit === 'box'
        ? '/ box'
        : item.unit === '250g' || item.unit === '200g'
          ? ` / ${item.unit}`
          : '/ pc'
  return `${formatPrice(item.price)}${unitLabel}`
}
