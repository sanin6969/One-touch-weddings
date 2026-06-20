import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const fieldVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const inputClass =
  'w-full border-0 border-b border-ink/25 bg-transparent py-2.5 font-sans text-sm font-light text-ink placeholder:text-ink/40 focus:border-gold-dark focus:outline-none focus:ring-0 transition-colors duration-300'

export default function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <section id="contact" className="bg-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:grid-cols-2 md:gap-16 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="hidden justify-center md:flex"
        >
          <div className="arch-frame h-[560px] w-full max-w-sm overflow-hidden border-8 border-white shadow-xl">
            <img
              src="https://picsum.photos/500/700?random=10"
              alt="Couple celebrating"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span
            variants={fieldVariants}
            className="font-sans text-xs font-medium uppercase tracking-[0.35em] text-gold-dark"
          >
            Let&rsquo;s Plan Your Dream Event
          </motion.span>

          <motion.h2
            variants={fieldVariants}
            className="mt-5 font-serif text-2xl font-medium uppercase leading-snug text-ink sm:text-3xl md:text-4xl"
          >
            Tell Us a Little About Your Celebration — and We&rsquo;ll Bring It to Life
            With Creativity, Care, and Perfection.
          </motion.h2>

          <form onSubmit={handleSubmit} className="mt-10 space-y-7">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              <motion.div variants={fieldVariants}>
                <input type="text" placeholder="Name" required className={inputClass} />
              </motion.div>
              <motion.div variants={fieldVariants}>
                <input type="email" placeholder="Email" required className={inputClass} />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              <motion.div variants={fieldVariants}>
                <input type="tel" placeholder="Phone number" className={inputClass} />
              </motion.div>
              <motion.div variants={fieldVariants}>
                <select defaultValue="" required className={`${inputClass} appearance-none`}>
                  <option value="" disabled>
                    Event type
                  </option>
                  <option value="wedding">Wedding</option>
                  <option value="engagement">Engagement</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="destination">Destination Wedding</option>
                  <option value="other">Other</option>
                </select>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              <motion.div variants={fieldVariants}>
                <input type="date" className={inputClass} />
              </motion.div>
              <motion.div variants={fieldVariants}>
                <input type="text" placeholder="Location" className={inputClass} />
              </motion.div>
            </div>

            <motion.div variants={fieldVariants}>
              <textarea
                placeholder="Message"
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </motion.div>

            <motion.button
              variants={fieldVariants}
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-gold-dark px-9 py-3.5 font-sans text-sm font-light uppercase tracking-[0.2em] text-white shadow-md transition-colors duration-300 hover:bg-ink"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
