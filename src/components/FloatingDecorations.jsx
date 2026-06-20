import { useMemo } from 'react'
import { motion } from 'framer-motion'

const ButterflyIcon = (props) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 6 C14 4 12.5 3 11 2.5" />
    <path d="M17 6 C18 4 19.5 3 21 2.5" />
    <path d="M16 6 C15 8 15 22 16 27 C17 22 17 8 16 6 Z" />
    <path d="M15 9 C11 4 4 4 3 9 C2 13 6 16 15 13 Z" />
    <path d="M15 13 C9 14 5 18 6 22 C7 25 12 24 15 19 Z" />
    <path d="M17 9 C21 4 28 4 29 9 C30 13 26 16 17 13 Z" />
    <path d="M17 13 C23 14 27 18 26 22 C25 25 20 24 17 19 Z" />
    <path d="M15 11 C12 9 8 8.5 5 9.5" strokeWidth="0.8" />
    <path d="M15 16 C11 17 8 19 7 21" strokeWidth="0.8" />
    <path d="M17 11 C20 9 24 8.5 27 9.5" strokeWidth="0.8" />
    <path d="M17 16 C21 17 24 19 25 21" strokeWidth="0.8" />
  </svg>
)

const FlowerIcon = (props) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 18 C16 23 15 27 13 30" />
    <path d="M15 24 C12 23 10 24.5 9.5 27 C12.5 27.5 14.5 26 15 24 Z" />
    <path d="M14 27 C11.5 27 10 29 10.5 31 C13 30.5 14.5 29 14 27 Z" />
    <path d="M16 16 C16 16 14 11 16 7 C18 11 16 16 16 16 Z" />
    <path d="M16 16 C16 16 11.5 14.5 9 11 C13.5 10.5 16 14 16 16 Z" />
    <path d="M16 16 C16 16 11 17.5 8.5 21.5 C12.5 22.5 16 18.5 16 16 Z" />
    <path d="M16 16 C16 16 14.5 21 16 25 C18 21 16 16 16 16 Z" />
    <path d="M16 16 C16 16 20.5 17.5 23 21.5 C19 22.5 16 18.5 16 16 Z" />
    <path d="M16 16 C16 16 20.5 14.5 23 11 C18.5 10.5 16 14 16 16 Z" />
    <circle cx="16" cy="16" r="1.8" />
    <path d="M16 14.5 L16 12.5" strokeWidth="0.9" />
    <path d="M17.3 15 L19 13.7" strokeWidth="0.9" />
    <path d="M17.3 17 L19 18.3" strokeWidth="0.9" />
    <path d="M14.7 17 L13 18.3" strokeWidth="0.9" />
    <path d="M14.7 15 L13 13.7" strokeWidth="0.9" />
  </svg>
)

const HeartIcon = (props) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 25 C16 25 5 18 5 10.5 C5 6.8 7.8 4 11.2 4 C13.4 4 15.2 5.2 16 7 C16.8 5.2 18.6 4 20.8 4 C24.2 4 27 6.8 27 10.5 C27 18 16 25 16 25 Z" />
    <path d="M16 21 C16 21 9 16.5 9 11.5 C9 9 11 7 13.5 7 C14.9 7 16 7.8 16 9 C16 7.8 17.1 7 18.5 7 C21 7 23 9 23 11.5 C23 16.5 16 21 16 21 Z" />
  </svg>
)

const ButterflySimpleIcon = (props) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 7 C16 12 16 20 16 25" />
    <path d="M16 13 C12 8 5 9 4 14 C3 18 9 19 16 15 Z" />
    <path d="M16 15 C9 19 5 23 7 26 C10 28 14 23 16 19 Z" />
    <path d="M16 13 C20 8 27 9 28 14 C29 18 23 19 16 15 Z" />
    <path d="M16 15 C23 19 27 23 25 26 C22 28 18 23 16 19 Z" />
  </svg>
)

const FlowerBudIcon = (props) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 16 C16 21 15 26 13 30" />
    <path d="M15 22 C12.5 21.5 10.5 23 10 25 C12.5 25.5 14.5 24 15 22 Z" />
    <path d="M16 6 C12 7 10 11 11 15 C12.5 17 19.5 17 21 15 C22 11 20 7 16 6 Z" />
    <path d="M16 6 C16 9 16 13 16 16" strokeWidth="0.8" />
    <path d="M13 9 C13.5 11.5 14.5 14 16 16" strokeWidth="0.8" />
    <path d="M19 9 C18.5 11.5 17.5 14 16 16" strokeWidth="0.8" />
  </svg>
)

const HeartSingleIcon = (props) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 26 C16 26 4 18.5 4 10.5 C4 6.4 7.1 3.5 10.8 3.5 C13.2 3.5 15.2 4.9 16 7 C16.8 4.9 18.8 3.5 21.2 3.5 C24.9 3.5 28 6.4 28 10.5 C28 18.5 16 26 16 26 Z" />
  </svg>
)

const DECORATION_SHAPES = [
  ButterflyIcon,
  ButterflySimpleIcon,
  FlowerIcon,
  FlowerBudIcon,
  HeartIcon,
  HeartSingleIcon,
]

export default function FloatingDecorations({ count = 15, grid = 4 }) {
  const decorations = useMemo(() => {
    const cells = []
    for (let row = 0; row < grid; row++) {
      for (let col = 0; col < grid; col++) {
        cells.push({ row, col })
      }
    }
    for (let i = cells.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[cells[i], cells[j]] = [cells[j], cells[i]]
    }
    const cellSize = 100 / grid

    return cells.slice(0, count).map((cell, i) => {
      const isForeground = Math.random() < 1 / 3
      return {
        id: i,
        left: cell.col * cellSize + 4 + Math.random() * (cellSize - 8),
        top: cell.row * cellSize + 4 + Math.random() * (cellSize - 8),
        size: isForeground ? 38 + Math.random() * 22 : 18 + Math.random() * 20,
        depth: isForeground ? 'fore' : 'back',
        Shape: DECORATION_SHAPES[Math.floor(Math.random() * DECORATION_SHAPES.length)],
        duration: 10 + Math.random() * 8,
        delay: Math.random() * 5,
        xDrift: Math.random() * 30 - 15,
        baseRotate: Math.random() * 360,
        flip: Math.random() > 0.7,
      }
    })
  }, [count, grid])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {decorations.map((d) => {
        const Shape = d.Shape
        return (
          <div
            key={d.id}
            className="absolute"
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: d.size,
              height: d.size,
              transform: `rotate(${d.baseRotate}deg) scaleX(${d.flip ? -1 : 1})`,
            }}
          >
            <motion.div
              className={d.depth === 'fore' ? 'text-gold/70' : 'text-gold/60'}
              style={{
                width: '100%',
                height: '100%',
                filter: 'drop-shadow(0 0 4px rgba(232,197,114,0.4))',
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, d.xDrift, 0],
                rotate: [0, 8, -8, 0],
                opacity: d.depth === 'fore' ? [0.4, 0.7, 0.4] : [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: d.duration,
                delay: d.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Shape className="h-full w-full" />
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}
