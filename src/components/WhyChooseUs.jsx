import { motion } from 'framer-motion'

const FEATURES = [
  {
    title: 'Experienced Wedding Planners',
    description: 'A seasoned team that has orchestrated hundreds of flawless celebrations.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M14.5 14.5c2.6.3 4.5 2.6 4.5 5.5" />
      </svg>
    ),
  },
  {
    title: 'Premium Luxury Décor',
    description: 'Bespoke styling, florals, and lighting tailored to your vision.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <path d="M12 3l1.8 4.5L18 9l-4.2 1.5L12 15l-1.8-4.5L6 9l4.2-1.5L12 3z" />
        <path d="M19 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8L19 14z" />
      </svg>
    ),
  },
  {
    title: 'Affordable Luxury Packages',
    description: 'Curated packages that deliver elegance without compromise.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <path d="M20.6 12.3 12.7 20a1 1 0 0 1-1.4 0L3.6 12.3a2 2 0 0 1-.6-1.4V5a1 1 0 0 1 1-1h5.9a2 2 0 0 1 1.4.6l8.7 8.7a1 1 0 0 1 0 1.4z" />
        <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: 'Stress-Free Planning',
    description: 'We handle every detail so you can simply enjoy the moment.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <path d="M12 20s-7-4.3-9.3-8.7C1.3 8 3 5 6.3 5c1.9 0 3.3 1 4 2.3.7-1.3 2.1-2.3 4-2.3 3.3 0 5 3 4.3 6.3C19 15.7 12 20 12 20z" />
      </svg>
    ),
  },
]

const headingVariant = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function WhyChooseUs() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:grid-cols-2 md:gap-10 lg:px-12">
        <motion.div
          variants={headingVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <h2 className="font-serif text-3xl font-medium uppercase leading-tight text-ink sm:text-4xl md:text-5xl">
            Why Couples Choose <span className="font-semibold text-gold-dark">One Touch Events</span>
          </h2>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-gold-dark px-8 py-3 font-sans text-sm font-light uppercase tracking-[0.2em] text-white shadow-md transition-colors duration-300 hover:bg-ink"
          >
            Plan Your Wedding →
          </motion.a>
        </motion.div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariant}
              whileHover={{ y: -6 }}
              className="rounded-lg bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                {feature.icon}
              </div>
              <h3 className="mt-4 font-sans text-base font-semibold text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 font-sans text-sm font-light leading-relaxed text-ink/60">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
