import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { brand } from '../../data/brand'
import { BrandLogo } from '../ui/BrandLogo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Visit' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between rounded-full border border-orange/15 bg-cream/90 px-5 py-2.5 shadow-[0_4px_30px_-8px_rgba(249,115,22,0.25)] backdrop-blur-xl">
        <Link to="/" className="flex items-center gap-2.5">
          <BrandLogo size="sm" />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold text-ink sm:text-lg">{brand.name}</span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-ink-soft">
              Since {brand.since}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 md:flex">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-orange text-white shadow-md shadow-orange/30'
                      : 'text-ink-muted hover:bg-orange-soft hover:text-orange-deep'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/contact" className="btn-primary hidden !py-2.5 !px-5 text-xs md:inline-flex">
          Visit Store
        </Link>

        <button
          type="button"
          className="rounded-full p-2.5 text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="mx-auto mt-2 max-w-[1400px] rounded-3xl border border-orange/15 bg-cream p-4 shadow-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-2xl px-4 py-3 text-sm font-medium ${
                        isActive ? 'bg-orange text-white' : 'text-ink-muted'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
