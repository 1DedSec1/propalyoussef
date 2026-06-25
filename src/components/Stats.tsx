'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'
import type { TranslationKeys } from '@/i18n'

const statsData = (t: TranslationKeys) => [
  { value: '+70', label: t.stats.lectures },
  { value: '3', label: t.stats.programs },
  { value: '∞', label: t.stats.freeContent },
]

function AnimatedCounter({ value, label, index }: { value: string; label: string; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      className="glass rounded-2xl px-8 py-10 text-center border border-white/5"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }}
      viewport={{ once: true }}
      animate={{ y: [0, -(3 + index), 0], transition: { duration: 4.5 + index, repeat: Infinity, ease: 'easeInOut' } }}
      whileHover={{ y: -7, boxShadow: '0 24px 60px rgba(0,0,0,0.3), 0 0 50px rgba(0,212,170,0.08)', transition: { duration: 0.3 } }}
    >
      <div className="text-4xl sm:text-5xl font-bold text-accent mb-3 tabular-nums">
        {isInView ? value : '0'}
      </div>
      <div className="text-sm text-muted">{label}</div>
    </motion.div>
  )
}

export default function Stats() {
  const { t } = useLanguage()
  const stats = statsData(t)

  return (
    <section className="relative py-24 sm:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <AnimatedCounter key={stat.label} {...stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
