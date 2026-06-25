'use client'

import { LanguageProvider } from '@/context/LanguageContext'
import Background from '@/components/Background'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import FundingMarquee from '@/components/FundingMarquee'
import About from '@/components/About'
import Stats from '@/components/Stats'
import Courses from '@/components/Courses'
import CourseFeatures from '@/components/CourseFeatures'
import FreeContent from '@/components/FreeContent'
import Social from '@/components/Social'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <LanguageProvider>
      <Background />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <FundingMarquee />
        <About />
        <Stats />
        <Courses />
        <CourseFeatures />
        <FreeContent />
        <Social />
        <Contact />
        <Footer />
      </div>
    </LanguageProvider>
  )
}
