import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FloatingDecorations from './FloatingDecorations'

const NBSP = String.fromCharCode(160)
const LABEL_TEXT = 'Our Signature Services'

const SERVICES = [
  {
    title: 'Luxury Wedding Planning',
    description:
      'End-to-end planning that turns your vision into a flawlessly executed celebration.',
    image: 'https://images.pixieset.com/869582401/fbf5020c95bdab4469a226c427da8142-xlarge.jpg',
  },
  {
    title: 'Wedding Décor & Styling',
    description:
      'Bespoke florals, lighting, and styling that transform any venue into a dream setting.',
    image: 'https://images.premagic.com/Q0o3wOMPDB_Z9-a1BR0TWPZwHMo%3D%2Ffit-in%2F500x0%2Ffilters%3Aquality%2884%29%3Asharpen%28-0.2%29%3Astrip_icc%28%29%3Astrip_exif%28%29%2FvUeXi4ACwHXegOIV-Cdbv5S4a7t4xUusW-DGL5jS7eC4RRIwic-b%27QWRhbUxpZ2h0cy03Ny5qcGc%3D%27.jpg',
  },
  {
    title: 'Destination Weddings',
    description:
      'Seamless logistics and design for unforgettable celebrations anywhere in the world.',
    image: 'https://cdn.snapshare.ai/origin/digital_gallery/source/igaVoBxNPwzCtUZ/medium/c9311454be1911f0a23c0a58a9feac02.webp',
  },
]

const CARD_STAGGER = 0.2
const IMAGE_DURATION = 1.1
const CONTENT_GAP = 0.2

// expo-out: fast start, long graceful settle — the key to "smooth"
const EASE_SMOOTH = [0.22, 1, 0.36, 1]
const EASE_CURTAIN = [0.76, 0, 0.24, 1]

const letterVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut', delay: i * 0.02 },
  }),
}

const underlineVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.6, ease: 'easeOut', delay: LABEL_TEXT.length * 0.02 + 0.1 },
  },
}

const headingVariants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 1, ease: [0.77, 0, 0.18, 1] },
  },
}

const cardVariants = {
  hidden: {},
  visible: {},
  hover: { y: -8, transition: { duration: 0.3 } },
}

// A solid panel sits over the image, then lifts away to reveal it — a gold
// edge line travels up with it for a refined "scan" reveal.
const curtainVariants = {
  hidden: { y: '0%' },
  visible: (i) => ({
    y: '-101%',
    transition: { duration: IMAGE_DURATION, ease: EASE_CURTAIN, delay: i * CARD_STAGGER },
  }),
}

// Hover-only zoom on the image wrapper. Compounds with the Ken Burns drift below.
const imageZoomVariants = {
  hidden: {},
  visible: {},
  hover: { scale: 1.08, transition: { duration: 0.7, ease: EASE_SMOOTH } },
}

const scrimVariants = {
  hidden: { opacity: 0.4 },
  visible: { opacity: 0.4 },
  hover: { opacity: 0.85, transition: { duration: 0.4 } },
}

const contentContainerVariants = {
  hidden: {},
  visible: (i) => ({
    transition: {
      delayChildren: i * CARD_STAGGER + IMAGE_DURATION + CONTENT_GAP,
      staggerChildren: 0.1,
    },
  }),
}

const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  hover: { y: -10, transition: { duration: 0.3, ease: 'easeOut' } },
}

const detailsWrapperVariants = {
  hidden: { height: 0 },
  visible: { height: 0 },
  hover: { height: 'auto', transition: { duration: 0.4, ease: 'easeOut' } },
}

const detailsContainerVariants = {
  hidden: {},
  visible: {},
  hover: { transition: { staggerChildren: 0.1 } },
}

const detailsItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 0, y: 10 },
  hover: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

const arrowVariants = {
  hover: { x: [0, 6, 4], transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Services() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink py-20 md:py-28"
    >
      <FloatingDecorations />

      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold opacity-10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.6 }}
            className="block font-sans text-xs font-medium uppercase tracking-[0.35em] text-gold"
          >
            {LABEL_TEXT.split('').map((char, i) => (
              <motion.span
                key={`${char}-${i}`}
                custom={i}
                variants={letterVariants}
                style={{ display: 'inline-block' }}
              >
                {char === ' ' ? NBSP : char}
              </motion.span>
            ))}
          </motion.span>

          <motion.span
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.6 }}
            variants={underlineVariants}
            style={{ transformOrigin: 'left' }}
            className="mx-auto mt-3 block h-px w-12 bg-gold"
          />

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.4 }}
            variants={headingVariants}
            className="mt-5 font-serif text-3xl font-medium uppercase leading-tight text-white sm:text-4xl md:text-5xl"
          >
            Where Creativity Meets Perfection — Bringing Your Dream Event to Life
          </motion.h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: false, amount: 0.3 }}
              className="group relative h-[420px] overflow-hidden rounded-lg bg-white/[0.04] shadow-lg transition-shadow duration-300"
            >
              {/* image wrapper: parallax (scroll) + hover zoom */}
              <motion.div
                variants={imageZoomVariants}
                style={{ y: imageY }}
                className="absolute inset-0 overflow-hidden"
              >
                {/* continuous Ken Burns drift — always gently alive */}
                <motion.img
                  src={service.image}
                  alt={service.title}
                  animate={{
                    scale: [1.06, 1.14, 1.06],
                    x: ['0%', '-1.5%', '0%'],
                    y: ['0%', '1.5%', '0%'],
                  }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full w-full object-cover"
                />
              </motion.div>

              {/* curtain that lifts away to reveal the image, gold edge trailing */}
              <motion.div
                custom={index}
                variants={curtainVariants}
                aria-hidden="true"
                className="absolute inset-0 z-[2] border-b-2 border-gold bg-ink"
              />

              <motion.div
                variants={scrimVariants}
                className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/90 via-black/40 to-transparent"
              />

              <motion.div
                custom={index}
                variants={contentContainerVariants}
                className="absolute inset-x-0 bottom-0 z-10 p-7"
              >
                <motion.h3
                  variants={titleVariants}
                  className="font-serif text-2xl font-medium text-white transition-colors duration-300 group-hover:text-gold/90"
                >
                  {service.title}
                </motion.h3>

                <motion.div variants={detailsWrapperVariants} className="overflow-hidden">
                  <motion.div variants={detailsContainerVariants} className="pt-3">
                    <motion.p
                      variants={detailsItemVariants}
                      className="font-sans text-sm font-light leading-relaxed text-white/75"
                    >
                      {service.description}
                    </motion.p>
                    <motion.a
                      variants={detailsItemVariants}
                      href="#contact"
                      className="mt-4 inline-flex items-center font-sans text-sm font-medium tracking-wide text-gold"
                    >
                      Read More{' '}
                      <motion.span variants={arrowVariants} style={{ display: 'inline-block' }}>
                        →
                      </motion.span>
                    </motion.a>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}