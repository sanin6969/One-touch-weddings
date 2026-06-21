import { motion } from 'framer-motion'

const FEATURES = [
  {
    title: 'Experienced Wedding Planners',
    description: 'A seasoned team that has orchestrated hundreds of flawless celebrations.',
  },
  {
    title: 'Premium Luxury Décor',
    description: 'Bespoke styling, florals, and lighting tailored to your vision.',
  },
  {
    title: 'Affordable Luxury Packages',
    description: 'Curated packages that deliver elegance without compromise.',
  },
  {
    title: 'Stress-Free Planning',
    description: 'We handle every detail so you can simply enjoy the moment.',
  },
]

const EASE_SMOOTH = [0.22, 1, 0.36, 1]

const headingVariant = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariant = {
  hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE_SMOOTH },
  },
}

const numberVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_SMOOTH, delay: 0.1 } },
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
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={cardVariant}
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="group relative overflow-hidden rounded-lg bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              {/* gold accent line that draws across on hover */}
              <motion.span
                aria-hidden="true"
                variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
                transition={{ duration: 0.5, ease: EASE_SMOOTH }}
                style={{ transformOrigin: 'left' }}
                className="absolute left-0 top-0 h-[3px] w-full bg-gold-dark"
              />

              {/* lift the whole card content on hover */}
              <motion.div
                variants={{ rest: { y: 0 }, hover: { y: -6 } }}
                transition={{ duration: 0.4, ease: EASE_SMOOTH }}
              >
                <motion.span
                  variants={numberVariant}
                  className="block font-serif text-4xl font-medium leading-none text-gold/40 transition-colors duration-300 group-hover:text-gold-dark"
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.span>

                <h3 className="mt-4 font-sans text-base font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 font-sans text-sm font-light leading-relaxed text-ink/60">
                  {feature.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}