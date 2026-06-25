'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

export default function Navbar() {
  const { t, lang, setLang } = useLanguage()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      if (currentY > lastScrollY.current && currentY > 80) {
        setVisible(false)
      } else {
        setVisible(true)
      }
      lastScrollY.current = currentY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#courses', label: t.nav.courses },
    { href: '#free', label: t.nav.freeContent },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <motion.div
      className="fixed top-5 left-1/2 z-50 flex flex-col items-center"
      style={{ x: '-50%' }}
      animate={{ y: visible ? 0 : -150, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
    >
      <header className="flex items-center gap-3 lg:gap-4 xl:gap-5 rounded-full border border-white/10 bg-background/80 backdrop-blur-xl px-4 lg:px-5 py-2.5 shadow-lg shadow-black/10">
        <motion.a
          href="#home"
          className="text-base font-bold tracking-wider text-accent whitespace-nowrap shrink-0"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          PROPALYYOUSSEF
        </motion.a>

        <div className="hidden lg:flex items-center gap-3 lg:gap-4 xl:gap-5">
          {links.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="text-xs xl:text-sm text-muted hover:text-foreground transition-colors relative group whitespace-nowrap"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              {link.label}
              <span className="absolute -bottom-[3px] inset-x-0 h-px bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-right" />
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="px-3 py-1.5 text-xs rounded-full border border-white/10 text-muted hover:text-foreground hover:border-accent/50 transition-all whitespace-nowrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {lang === 'ar' ? 'English' : 'العربية'}
          </motion.button>

          <motion.a
            href="https://t.me/mohamedsayedzxc"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex px-4 xl:px-5 py-1.5 xl:py-2 text-xs xl:text-sm font-medium rounded-full bg-accent text-black hover:bg-accent-dark transition-all glow-sm whitespace-nowrap"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {t.nav.cta}
          </motion.a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px bg-foreground transition-all ${mobileOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`} />
            <span className={`block w-6 h-px bg-foreground transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-foreground transition-all ${mobileOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-3 rounded-2xl border border-white/10 bg-background/90 backdrop-blur-xl p-4 shadow-lg shadow-black/10 min-w-[250px]"
          >
            <div className="flex flex-col gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-muted hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://t.me/mohamedsayedzxc"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 px-5 py-2.5 text-sm font-medium rounded-full bg-accent text-black text-center"
                onClick={() => setMobileOpen(false)}
              >
                {t.nav.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
