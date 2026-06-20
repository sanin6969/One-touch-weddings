import { useMemo } from 'react'
import { motion } from 'framer-motion'

const HEADLINE = ['YOUR', 'MOMENTS.', 'OUR', 'MASTERPIECE']
const PARTICLE_COUNT = 18

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const headlineVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0 },
  },
}

const labelVariants = {
  hidden: { opacity: 0, y: -10, letterSpacing: '0.2em' },
  visible: {
    opacity: 1,
    y: 0,
    letterSpacing: '0.45em',
    transition: { duration: 0.8, ease: 'easeOut', delay: 0.1 },
  },
}

const wordVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut', delay: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut', delay: 0.1 } },
}

export default function Hero() {
  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 2,
        duration: 8 + Math.random() * 7,
        delay: Math.random() * 6,
        xDrift: Math.random() * 40 - 20,
        peakOpacity: 0.2 + Math.random() * 0.2,
      })),
    []
  )

  return (
    <section
      id="home"
      className="relative flex h-screen min-h-[640px] w-full items-center justify-center overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://img.snapshare.ai/digital_gallery/cover_pic/FEmsIKyR2ydS8K2/large_d4f89e1a3d8f11f1b3800a58a9feac02-cover_image_1776782335841.jpeg)' }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 z-[1] bg-black/55" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-gold-light"
            style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
            animate={{
              y: [0, -100, 0],
              x: [0, p.xDrift, 0],
              opacity: [0, p.peakOpacity, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
          />
        ))}
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[55%] top-[35%] z-[3] h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold opacity-10 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <motion.span
          variants={labelVariants}
          className="mb-5 font-sans text-xs font-light uppercase text-gold-light"
        >
          One Touch — Your One-Stop Event Solution
        </motion.span>

        <motion.h1
          variants={headlineVariants}
          className="text-shimmer flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-serif text-5xl font-medium uppercase tracking-wide sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {HEADLINE.map((word) => (
            <motion.span key={word} variants={wordVariants}>
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-7 max-w-xl font-serif text-lg italic text-gold-light sm:text-xl"
        >
          Creating memories to last generations with love, creativity, and passion.
        </motion.p>

        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          animate={{
            boxShadow: [
              '0 0 0px rgba(255,255,255,0)',
              '0 0 20px rgba(255,255,255,0.15)',
              '0 0 0px rgba(255,255,255,0)',
            ],
          }}
          transition={{
            opacity: { duration: 0.7, ease: 'easeOut' },
            y: { duration: 0.7, ease: 'easeOut' },
            boxShadow: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
          }}
          whileTap={{ scale: 0.97 }}
          className="group relative mt-10 inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/70 px-9 py-3.5 font-sans text-sm font-light uppercase tracking-[0.2em] text-white"
        >
          <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-100" />
          <span className="relative z-10 transition-colors duration-500 group-hover:text-ink">
            Plan Your Event Now
          </span>
        </motion.a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-9 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-9 w-px bg-white/60"
        />
        <motion.svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          className="mt-1.5"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        >
          <path
            d="M1 1L5 5L9 1"
            stroke="white"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.div>
    </section>
  )
}

