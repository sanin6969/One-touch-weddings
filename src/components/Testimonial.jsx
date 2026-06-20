import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import FloatingDecorations from './FloatingDecorations'

const NBSP = String.fromCharCode(160)
const LABEL_TEXT = 'Love Stories'

const TESTIMONIALS = [
  {
    id: 1,
    image: 'https://picsum.photos/seed/testimonial-1/500/650',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    quote: 'One Touch made our wedding magical! Every detail was beyond perfect.',
    name: 'Anjali & Kiran',
    location: 'Kochi',
  },
  {
    id: 2,
    image: 'https://picsum.photos/seed/testimonial-2/500/650',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    quote: 'From planning to execution, everything felt effortless and beautiful.',
    name: 'Diya & Rahul',
    location: 'Kochi',
  },
  {
    id: 3,
    image: 'https://picsum.photos/seed/testimonial-3/500/650',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    quote: 'They turned our vision into a celebration we will never forget.',
    name: 'Meera & Arjun',
    location: 'Kochi',
  },
]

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

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function TestimonialCard({ item }) {
  const [isActive, setIsActive] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !isActive) return
    video.currentTime = 0
    video.play().catch(() => {})
  }, [isActive])

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onClick={() => setIsActive((prev) => !prev)}
      className="group relative h-[380px] cursor-pointer overflow-hidden rounded-lg bg-ink shadow-lg md:h-[420px] lg:h-[460px]"
    >
      <motion.img
        src={item.image}
        alt={`${item.name} wedding`}
        animate={{ opacity: isActive ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <AnimatePresence>
        {isActive && (
          <motion.video
            key="video"
            ref={videoRef}
            src={item.video}
            autoPlay
            muted
            loop
            playsInline
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/80 to-transparent" />

      <motion.div
        animate={{ y: isActive ? 0 : 5 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-x-0 bottom-0 z-[3] p-6"
      >
        <p className="font-serif text-sm italic leading-relaxed text-white sm:text-base">
          &ldquo;{item.quote}&rdquo;
        </p>
        <p className="mt-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold">
          {item.name}{' '}
          <span className="font-light normal-case tracking-normal text-white/50">
            — {item.location}
          </span>
        </p>
      </motion.div>
    </motion.div>
  )
}

export default function Testimonial() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-ink py-14 md:py-20">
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
            viewport={{ once: true }}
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
            viewport={{ once: true }}
            variants={underlineVariants}
            style={{ transformOrigin: 'left' }}
            className="mx-auto mt-3 block h-px w-12 bg-gold"
          />

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={headingVariants}
            className="mt-5 font-serif text-3xl font-medium uppercase leading-tight text-white sm:text-4xl md:text-5xl"
          >
            Moments That Speak For Themselves
          </motion.h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
