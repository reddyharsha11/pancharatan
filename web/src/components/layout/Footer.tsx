import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { brand } from '../../data/brand'
import { BrandLogo } from '../ui/BrandLogo'

export function Footer() {
  return (
    <footer className="mt-20 border-t border-orange/15 bg-orange-soft/50">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo size="md" />
            <p className="font-display text-3xl font-semibold text-orange-deep">{brand.name}</p>
          </div>
          <p className="mt-1 text-sm text-ink-muted">{brand.subtitle}</p>
          <p className="mt-4 font-display text-lg italic text-ink">{brand.tagline}</p>
        </div>

        <div className="space-y-3 text-sm text-ink-muted">
          <p className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0 text-orange" />
            {brand.address}
          </p>
          {brand.phones.map((phone) => (
            <a key={phone} href={`tel:${phone}`} className="flex items-center gap-2 hover:text-orange">
              <Phone size={16} className="text-orange" />
              {phone}
            </a>
          ))}
          <a href={`mailto:${brand.email}`} className="flex items-center gap-2 hover:text-orange">
            <Mail size={16} className="text-orange" />
            {brand.email}
          </a>
        </div>

        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-orange">Explore</p>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li><Link to="/menu" className="hover:text-orange">Menu</Link></li>
            <li><Link to="/gallery" className="hover:text-orange">Gallery</Link></li>
            <li><Link to="/about" className="hover:text-orange">About</Link></li>
            <li><Link to="/contact" className="hover:text-orange">Visit</Link></li>
          </ul>
          <p className="mt-6 text-xs text-ink-soft">{brand.hours}</p>
        </div>
      </div>
      <div className="border-t border-orange/10 py-6 text-center text-xs text-ink-soft">
        © {new Date().getFullYear()} {brand.name}. Hyderabad.
      </div>
    </footer>
  )
}
