import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const NBSP = String.fromCharCode(160)

function AnimatedText({ text, as: Tag = 'span', by = 'char', staggerDelay, className = '' }) {
  const delayStep = staggerDelay ?? (by === 'word' ? 0.05 : 0.03)
  const words = text.split(' ')

  if (by === 'word') {
    return (
      <Tag className={className}>
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: index * delayStep }}
            style={{ display: 'inline-block' }}
          >
            {word}
            {index < words.length - 1 ? NBSP : ''}
          </motion.span>
        ))}
      </Tag>
    )
  }

  // Character mode: animate each letter individually, but keep each word's
  // letters inside a `whiteSpace: nowrap` wrapper so the browser only wraps
  // lines between words, never in the middle of one.
  let charIndex = 0

  return (
    <Tag className={className}>
      {words.map((word, wordIndex) => {
        const letters = word.split('').map((char, i) => {
          const delay = charIndex * delayStep
          charIndex += 1
          return (
            <motion.span
              key={`${char}-${wordIndex}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay }}
              style={{ display: 'inline-block' }}
            >
              {char}
            </motion.span>
          )
        })
        charIndex += 1 // account for the space following this word

        return (
          <span
            key={`word-${wordIndex}`}
            style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
          >
            {letters}
            {wordIndex < words.length - 1 ? NBSP : ''}
          </span>
        )
      })}
    </Tag>
  )
}

export default function About() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const yLeft = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const yRight = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-cream py-12 md:min-h-[900px] md:py-16"
    >
      <div className="relative mx-auto flex min-h-[700px] w-full max-w-7xl flex-col items-center justify-center self-stretch px-6 lg:px-12">
        <motion.img
          src="https://cdn.snapshare.ai/origin/digital_gallery/source/FEmsIKyR2ydS8K2/medium/65831186cc4c4812b13978c9a79979b8.webp"
          alt="Wedding moment"
          style={{ y: yLeft }}
          initial={{ opacity: 0, x: -100, rotate: -4 }}
          whileInView={{ opacity: 1, x: 0, rotate: -4 }}
          viewport={{ once: false, amount: 0.3 }}
          whileHover={{ rotate: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0 }}
          className="absolute left-0 top-8 hidden h-[220px] w-[180px] rounded-sm border-8 border-white object-cover shadow-lg md:top-10 md:block md:h-[245px] md:w-[200px] lg:top-12 lg:h-[270px] lg:w-[220px]"
        />
        <motion.img
          src="https://images.premagic.com/vDo09v0Zc-bZWek6GzA4DWlFyMo%3D%2Ffit-in%2F240x0%2Ffilters%3Aquality%2884%29%3Asharpen%28-0.2%29%3Astrip_icc%28%29%3Astrip_exif%28%29%2FvUeXi4ACwHXegOIV-Cdbv5S4a7t4xUusW-t5uVdDgSJQ14VCd0-b%27QWRhbUxpZ2h0cy02NC5qcGc%3D%27.jpg"
          alt="Wedding detail"
          style={{ y: yLeft }}
          initial={{ opacity: 0, x: -100, rotate: 3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 3 }}
          viewport={{ once: false, amount: 0.3 }}
          whileHover={{ rotate: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="absolute bottom-8 left-0 hidden h-[220px] w-[180px] rounded-sm border-8 border-white object-cover shadow-lg md:bottom-10 md:block md:h-[245px] md:w-[200px] lg:bottom-12 lg:h-[270px] lg:w-[220px]"
        />

        <div className="relative z-10 text-center md:max-w-sm lg:max-w-md">
          {/* mobile-only image ABOVE the text, left-aligned */}
          <motion.img
            src="https://cdn.snapshare.ai/origin/digital_gallery/source/FEmsIKyR2ydS8K2/medium/65831186cc4c4812b13978c9a79979b8.webp"
            alt="Wedding moment"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="mb-8 mr-auto block h-[200px] w-[160px] rounded-sm border-8 border-white object-cover shadow-lg md:hidden"
          />

          <AnimatedText
            text="About One Touch"
            by="char"
            staggerDelay={0.03}
            className="block font-sans text-xs font-medium uppercase tracking-[0.35em] text-gold-dark"
          />

          <AnimatedText
            text="Turning Dreams Into Extraordinary Celebrations."
            as="h2"
            by="char"
            staggerDelay={0.03}
            className="mt-4 font-serif text-3xl font-medium uppercase leading-tight text-ink md:text-4xl lg:text-5xl"
          />

          <AnimatedText
            text="At One Touch Events, We Specialize in crafting magical wedding experiances filled with elegance, beauty, and unforgettable memories.With years of expertise and a passionsate creative team, we bring your dream celebrations to life with perfection and sophitication."
            as="p"
            by="word"
            staggerDelay={0.05}
            className="mx-auto mt-5 max-w-md font-sans text-base font-light leading-relaxed text-ink/70"
          />

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 1.2 }}
            href="#services"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 inline-block rounded-full border border-gold-dark px-8 py-3 font-sans text-sm font-light uppercase tracking-[0.2em] text-gold-dark transition-colors duration-300 hover:bg-gold-dark hover:text-white"
          >
            Let&rsquo;s Explore
          </motion.a>

          {/* mobile-only image BELOW the text, right-aligned */}
          <motion.img
            src="https://cdn.snapshare.ai/origin/digital_gallery/source/igaVoBxNPwzCtUZ/medium/a0482726c3c311f0b2e80a58a9feac02.webp"
            alt="Wedding celebration"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="mt-8 ml-auto block h-[200px] w-[160px] rounded-sm border-8 border-white object-cover shadow-lg md:hidden"
          />
        </div>

        <motion.img
          src="https://cdn.snapshare.ai/origin/digital_gallery/source/igaVoBxNPwzCtUZ/medium/a0482726c3c311f0b2e80a58a9feac02.webp"
          alt="Wedding celebration"
          style={{ y: yRight }}
          initial={{ opacity: 0, x: 100, rotate: 4 }}
          whileInView={{ opacity: 1, x: 0, rotate: 4 }}
          viewport={{ once: false, amount: 0.3 }}
          whileHover={{ rotate: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0 }}
          className="absolute right-0 top-8 hidden h-[220px] w-[180px] rounded-sm border-8 border-white object-cover shadow-lg md:top-10 md:block md:h-[245px] md:w-[200px] lg:top-12 lg:h-[270px] lg:w-[220px]"
        />
        <motion.img
          src="https://images.pixieset.com/322971701/06de966a1a207f1c65632891685fe469-large.jpg"
          alt="Wedding florals"
          style={{ y: yRight }}
          initial={{ opacity: 0, x: 100, rotate: -3 }}
          whileInView={{ opacity: 1, x: 0, rotate: -3 }}
          viewport={{ once: false, amount: 0.3 }}
          whileHover={{ rotate: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="absolute bottom-8 right-0 hidden h-[220px] w-[180px] rounded-sm border-8 border-white object-cover shadow-lg md:bottom-10 md:block md:h-[245px] md:w-[200px] lg:bottom-12 lg:h-[270px] lg:w-[220px]"
        />
      </div>
    </section>
  )
}