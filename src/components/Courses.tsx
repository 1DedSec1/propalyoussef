'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

export default function Courses() {
  const { t } = useLanguage()

  const openTelegram = () => {
    window.open('https://t.me/mohamedsayedzxc', '_blank', 'noopener')
  }

  const cards = [
    {
      key: 'card1',
      title: t.courses.card1.title,
      lectures: t.courses.card1.lectures,
      price: t.courses.card1.price,
      cta: t.courses.card1.cta,
      featured: false,
    },
    {
      key: 'card2',
      title: t.courses.card2.title,
      lectures: t.courses.card2.lectures,
      includes: t.courses.card2.includes,
      price: t.courses.card2.price,
      cta: t.courses.card2.cta,
      featured: false,
    },
    {
      key: 'card3',
      title: t.courses.card3.title,
      badge: t.courses.card3.badge,
      includes: t.courses.card3.includes,
      price: t.courses.card3.price,
      cta: t.courses.card3.cta,
      featured: true,
    },
  ]

  return (
    <section id="courses" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {t.courses.title}
          </motion.h2>
          <motion.p
            className="text-muted text-sm sm:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t.courses.subtitle}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {cards.map((card, i) => (
            <motion.div
              key={card.key}
              className={`relative rounded-2xl flex flex-col ${
                card.featured
                  ? 'bg-gradient-to-b from-accent/[0.08] to-transparent border border-accent/20 glow-lg scale-[1.02] md:scale-105'
                  : 'glass border border-white/5'
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.15 } }}
              viewport={{ once: true }}
              animate={{ y: [0, -4, 0], transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
              whileHover={{ y: -9, boxShadow: '0 24px 60px rgba(0,0,0,0.3), 0 0 50px rgba(0,212,170,0.08)', transition: { duration: 0.3 } }}
            >
              {card.featured && (
                <div className="absolute -top-3 inset-x-0 flex justify-center">
                  <span className="px-4 py-1 text-xs font-medium rounded-full bg-accent text-black">
                    {card.badge}
                  </span>
                </div>
              )}

              <div className="p-8 sm:p-10 flex flex-col flex-1">
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold mb-4">
                    {card.title}
                  </h3>

                  <div className="text-muted text-sm space-y-2 mb-6">
                    <p>{card.lectures}</p>
                    {card.includes && !Array.isArray(card.includes) && (
                      <p className="text-accent text-xs">{card.includes}</p>
                    )}
                    {Array.isArray(card.includes) && (
                      <ul className="space-y-2 mt-4">
                        {card.includes.map((item, j) => (
                          <li key={j} className="flex items-center gap-2 text-xs">
                            <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="mb-6">
                  <span className="text-3xl sm:text-4xl font-bold text-accent">
                    {card.price}
                  </span>
                </div>

                <motion.button
                  onClick={openTelegram}
                  className={`w-full py-3.5 rounded-full text-sm font-medium transition-all ${
                    card.featured
                      ? 'bg-accent text-black hover:bg-accent-dark glow'
                      : 'border border-white/10 text-foreground hover:bg-white/5 hover:border-accent/30'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {card.cta}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
