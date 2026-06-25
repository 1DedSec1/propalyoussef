'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

export default function Hero() {
  const { t, lang } = useLanguage()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px]" />
        <div className="w-[400px] h-[400px] rounded-full bg-accent/3 blur-[100px] -translate-x-1/4" />
      </div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block px-4 py-1.5 text-xs tracking-[0.2em] uppercase rounded-full border border-accent/20 text-accent/80 bg-accent/5">
            {t.hero.brand}
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 ${
            lang === 'ar' ? 'font-[var(--font-noto-sans-arabic)]' : ''
          }`}
        >
          {t.hero.headline}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg text-muted max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {t.hero.subheadline}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#courses"
            className="px-8 py-3.5 rounded-full bg-accent text-black font-medium text-sm hover:bg-accent-dark transition-all glow"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {t.hero.exploreCourses}
          </motion.a>
          <motion.a
            href="https://t.me/mohamedsayedzxc"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full border border-white/10 text-foreground font-medium text-sm hover:bg-white/5 hover:border-accent/30 transition-all"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {t.hero.telegram}
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 inset-x-0 flex justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center p-1.5"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-1 h-2 rounded-full bg-accent/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
