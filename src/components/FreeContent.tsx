'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

export default function FreeContent() {
  const { t } = useLanguage()

  return (
    <section id="free" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="glass rounded-3xl p-8 sm:p-12 md:p-16 border border-white/5 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
          viewport={{ once: true }}
          animate={{ y: [0, -5, 0], transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
          whileHover={{ y: -8, boxShadow: '0 30px 80px rgba(0,0,0,0.3), 0 0 60px rgba(0,212,170,0.1)', transition: { duration: 0.3 } }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] to-transparent pointer-events-none" />
          <motion.div
            className="absolute -top-20 -end-20 w-60 h-60 rounded-full bg-accent/5 blur-[80px] pointer-events-none"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-20 -start-20 w-60 h-60 rounded-full bg-accent/3 blur-[80px] pointer-events-none"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="relative z-10">
            <motion.div
              className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-8"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </motion.div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              {t.free.title}
            </h2>
            <p className="text-sm sm:text-base text-muted mb-4">
              {t.free.subtitle}
            </p>
            <p className="text-sm sm:text-base text-muted/80 max-w-xl mx-auto mb-10 leading-relaxed">
              {t.free.description}
            </p>

            <motion.a
              href="https://www.youtube.com/@PROPALYYOUSSEF"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex px-8 py-3.5 rounded-full bg-accent text-black font-medium text-sm hover:bg-accent-dark transition-all glow"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {t.free.cta}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
