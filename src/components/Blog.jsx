import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const POSTS = [
  {
    category: 'Décor Trends',
    title: '10 Luxury Wedding Décor Trends for Modern Couples in 2026',
    image: 'https://picsum.photos/400/250?random=6',
  },
  {
    category: 'Planning Tips',
    title: 'The Ultimate Timeline for Planning a Stress-Free Wedding',
    image: 'https://picsum.photos/400/250?random=7',
  },
  {
    category: 'Destination',
    title: 'Top 5 Destination Wedding Locations Couples Are Loving Now',
    image: 'https://picsum.photos/400/250?random=8',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function Blog() {
  const [active, setActive] = useState(0)

  return (
    <section id="blog" className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <span className="font-sans text-xs font-medium uppercase tracking-[0.35em] text-gold-dark">
              Latest From Our Blog
            </span>
            <h2 className="mt-5 font-serif text-3xl font-medium uppercase leading-tight text-ink sm:text-4xl md:text-5xl">
              Insights, Trends, and Inspiration From the World of Events and Celebrations.
            </h2>
          </motion.div>

          <div className="flex gap-3">
            {['←', '→'].map((arrow, i) => (
              <motion.button
                key={arrow}
                type="button"
                aria-label={i === 0 ? 'Previous' : 'Next'}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                onClick={() =>
                  setActive((prev) =>
                    i === 0
                      ? (prev - 1 + POSTS.length) % POSTS.length
                      : (prev + 1) % POSTS.length
                  )
                }
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-gold-dark hover:bg-gold-dark hover:text-white"
              >
                {arrow}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {POSTS.map((post, i) => (
            <motion.article
              key={post.title}
              variants={cardVariant}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-lg bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <span className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold-dark">
                  {post.category}
                </span>
                <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-ink">
                  {post.title}
                </h3>
                <a
                  href="#blog"
                  className="mt-4 inline-block font-sans text-sm font-medium tracking-wide text-gold-dark transition-all duration-300 hover:translate-x-1"
                >
                  Read More →
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center gap-2">
          {POSTS.map((post, i) => (
            <button
              key={post.title}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setActive(i)}
              className="relative h-2.5 w-2.5"
            >
              <AnimatePresence>
                <motion.span
                  animate={{
                    scale: active === i ? 1.2 : 1,
                    backgroundColor: active === i ? '#BF9B5B' : '#d8d3c8',
                  }}
                  transition={{ duration: 0.3 }}
                  className="block h-2.5 w-2.5 rounded-full"
                />
              </AnimatePresence>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
