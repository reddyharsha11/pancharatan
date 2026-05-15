import { motion } from 'framer-motion'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { brand } from '../data/brand'
import { billingImage } from '../lib/images'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ImageWithSkeleton } from '../components/ui/ImageWithSkeleton'

export function ContactPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-6 lg:px-10">
      <SectionHeading
        eyebrow="Visit"
        title="Come say hello"
        subtitle="Beside Dilshad Plaza — follow the warm orange glow."
        align="center"
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          className="card-soft space-y-6 p-8"
        >
          <div className="flex gap-4">
            <MapPin className="shrink-0 text-orange" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Address</p>
              <p className="mt-1 text-ink">{brand.address}</p>
            </div>
          </div>
          {brand.phones.map((phone) => (
            <a key={phone} href={`tel:${phone}`} className="flex gap-4 hover:text-orange">
              <Phone className="shrink-0 text-orange" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Phone</p>
                <p className="mt-1 font-semibold">{phone}</p>
              </div>
            </a>
          ))}
          <a href={`mailto:${brand.email}`} className="flex gap-4 hover:text-orange">
            <Mail className="shrink-0 text-orange" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Email</p>
              <p className="mt-1">{brand.email}</p>
            </div>
          </a>
          <div className="flex gap-4">
            <Clock className="shrink-0 text-orange" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Hours</p>
              <p className="mt-1">{brand.hours}</p>
            </div>
          </div>
          <p className="rounded-2xl bg-orange-soft px-4 py-3 text-sm text-orange-deep">
            {brand.social.instagram}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          className="overflow-hidden rounded-[2rem] shadow-xl"
        >
          <ImageWithSkeleton
            src={billingImage}
            alt="Billing counter"
            rounded="3xl"
            className="h-full min-h-[400px] w-full object-cover"
          />
        </motion.div>
      </div>

      <motion.div
        className="mt-12 overflow-hidden rounded-[2rem] border-2 border-orange/15"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <iframe
          title="Map"
          className="h-80 w-full border-0"
          loading="lazy"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806!2d78.48!3d17.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99dac93e9315%3A0x0!2sSultan%20Bazaar%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1"
        />
      </motion.div>
    </div>
  )
}
