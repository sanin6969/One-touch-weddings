import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

const SECTION_HEIGHT_VH = 120 // fixed & generous, like Gallery — controls scroll length
const DESKTOP_BREAKPOINT = 768
const SCROLL_SPRING = { stiffness: 80, damping: 30, mass: 0.5 }
const EASE_SMOOTH = [0.22, 1, 0.36, 1]

const EXPANDED_W = 440
const COLLAPSED_W = 104
const CARD_H_VH = 68
const INTRO_W = 360
const GAP = 20
const PAD_VW = 0.12

const TEAM = [
  { id: 1, name: 'Aarav Menon', role: 'Founder & Creative Director', bio: 'Aarav built One Touch around a simple belief: every couple deserves a celebration that feels unmistakably theirs.', image: 'https://picsum.photos/seed/team-aarav/600/800', founder: true },
  { id: 2, name: 'Nila Krishnan', role: 'Co-Founder & Head of Design', bio: 'Nila leads our design studio, turning loose moodboards into fully realised worlds of florals, light, and detail.', image: 'https://picsum.photos/seed/team-nila/600/800', founder: true },
  { id: 3, name: 'Rohan Pillai', role: 'Lead Planner', bio: 'Master of logistics — Rohan keeps every timeline flawless so the day unfolds without a single seam showing.', image: 'https://picsum.photos/seed/team-rohan/600/800' },
  { id: 4, name: 'Sara Thomas', role: 'Florals & Styling', bio: 'Sara sources rare blooms and styles every surface, from the entrance arch to the last table setting.', image: 'https://picsum.photos/seed/team-sara/600/800' },
  { id: 5, name: 'Karthik Nair', role: 'Guest Experience', bio: 'Karthik choreographs hospitality so every guest feels personally looked after from arrival to farewell.', image: 'https://picsum.photos/seed/team-karthik/600/800' },
  { id: 6, name: 'Divya Raj', role: 'Production Manager', bio: 'Divya runs the on-ground crew, making sure the build matches the vision down to the millimetre.', image: 'https://picsum.photos/seed/team-divya/600/800' },
]

function estimateDistance(W) {
  const cardsW = TEAM.reduce((s, m) => s + (m.founder ? EXPANDED_W : COLLAPSED_W), 0)
  const total = INTRO_W + cardsW + TEAM.length * GAP + PAD_VW * W
  return Math.max(0, total - W)
}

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

function TeamCard({ member, expanded, onHoverStart, onHoverEnd }) {
  return (
    <motion.div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      initial={false}
      animate={{ width: expanded ? EXPANDED_W : COLLAPSED_W }}
      transition={{ duration: 0.6, ease: EASE_SMOOTH }}
      style={{ height: `${CARD_H_VH}vh` }}
      className="group relative shrink-0 cursor-pointer overflow-hidden rounded-2xl bg-ink shadow-2xl shadow-black/30"
    >
      <img src={member.image} alt={member.name} className="absolute inset-0 h-full w-full object-cover" />
      <motion.div
        animate={{ opacity: expanded ? 1 : 0.55 }}
        transition={{ duration: 0.5 }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
      />
      {member.founder && (
        <span className="absolute left-4 top-4 z-10 rounded-full bg-gold-dark/90 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-white">
          Co-Founder
        </span>
      )}
      <motion.span
        animate={{ opacity: expanded ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-sans text-xs font-medium uppercase tracking-[0.25em] text-white/90 [writing-mode:vertical-rl] rotate-180"
      >
        {member.name}
      </motion.span>
      <motion.div
        animate={{ opacity: expanded ? 1 : 0, y: expanded ? 0 : 16 }}
        transition={{ duration: 0.5, ease: EASE_SMOOTH, delay: expanded ? 0.15 : 0 }}
        style={{ width: EXPANDED_W }}
        className="absolute inset-x-0 bottom-0 z-10 p-7"
      >
        <div className="mb-3 h-px w-10 bg-gold" />
        <h3 className="font-serif text-2xl font-medium text-white">{member.name}</h3>
        <p className="mt-1 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold">{member.role}</p>
        <p className="mt-3 max-w-sm font-sans text-sm font-light leading-relaxed text-white/75">{member.bio}</p>
      </motion.div>
    </motion.div>
  )
}

function PinnedTeam() {
  const containerRef = useRef(null)
  const trackRef = useRef(null)
  const [hoveredId, setHoveredId] = useState(null)
  const [distance, setDistance] = useState(() => estimateDistance(window.innerWidth))

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING)
  const x = useTransform(smoothProgress, [0, 1], [0, -distance])

  // Measure real overflow so the row travels exactly to flush (resting layout).
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return
      const real = trackRef.current.scrollWidth - window.innerWidth
      setDistance(Math.max(0, real + 24))
    }
    const id = requestAnimationFrame(measure)
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <section
      id="team"
      ref={containerRef}
      className="relative bg-cream"
      style={{ height: `${SECTION_HEIGHT_VH}vh` }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={trackRef} style={{ x }} className="flex items-center gap-5 pl-[6vw] pr-[6vw]">
          <div className="flex shrink-0 flex-col justify-center pr-10" style={{ width: INTRO_W }}>
            <span className="font-sans text-xs font-medium uppercase tracking-[0.35em] text-gold-dark">Our People</span>
            <h2 className="mt-4 font-serif text-3xl font-medium uppercase leading-tight text-ink sm:text-4xl lg:text-5xl">
              Meet The Team Behind Every Celebration
            </h2>
            <p className="mt-4 max-w-xs font-sans text-sm font-light leading-relaxed text-ink/60">
              These are the people who turn your vision into an unforgettable day. Hover a face to know them.
            </p>
          </div>
          {TEAM.map((member) => (
            <TeamCard
              key={member.id}
              member={member}
              expanded={member.founder || hoveredId === member.id}
              onHoverStart={() => setHoveredId(member.id)}
              onHoverEnd={() => setHoveredId(null)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function MobileTeam() {
  return (
    <section id="team" className="bg-cream py-16">
      <div className="px-6">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.35em] text-gold-dark">Our People</span>
        <h2 className="mt-3 font-serif text-3xl font-medium uppercase leading-tight text-ink">
          Meet The Team Behind Every Celebration
        </h2>
      </div>
      <div
        className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {TEAM.map((member) => (
          <div key={member.id} className="relative h-[60vh] w-[78vw] shrink-0 snap-center overflow-hidden rounded-2xl bg-ink shadow-lg">
            <img src={member.image} alt={member.name} className="absolute inset-0 h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            {member.founder && (
              <span className="absolute left-4 top-4 rounded-full bg-gold-dark/90 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-white">
                Co-Founder
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="mb-2 h-px w-10 bg-gold" />
              <h3 className="font-serif text-xl font-medium text-white">{member.name}</h3>
              <p className="mt-1 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold">{member.role}</p>
              <p className="mt-2 font-sans text-sm font-light leading-relaxed text-white/75">{member.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Team() {
  const isDesktop = useIsDesktop()
  return isDesktop ? <PinnedTeam /> : <MobileTeam />
}