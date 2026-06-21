import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import heroVideo from '../Content/Video Project.mp4'
// Swap this for your own clip.
const HERO_VIDEO = heroVideo

const GALLERY_IMAGES = [
  { id: 1, src: 'https://picsum.photos/1000/700?random=40' },
  { id: 2, src: 'https://picsum.photos/700/1000?random=41' },
  { id: 3, src: 'https://picsum.photos/1000/700?random=42' },
  { id: 4, src: 'https://picsum.photos/700/1000?random=43' },
  { id: 5, src: 'https://picsum.photos/1000/700?random=44' },
  { id: 6, src: 'https://picsum.photos/700/1000?random=45' },
  { id: 7, src: 'https://picsum.photos/1000/700?random=46' },
  { id: 8, src: 'https://picsum.photos/700/1000?random=47' },
]

const SECTION_HEIGHT_VH = 400
const TRACK_END_X = '-80%'
const DESKTOP_BREAKPOINT = 768

const SCROLL_SPRING = { stiffness: 80, damping: 30, mass: 0.5 }

function useIsDesktop(breakpoint = DESKTOP_BREAKPOINT) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= breakpoint)

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${breakpoint}px)`)
    const handleChange = (e) => setIsDesktop(e.matches)
    mq.addEventListener('change', handleChange)
    return () => mq.removeEventListener('change', handleChange)
  }, [breakpoint])

  return isDesktop
}

function GalleryImage({ src, index, count, scrollYProgress }) {
  const center = count > 1 ? index / (count - 1) : 0.5
  const spread = count > 1 ? 1 / (count - 1) / 1.5 : 0.3
  const scale = useTransform(
    scrollYProgress,
    [center - spread, center, center + spread],
    [0.9, 1, 0.9]
  )

  return (
    <motion.div
      style={{ scale }}
      className="h-[60vh] w-[45vw] shrink-0 overflow-hidden rounded-lg sm:h-[70vh] sm:w-[35vw]"
    >
      <img src={src} alt="" className="h-full w-full object-cover" />
    </motion.div>
  )
}

function PinnedGallery() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING)
  const x = useTransform(smoothProgress, [0, 1], ['0%', TRACK_END_X])

  return (
    <section
      id="gallery"
      ref={containerRef}
      className="relative bg-ink"
      style={{ height: `${SECTION_HEIGHT_VH}vh` }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute left-6 top-8 z-20 sm:left-10 sm:top-10">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="block font-sans text-xs font-medium uppercase tracking-[0.35em] text-gold"
          >
            Our Gallery
          </motion.span>
        </div>

        <motion.div style={{ x }} className="flex items-center gap-6 pl-[10vw]">
          {/* hero video — fills the viewport so only it shows at first */}
          <div className="h-[70vh] w-[80vw] shrink-0 overflow-hidden rounded-lg sm:h-[80vh]">
            <video
              src={HERO_VIDEO}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          </div>

          {GALLERY_IMAGES.map((img, i) => (
            <GalleryImage
              key={img.id}
              src={img.src}
              index={i}
              count={GALLERY_IMAGES.length}
              scrollYProgress={smoothProgress}
            />
          ))}
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 z-10 h-[2px] bg-white/10">
          <motion.div style={{ scaleX: smoothProgress }} className="h-full w-full origin-left bg-gold" />
        </div>
      </div>
    </section>
  )
}

function MobileGallery() {
  return (
    <section id="gallery" className="bg-ink py-16">
      <span className="mb-6 block px-4 font-sans text-xs font-medium uppercase tracking-[0.35em] text-gold">
        Our Gallery
      </span>
      <div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* hero video first */}
        <div className="h-[60vh] w-[80vw] shrink-0 snap-center overflow-hidden rounded-lg">
          <video
            src={HERO_VIDEO}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        </div>

        {GALLERY_IMAGES.map((img) => (
          <div
            key={img.id}
            className="h-[60vh] w-[80vw] shrink-0 snap-center overflow-hidden rounded-lg"
          >
            <img src={img.src} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Gallery() {
  const isDesktop = useIsDesktop()
  return isDesktop ? <PinnedGallery /> : <MobileGallery />
}