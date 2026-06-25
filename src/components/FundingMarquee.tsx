'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

const COPY_COUNT = 10

const companies = [
  'FTMO',
  'FundedNext',
  'Funding Pips',
  'E8 Markets',
  'Alpha Capital',
  'Wmastertrade',
  'Fndedtradermarkets',
  'Fnderpro',
  'For traders',
  'TheTradingPit',
  'CITY TRADERS IMPERIUM',
]

export default function FundingMarquee() {
  const { t } = useLanguage()

  return (
    <section id="companies" className="relative py-28 overflow-hidden">
      <div className="text-center mb-14 px-6">
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t.companies.title}
        </motion.h2>
        <motion.p
          className="text-sm text-muted"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {t.companies.subtitle}
        </motion.p>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <div
          className="overflow-hidden"
          style={{
            direction: 'ltr',
            maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          }}
        >
          <div className="inline-flex animate-marquee">
            {Array.from({ length: COPY_COUNT }, (_, c) =>
              companies.map((name, i) => (
              <span
                key={`${c}-${i}`}
                className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wider text-white/80 whitespace-nowrap mx-5"
              >
                  {name}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 120s linear infinite;
        }
      `}</style>
    </section>
  )
}
