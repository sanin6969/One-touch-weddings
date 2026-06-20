import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Blog', href: '#blog' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact us', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <motion.div
        animate={{
          backgroundColor: scrolled ? 'rgba(250, 250, 248, 0.96)' : 'rgba(250, 250, 248, 0)',
          boxShadow: scrolled
            ? '0 4px 24px rgba(0,0,0,0.08)'
            : '0 0 0 rgba(0,0,0,0)',
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="px-6 md:px-12"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between py-5">
          <a href="#home" className="flex items-center gap-2">
            <span className="h-2 w-2 rotate-45 bg-gold" />
            <span
              className={`font-serif text-2xl tracking-[0.3em] transition-colors duration-300 ${
                scrolled ? 'text-ink' : 'text-white'
              }`}
            >
              TOUCH
            </span>
          </a>

          <nav className="hidden md:block">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`group relative font-sans text-sm font-light tracking-wide transition-colors duration-300 ${
                      scrolled ? 'text-ink/80 hover:text-ink' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#contact"
            className={`hidden rounded-full border px-6 py-2 text-sm font-light tracking-wide transition-all duration-300 md:inline-block ${
              scrolled
                ? 'border-ink/30 text-ink hover:border-gold hover:bg-gold hover:text-white'
                : 'border-white/60 text-white hover:bg-white hover:text-ink'
            }`}
          >
            Enquire
          </a>
        </div>
      </motion.div>
    </motion.header>
  )
}
