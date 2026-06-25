'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()

  const openTelegram = () => {
    window.open('https://t.me/mohamedsayedzxc', '_blank', 'noopener')
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          className="glass rounded-3xl p-8 sm:p-12 md:p-16 border border-white/5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
          viewport={{ once: true }}
          animate={{ y: [0, -4, 0], transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
          whileHover={{ y: -7, boxShadow: '0 30px 80px rgba(0,0,0,0.3), 0 0 60px rgba(0,212,170,0.08)', transition: { duration: 0.3 } }}
        >
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {t.contact.title}
          </motion.h2>
          <motion.p
            className="text-sm sm:text-base text-muted mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t.contact.subtitle}
          </motion.p>
          <motion.p
            className="text-sm text-muted/80 max-w-lg mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {t.contact.description}
          </motion.p>

          <motion.button
            onClick={openTelegram}
            className="inline-flex px-10 py-4 rounded-full bg-accent text-black font-medium text-base hover:bg-accent-dark transition-all glow"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <svg
              className="w-5 h-5 ms-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            {t.contact.cta}
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
