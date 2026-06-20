import { motion } from 'framer-motion'

const COLUMNS = [
  {
    title: 'Product',
    links: ['Wedding Planning', 'Décor & Styling', 'Destination Weddings', 'Corporate Events', 'Packages'],
  },
  {
    title: 'Explore',
    links: ['Gallery', 'Blog', 'Testimonials', 'FAQs', 'Vendors'],
  },
  {
    title: 'Community',
    links: ['Real Weddings', 'Couples Stories', 'Press', 'Partnerships'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Contact', 'Privacy Policy', 'Terms'],
  },
]

const SOCIALS = [
  {
    label: 'Facebook',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M13.5 9H15V6.5h-1.8C11 6.5 10 7.7 10 9.7V11H8v2.5h2V21h2.5v-7.5h2l.5-2.5h-2.5v-1c0-.6.3-1 1-1z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M20 6.5c-.6.3-1.2.5-1.9.6.7-.4 1.2-1.1 1.4-1.8-.6.4-1.4.7-2.1.8a3.3 3.3 0 0 0-5.6 3c-2.7-.1-5.2-1.4-6.8-3.4-.3.5-.4 1-.4 1.6 0 1.1.6 2.1 1.4 2.6-.5 0-1-.2-1.5-.4 0 1.6 1.1 2.9 2.6 3.2-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.2 3 2.3a6.6 6.6 0 0 1-4.1 1.4H4c1.4.9 3.1 1.4 4.9 1.4 5.9 0 9.1-4.9 9.1-9.1v-.4c.6-.5 1.1-1 1.5-1.7z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="3.7" />
        <circle cx="17" cy="7" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M6.9 8.4H4V20h2.9V8.4zM5.4 4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM20 13.3c0-3-1.6-4.4-3.8-4.4a3.3 3.3 0 0 0-3 1.6V8.4H10.3V20h2.9v-6.4c0-1.7.7-2.7 2.1-2.7 1.2 0 1.8.8 1.8 2.7V20H20v-6.7z" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-ink-deep pt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rotate-45 bg-gold" />
          <span className="font-serif text-2xl tracking-[0.3em] text-white">TOUCH</span>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-10 sm:grid-cols-4">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-white">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#home"
                      className="font-sans text-sm font-light text-white/55 transition-colors duration-300 hover:text-gold"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 h-px w-full bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-5 py-8 sm:flex-row">
          <p className="font-sans text-xs font-light text-white/45">
            © 2025 ABC. All rights reserved.
          </p>
          <div className="flex gap-3">
            {SOCIALS.map((social) => (
              <motion.a
                key={social.label}
                href="#home"
                aria-label={social.label}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
