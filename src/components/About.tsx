'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import type { MouseEvent } from 'react'

export default function About() {
  const { t } = useLanguage()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15 })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section id="about" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center md:justify-start">
            <motion.div
              className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border border-accent/20 glow-sm [box-shadow:0_0_15px_rgba(0,212,170,0.1),0_0_0_4px_transparent,0_0_0_5px_rgba(0,212,170,0.1)]"
              style={{ x: springX }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              animate={{
                y: [0, -7, 0],
                rotate: [0, 1, -1, 0],
              }}
              transition={{
                y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
              }}
              whileHover={{
                scale: 1.03,
              }}
            >
              <Image
                src="https://i.postimg.cc/02y38Sgr/photo-2019-10-16-22-31-34.jpg"
                alt="Ali Ahmed Youssef"
                width={320}
                height={320}
                className="w-full h-full object-cover"
                preload={true}
              />
            </motion.div>
          </div>

          <div>
            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {t.about.title}
            </motion.h2>
            <motion.p
              className="text-muted leading-relaxed text-base sm:text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {t.about.description}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
